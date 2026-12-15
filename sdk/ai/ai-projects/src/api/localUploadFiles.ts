// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

// Node.js-only helpers for uploading local files without following symbolic links or junctions.
// Only import this module from Node.js-specific files (never from *-browser.mts or *-react-native.mts).

import { randomUUID } from "node:crypto";
import fs from "node:fs";
import type { BigIntStats, Dirent, ReadStream } from "node:fs";
import type { FileHandle } from "node:fs/promises";
import nodePath from "node:path";
import type { BlockBlobClient, ContainerClient } from "@azure/storage-blob";
import { logger } from "../logger.js";

/**
 * Thrown when a change to a local file or directory invalidates the upload.
 */
export class UploadIntegrityError extends Error {
  constructor(message: string, options?: { cause?: unknown }) {
    super(message, options);
    this.name = "UploadIntegrityError";
  }
}

type DirectoryIdentity = { path: string; stat: BigIntStats };

/**
 * How containment of entries in the upload root is verified.
 * - `native`: the root was resolved with the native realpath, and entries are additionally
 *   checked to resolve inside it.
 * - `structural`: the native realpath is unavailable for the root, so containment relies on
 *   enumerating without following links and on identity checks only. Never used on Windows.
 */
export type UploadRootMode = "native" | "structural";

export interface UploadRoot {
  /** The absolute path used to access the root folder. */
  path: string;
  /** The real path of the root folder (equal to `path` in structural mode). */
  realRoot: string;
  mode: UploadRootMode;
  identity: DirectoryIdentity;
}

export interface UploadEntry {
  /** Path relative to the root folder, using `/` as separator. */
  relativePath: string;
  absolutePath: string;
  stat: BigIntStats;
  /** Directories from the root (inclusive) down to the entry's parent directory. */
  chain: DirectoryIdentity[];
}

export interface ResolveUploadRootOptions {
  /** Error message to use when the provided path is a regular file. */
  fileMessage?: string;
}

// O_NOFOLLOW and O_NONBLOCK are undefined on Windows; openRegularFile's identity check covers it.
const SAFE_OPEN_FLAGS =
  fs.constants.O_RDONLY | (fs.constants.O_NOFOLLOW ?? 0) | (fs.constants.O_NONBLOCK ?? 0);

const caseInsensitivePaths = process.platform === "win32" || process.platform === "darwin";

function errorCode(error: unknown): string | undefined {
  return typeof error === "object" && error !== null && "code" in error
    ? String((error as { code: unknown }).code)
    : undefined;
}

function isWithinRoot(root: string, candidate: string): boolean {
  const relative = nodePath.relative(root, candidate);
  return (
    relative === "" ||
    (!nodePath.isAbsolute(relative) &&
      relative !== ".." &&
      !relative.startsWith(`..${nodePath.sep}`))
  );
}

function isStrictlyWithinRoot(root: string, candidate: string): boolean {
  return nodePath.relative(root, candidate) !== "" && isWithinRoot(root, candidate);
}

function samePath(a: string, b: string): boolean {
  return caseInsensitivePaths ? a.toLowerCase() === b.toLowerCase() : a === b;
}

function hasFileId(stat: BigIntStats): boolean {
  return stat.ino !== 0n;
}

function unverifiableIdentityError(path: string): UploadIntegrityError {
  return new UploadIntegrityError(
    `Unable to verify the identity of '${path}' because its file system does not report file IDs (for example network drives, WebDAV, or VirtualBox shared folders). Copy the files to a local file system before uploading.`,
  );
}

function isSameFile(expected: BigIntStats, actual: BigIntStats): boolean {
  // Creation time alone is not a reliable identity, so entries without file IDs never match.
  if (!hasFileId(expected) || !hasFileId(actual)) {
    return false;
  }
  if (actual.ino !== expected.ino) {
    return false;
  }
  // On Windows, path-based and handle-based stats can report different volume serial numbers
  // for the same file, so compare the creation time instead of the device id.
  return process.platform === "win32"
    ? actual.birthtimeNs === expected.birthtimeNs
    : actual.dev === expected.dev;
}

async function lstatOrUndefined(path: string): Promise<BigIntStats | undefined> {
  try {
    return await fs.promises.lstat(path, { bigint: true });
  } catch {
    return undefined;
  }
}

async function isSameDirectory(entry: DirectoryIdentity): Promise<boolean> {
  const current = await lstatOrUndefined(entry.path);
  return (
    current !== undefined &&
    !current.isSymbolicLink() &&
    current.isDirectory() &&
    isSameFile(entry.stat, current)
  );
}

/**
 * Opens a regular file without following symbolic links and verifies that the opened handle
 * refers to the same file that was observed by `lstat`, so that changes between enumeration and
 * upload are detected.
 */
export async function openRegularFile(
  filePath: string,
  expected: BigIntStats,
): Promise<FileHandle> {
  if (!hasFileId(expected)) {
    throw unverifiableIdentityError(filePath);
  }
  const handle = await fs.promises.open(filePath, SAFE_OPEN_FLAGS);
  try {
    const actual = await handle.stat({ bigint: true });
    if (!hasFileId(actual)) {
      throw unverifiableIdentityError(filePath);
    }
    if (!actual.isFile() || !isSameFile(expected, actual)) {
      throw new UploadIntegrityError(`File changed while preparing upload: ${filePath}`);
    }
    return handle;
  } catch (error) {
    await handle.close();
    throw error;
  }
}

/** Uploads the manifest into a separate prefix for this attempt and returns that prefix. */
export async function uploadFolderEntries(
  root: UploadRoot,
  entries: UploadEntry[],
  container: ContainerClient,
): Promise<string> {
  // Pending containers can be shared by concurrent calls for the same version.
  const prefix = `upload-${randomUUID()}/`;
  const uploaded: Array<{ blob: BlockBlobClient; etag: string }> = [];
  try {
    for (const entry of entries) {
      const blob = container.getBlockBlobClient(`${prefix}${entry.relativePath}`);
      const handle = await openUploadEntry(root, entry);
      await uploadFromHandle(
        handle,
        async (stream) => {
          const { etag } = await blob.uploadStream(stream);
          if (etag) {
            uploaded.push({ blob, etag });
          }
        },
        entry,
      );
    }

    const remaining = new Set(entries.map(({ relativePath }) => `${prefix}${relativePath}`));
    for await (const { name } of container.listBlobsFlat({ prefix })) {
      if (!remaining.delete(name)) {
        throw new UploadIntegrityError("The upload folder contains unexpected blobs.");
      }
    }
    if (remaining.size > 0) {
      throw new UploadIntegrityError("The pending upload is missing expected blobs.");
    }
    return prefix;
  } catch (error) {
    for (const { blob, etag } of uploaded) {
      try {
        await blob.deleteIfExists({ conditions: { ifMatch: etag } });
      } catch {
        // The pending SAS may not grant delete permission. Later attempts use a different prefix.
        logger.warning("[upload] Unable to clean up a blob from the failed upload.");
      }
    }
    throw error;
  }
}

/** Builds the URI for a single upload attempt within a pending container. */
export function getUploadFolderUri(containerUri: string, prefix: string): string {
  const uri = new URL(containerUri);
  uri.pathname = `${uri.pathname.replace(/\/$/, "")}/${prefix}`;
  return uri.toString();
}

/** Streams the content of an open file handle to `upload`, closing the handle afterwards. */
export async function uploadFromHandle(
  handle: FileHandle,
  upload: (stream: ReadStream) => Promise<unknown>,
  entry?: UploadEntry,
): Promise<void> {
  async function verifyContents(
    file: UploadEntry,
    expected: BigIntStats,
    compareChangeTime: boolean,
  ): Promise<BigIntStats> {
    const current = await handle.stat({ bigint: true });
    if (
      current.size !== expected.size ||
      current.mtimeNs !== expected.mtimeNs ||
      (compareChangeTime && current.ctimeNs !== expected.ctimeNs)
    ) {
      throw new UploadIntegrityError(`File '${file.relativePath}' changed during upload`);
    }
    return current;
  }

  let stream: ReadStream | undefined;
  try {
    // On Windows, opening a file can update ctime, so compare ctime only on the same handle.
    const before = entry && (await verifyContents(entry, entry.stat, process.platform !== "win32"));
    stream = handle.createReadStream({ start: 0, autoClose: false });
    await upload(stream);
    if (entry && before) {
      await verifyContents(entry, before, true);
    }
  } finally {
    stream?.destroy();
    await handle.close();
  }
}

/** Best-effort check that the directory entry for `path` in its parent is not a link. */
async function isLinkInParent(path: string): Promise<boolean> {
  const parent = nodePath.dirname(path);
  if (parent === path) {
    return false;
  }
  const name = nodePath.basename(path);
  let entries: Dirent[];
  try {
    entries = await fs.promises.readdir(parent, { withFileTypes: true });
  } catch {
    return false;
  }
  const match =
    entries.find((entry) => entry.name === name) ??
    entries.find((entry) => samePath(entry.name, name));
  return match?.isSymbolicLink() ?? false;
}

/**
 * Returns true when a Windows reparse point that lstat does not report as a link resolves to its
 * own location (for example cloud-file placeholders) rather than redirecting elsewhere.
 */
async function resolvesToItself(path: string, realPath: string): Promise<boolean> {
  if (process.platform !== "win32") {
    return false;
  }
  const parent = await tryRealpath(nodePath.dirname(path));
  return (
    "path" in parent && samePath(nodePath.join(parent.path, nodePath.basename(path)), realPath)
  );
}

function absoluteRootPath(folderPath: string): string {
  if (process.platform === "win32") {
    return nodePath.resolve(folderPath);
  }
  // Let the filesystem resolve ancestor components, and strip only suffixes that would make
  // lstat follow a link at the root.
  const path = nodePath.isAbsolute(folderPath) ? folderPath : `${process.cwd()}/${folderPath}`;
  let end = path.length;
  while (end > 1) {
    if (path[end - 1] === "/") {
      end--;
    } else if (path[end - 1] === "." && path[end - 2] === "/") {
      end -= 2;
    } else {
      break;
    }
  }
  return path.slice(0, end) || "/";
}

/**
 * Resolves and validates the root folder of an upload. The folder must be a directory and must
 * not itself be a symbolic link or junction. Ancestor directories are not validated.
 */
export async function resolveUploadRoot(
  folderPath: string,
  options: ResolveUploadRootOptions = {},
): Promise<UploadRoot> {
  if (folderPath === "") {
    throw new Error("The folder path must not be empty.");
  }
  const rootPath = absoluteRootPath(folderPath);
  const symlinkMessage = `The provided folder is a symbolic link, which is not supported: ${folderPath}`;
  let rootStat: BigIntStats;
  try {
    rootStat = await fs.promises.lstat(rootPath, { bigint: true });
  } catch {
    throw new Error(`Folder does not exist at path: ${folderPath}`);
  }
  if (rootStat.isSymbolicLink()) {
    throw new Error(symlinkMessage);
  }
  if (rootStat.isFile()) {
    throw new Error(options.fileMessage ?? `The provided path is not a folder: ${folderPath}`);
  }
  if (!rootStat.isDirectory()) {
    throw new Error(`The provided path is not a folder: ${folderPath}`);
  }
  if (!hasFileId(rootStat)) {
    throw unverifiableIdentityError(folderPath);
  }
  // On Windows, lstat reports some junctions as plain directories, while the parent's directory
  // entry still reports them as links.
  const linkInParent = await isLinkInParent(rootPath);

  const identity: DirectoryIdentity = { path: rootPath, stat: rootStat };
  let realRoot: string;
  try {
    // fs.promises.realpath uses the native implementation.
    realRoot = await fs.promises.realpath(rootPath);
  } catch (error) {
    const code = errorCode(error);
    if (code === "ENOENT" || code === "ENOTDIR") {
      throw new Error(`Folder does not exist at path: ${folderPath}`, { cause: error });
    }
    if (linkInParent) {
      throw new Error(symlinkMessage, { cause: error });
    }
    if (process.platform === "win32") {
      // lstat reports some junctions as plain directories on Windows, so the contents of the
      // folder cannot be verified without its real path.
      throw new Error(
        `Unable to resolve the real path of the folder (${code ?? "unknown error"}), so its contents cannot be safely uploaded: ${folderPath}. Copy the files to a local folder and upload that folder instead.`,
        { cause: error },
      );
    }
    logger.warning(
      `[upload] Unable to resolve the real path of the folder (${code ?? "unknown error"}); relying on structural checks`,
    );
    return { path: rootPath, realRoot: rootPath, mode: "structural", identity };
  }
  if (linkInParent && !(await resolvesToItself(rootPath, realRoot))) {
    throw new Error(symlinkMessage);
  }
  if (!(await isSameDirectory({ path: realRoot, stat: rootStat }))) {
    throw new UploadIntegrityError(`Folder changed while preparing upload: ${folderPath}`);
  }
  return { path: rootPath, realRoot, mode: "native", identity };
}

/** Returns the native real path of `path`, or the error code when it cannot be resolved. */
async function tryRealpath(path: string): Promise<{ path: string } | { code: string | undefined }> {
  try {
    return { path: await fs.promises.realpath(path) };
  } catch (error) {
    return { code: errorCode(error) };
  }
}

export interface CollectUploadFilesOptions {
  /**
   * When true, encountering a symbolic link or junction (including entries that resolve to a
   * location that is not within the folder) throws instead of skipping the entry.
   */
  rejectLinks?: boolean;
}

export interface SkippedUploadEntry {
  /** Path relative to the root folder, using `/` as separator. */
  relativePath: string;
  reason: string;
}

export interface CollectedUploadFiles {
  files: UploadEntry[];
  skipped: SkippedUploadEntry[];
}

/**
 * Recursively collects the regular files of an upload root. Symbolic links, junctions and special
 * files (FIFOs, sockets, devices) are skipped with a warning and never followed. With
 * `rejectLinks`, symbolic links and junctions throw instead of being skipped.
 */
export async function collectUploadFiles(
  root: UploadRoot,
  logPrefix: string,
  options: CollectUploadFilesOptions = {},
): Promise<CollectedUploadFiles> {
  const files: UploadEntry[] = [];
  const skipped: SkippedUploadEntry[] = [];
  const ancestors = new Set<string>([`${root.identity.stat.dev}:${root.identity.stat.ino}`]);
  const skip = (relativePath: string, reason: string): void => {
    skipped.push({ relativePath, reason });
    logger.warning(`${logPrefix} Skipping '${relativePath}' because ${reason}`);
  };
  const skipLink = (relativePath: string, reason: string): void => {
    if (options.rejectLinks) {
      throw new Error(
        `'${relativePath}' is a symbolic link or junction, which is not supported. Model sources must contain only regular files. If the files come from a cache that uses links (for example the Hugging Face Hub cache), download or copy them into a regular folder first.`,
      );
    }
    skip(relativePath, reason);
  };

  async function walk(chain: DirectoryIdentity[], relativeParts: string[]): Promise<void> {
    const directory = chain[chain.length - 1].path;
    const dirents = await fs.promises.readdir(directory, { withFileTypes: true });
    for (const dirent of dirents) {
      const relativePath = [...relativeParts, dirent.name].join("/");
      // path.join normalizes `..`, which would undo native POSIX path resolution.
      const separator = directory.endsWith(nodePath.sep) ? "" : nodePath.sep;
      const absolutePath = `${directory}${separator}${dirent.name}`;
      let stat: BigIntStats;
      try {
        stat = await fs.promises.lstat(absolutePath, { bigint: true });
      } catch (error) {
        if (errorCode(error) === "ENOENT") {
          if (dirent.isFile() || dirent.isDirectory()) {
            throw new UploadIntegrityError(`'${relativePath}' disappeared during enumeration`, {
              cause: error,
            });
          }
          skip(relativePath, "it no longer exists");
          continue;
        }
        throw error;
      }
      if (stat.isSymbolicLink()) {
        skipLink(relativePath, "it is a symbolic link");
        continue;
      }
      if (!stat.isFile() && !stat.isDirectory()) {
        skip(relativePath, "it is not a regular file");
        continue;
      }
      if (!hasFileId(stat)) {
        throw unverifiableIdentityError(relativePath);
      }

      let containmentChecked = false;
      if (dirent.isSymbolicLink()) {
        // On Windows, readdir reports every reparse point as a link while lstat only recognizes
        // some junctions. Allow such entries only when they provably resolve to themselves
        // (for example cloud-file placeholders), never when they redirect elsewhere.
        if (process.platform !== "win32" || root.mode !== "native") {
          skipLink(relativePath, "it is a symbolic link or junction");
          continue;
        }
        const resolved = await tryRealpath(absolutePath);
        if (
          !("path" in resolved) ||
          !isStrictlyWithinRoot(root.realRoot, resolved.path) ||
          !samePath(
            nodePath.relative(root.realRoot, resolved.path),
            nodePath.join(...relativeParts, dirent.name),
          )
        ) {
          skipLink(relativePath, "it is a symbolic link or junction");
          continue;
        }
        containmentChecked = true;
      }

      if (root.mode === "native" && !containmentChecked) {
        const resolved = await tryRealpath(absolutePath);
        if ("path" in resolved) {
          if (!isStrictlyWithinRoot(root.realRoot, resolved.path)) {
            skipLink(relativePath, "it resolves to a location that is not within the folder");
            continue;
          }
        } else if (resolved.code === "ENOENT") {
          throw new UploadIntegrityError(`'${relativePath}' disappeared during enumeration`);
        }
        // Other realpath failures: the entry is not a link, so accept it structurally.
      }

      if (stat.isDirectory()) {
        const key = `${stat.dev}:${stat.ino}`;
        if (ancestors.has(key)) {
          skip(relativePath, "it was already visited");
          continue;
        }
        ancestors.add(key);
        await walk([...chain, { path: absolutePath, stat }], [...relativeParts, dirent.name]);
        ancestors.delete(key);
      } else {
        files.push({ relativePath, absolutePath, stat, chain });
      }
    }
  }

  await walk([root.identity], []);
  return { files, skipped };
}

async function verifyChain(entry: UploadEntry): Promise<void> {
  for (const directory of entry.chain) {
    if (!(await isSameDirectory(directory))) {
      throw new UploadIntegrityError(
        `Directory '${directory.path}' changed while preparing upload`,
      );
    }
  }
}

async function verifyProcFd(
  handle: FileHandle,
  root: UploadRoot,
  entry: UploadEntry,
): Promise<void> {
  let resolved: string;
  try {
    resolved = await fs.promises.realpath(`/proc/self/fd/${handle.fd}`);
  } catch (error) {
    if (errorCode(error) === "ENOENT" && (await lstatOrUndefined("/proc/self/fd")) === undefined) {
      // /proc is unavailable; rely on the identity checks.
      return;
    }
    throw new UploadIntegrityError(`Unable to verify the opened file '${entry.relativePath}'`, {
      cause: error,
    });
  }
  if (!isStrictlyWithinRoot(root.realRoot, resolved)) {
    throw new UploadIntegrityError(
      `The opened file '${entry.relativePath}' resolves to a location that is not within the folder`,
    );
  }
}

/**
 * Verifies that the path of an opened entry still resolves to its expected location in the folder
 * and to the opened file, since lstat on Windows follows some junctions.
 */
async function verifyWindowsFinalPath(
  handle: FileHandle,
  root: UploadRoot,
  entry: UploadEntry,
): Promise<void> {
  const expected = nodePath.join(root.realRoot, ...entry.relativePath.split("/"));
  const resolved = await tryRealpath(entry.absolutePath);
  const [opened, current] = await Promise.all([
    handle.stat({ bigint: true }),
    "path" in resolved ? lstatOrUndefined(resolved.path) : Promise.resolve(undefined),
  ]);
  if (
    !("path" in resolved) ||
    !samePath(resolved.path, expected) ||
    current === undefined ||
    current.isSymbolicLink() ||
    !current.isFile() ||
    !isSameFile(opened, current)
  ) {
    throw new UploadIntegrityError(
      `The opened file '${entry.relativePath}' does not resolve to its expected location in the folder`,
    );
  }
}

/**
 * Opens an enumerated file for upload and verifies that the handle still refers to the enumerated
 * file inside the upload root. Throws {@link UploadIntegrityError} on any mismatch; callers must
 * abort the whole upload rather than skip the file.
 */
export async function openUploadEntry(root: UploadRoot, entry: UploadEntry): Promise<FileHandle> {
  let handle: FileHandle;
  try {
    handle = await openRegularFile(entry.absolutePath, entry.stat);
  } catch (error) {
    if (error instanceof UploadIntegrityError) {
      throw error;
    }
    throw new UploadIntegrityError(`Unable to open '${entry.relativePath}' for upload`, {
      cause: error,
    });
  }
  try {
    // In structural mode the real path of the root is unknown, so only identity checks apply.
    if (process.platform === "linux" && root.mode === "native") {
      await verifyProcFd(handle, root, entry);
    }
    await verifyChain(entry);
    const [opened, current] = await Promise.all([
      handle.stat({ bigint: true }),
      lstatOrUndefined(entry.absolutePath),
    ]);
    if (
      current === undefined ||
      current.isSymbolicLink() ||
      !current.isFile() ||
      !isSameFile(opened, current)
    ) {
      throw new UploadIntegrityError(`File '${entry.relativePath}' changed while preparing upload`);
    }
    await verifyChain(entry);
    if (process.platform === "win32") {
      await verifyWindowsFinalPath(handle, root, entry);
    }
    return handle;
  } catch (error) {
    await handle.close();
    if (error instanceof UploadIntegrityError) {
      throw error;
    }
    throw new UploadIntegrityError(`Unable to verify '${entry.relativePath}' for upload`, {
      cause: error,
    });
  }
}
