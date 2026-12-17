// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { HttpClient } from "@azure/core-rest-pipeline";
import { createHttpHeaders } from "@azure/core-rest-pipeline";
import type * as StorageBlob from "@azure/storage-blob";
import fs from "node:fs";
import nodePath from "node:path";
import type { Readable } from "node:stream";
import { fileURLToPath } from "node:url";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AIProjectClient } from "../../../../src/index.js";
import {
  collectUploadFiles,
  openUploadEntry,
  resolveUploadRoot,
} from "../../../../src/api/localUploadFiles.js";
import { logger } from "../../../../src/logger.js";

const uploaded = vi.hoisted(() => new Map<string, string>());
const onUpload = vi.hoisted(() => vi.fn<(name: string, contents: string) => void>());
const deleteBlob = vi.hoisted(() => vi.fn<(name: string, etag: string | undefined) => void>());
const afterListing = vi.hoisted(() => vi.fn<() => Promise<void>>());
let requestCount = 0;
let datasetCreated = false;
let registeredUri: string | undefined;

vi.mock("@azure/storage-blob", async (importOriginal) => {
  const original = await importOriginal<typeof StorageBlob>();
  return {
    ...original,
    ContainerClient: class {
      readonly url: string;
      readonly storageClientContext = { pipeline: { addPolicy: () => undefined } };

      constructor(url: string) {
        this.url = url;
      }

      async *listBlobsFlat({ prefix = "" } = {}): AsyncIterable<{ name: string }> {
        for (const name of uploaded.keys()) {
          if (name.startsWith(prefix)) {
            yield { name };
          }
        }
        await afterListing();
      }

      getBlockBlobClient(name: string): {
        url: string;
        uploadStream: (stream: Readable) => Promise<{ etag: string }>;
        deleteIfExists: (options: StorageBlob.BlobDeleteOptions) => Promise<void>;
      } {
        return {
          url: `${this.url}/${name}`,
          uploadStream: async (stream) => {
            const chunks: Buffer[] = [];
            for await (const chunk of stream) {
              chunks.push(Buffer.from(chunk));
            }
            const contents = Buffer.concat(chunks).toString("utf8");
            uploaded.set(name, contents);
            onUpload(name, contents);
            return { etag: `"${name}"` };
          },
          deleteIfExists: async (options) => deleteBlob(name, options.conditions?.ifMatch),
        };
      }
    },
  };
});

const datasetName = "offline-dataset";
const datasetVersion = "1";
const containerUrl = "https://storage.example.test/container";
const tempBase = fileURLToPath(new URL("../../../../temp/", import.meta.url));
const externalContent = "EXTERNAL_FILE_CONTENT";

function createClient(): AIProjectClient {
  const httpClient: HttpClient = {
    async sendRequest(request) {
      requestCount++;
      if (request.method !== "POST") {
        datasetCreated = true;
        registeredUri = JSON.parse(String(request.body)).dataUri;
      }
      const body =
        request.method === "POST"
          ? {
              pendingUploadId: "offline-pending-upload-id",
              pendingUploadType: "BlobReference",
              blobReference: {
                blobUri: containerUrl,
                storageAccountArmId: "/subscriptions/test",
                credential: { credentialType: "SAS", sasUri: `${containerUrl}?sig=fake` },
              },
            }
          : { name: datasetName, version: datasetVersion, type: "uri_folder" };
      return {
        request,
        status: 200,
        headers: createHttpHeaders({ "content-type": "application/json" }),
        bodyAsText: JSON.stringify(body),
      };
    },
  };
  return new AIProjectClient(
    "https://example.test/api/projects/test-project",
    { getToken: async () => ({ token: "offline-token", expiresOnTimestamp: Infinity }) },
    { httpClient, retryOptions: { maxRetries: 0 } },
  );
}

function registeredFiles(): Record<string, string> {
  if (!registeredUri?.startsWith(`${containerUrl}/`)) {
    throw new Error("Expected a registered upload folder");
  }
  const prefix = registeredUri.slice(containerUrl.length + 1);
  return Object.fromEntries(
    [...uploaded].flatMap(([name, contents]) =>
      name.startsWith(prefix) ? [[name.slice(prefix.length), contents]] : [],
    ),
  );
}

/** Returns false when the platform does not allow creating the link (e.g. Windows without privileges). */
function trySymlink(target: string, linkPath: string, type: "file" | "dir"): boolean {
  try {
    // Junctions do not require elevated privileges on Windows.
    fs.symlinkSync(
      target,
      linkPath,
      type === "dir" && process.platform === "win32" ? "junction" : type,
    );
    return true;
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code;
    if (code === "EPERM" || code === "EACCES" || code === "ENOSYS") {
      return false;
    }
    throw error;
  }
}

const transientFsErrors = new Set(["EPERM", "EACCES", "EBUSY"]);

/** Retries a synchronous file system operation that Windows may transiently fail while a handle is open. */
function retryFs<T>(operation: () => T): T {
  const attempts = 10;
  for (let attempt = 1; ; attempt++) {
    try {
      return operation();
    } catch (error) {
      const code = (error as NodeJS.ErrnoException).code;
      if (
        process.platform !== "win32" ||
        !transientFsErrors.has(code ?? "") ||
        attempt >= attempts
      ) {
        throw error;
      }
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 50);
    }
  }
}

/** Removes a link without touching its target. Does nothing if the link no longer exists. */
function removeLink(linkPath: string): void {
  retryFs(() => {
    let stat: fs.Stats;
    try {
      stat = fs.lstatSync(linkPath);
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === "ENOENT") {
        return;
      }
      throw error;
    }
    // Some Windows junctions are reported as directories; rmdir removes only the junction itself.
    if (stat.isDirectory()) {
      fs.rmdirSync(linkPath);
    } else {
      fs.unlinkSync(linkPath);
    }
  });
}

let parkedNameCounter = 0;

/**
 * Returns a function that replaces `directory` with the existing link `link` (`true`) or restores
 * the original directory (`false`) using renames only. Repeated calls with the same value do
 * nothing. When restored, the link is moved to a fresh name under `parkingDir` and registered in
 * `cleanups` for removal.
 */
function createDirectoryReplacement(
  directory: string,
  link: string,
  parkingDir: string,
  cleanups: Array<() => void>,
): (replaced: boolean) => void {
  const freshName = (label: string): string =>
    nodePath.join(parkingDir, `${label}-${++parkedNameCounter}`);
  const original = freshName("original-directory");
  let parkedLink = link;
  let replaced = false;
  const setReplaced = (on: boolean): void => {
    if (on === replaced) {
      return;
    }
    if (on) {
      retryFs(() => fs.renameSync(directory, original));
      retryFs(() => fs.renameSync(parkedLink, directory));
    } else {
      const nextParkedLink = freshName("parked-link");
      cleanups.push(() => removeLink(nextParkedLink));
      retryFs(() => fs.renameSync(directory, nextParkedLink));
      parkedLink = nextParkedLink;
      retryFs(() => fs.renameSync(original, directory));
    }
    replaced = on;
  };
  cleanups.push(() => setReplaced(false));
  return setReplaced;
}

describe("dataset uploads do not follow symbolic links", () => {
  let root: string;
  let uploadDir: string;
  let externalDir: string;
  let externalFile: string;
  /** Run in reverse order before the temporary folder is removed. */
  const cleanups: Array<() => void> = [];

  beforeEach(() => {
    uploaded.clear();
    onUpload.mockReset();
    afterListing.mockReset();
    deleteBlob.mockReset().mockImplementation((name) => {
      uploaded.delete(name);
    });
    requestCount = 0;
    datasetCreated = false;
    registeredUri = undefined;
    fs.mkdirSync(tempBase, { recursive: true });
    root = fs.mkdtempSync(nodePath.join(tempBase, "dataset-symlinks-"));
    uploadDir = nodePath.join(root, "upload");
    externalDir = nodePath.join(root, "external");
    fs.mkdirSync(nodePath.join(uploadDir, "nested"), { recursive: true });
    fs.mkdirSync(externalDir);
    fs.writeFileSync(nodePath.join(uploadDir, "top.txt"), "top");
    fs.writeFileSync(nodePath.join(uploadDir, "nested", "inner.txt"), "inner");
    externalFile = nodePath.join(externalDir, "external.txt");
    fs.writeFileSync(externalFile, externalContent);
  });

  afterEach(() => {
    vi.restoreAllMocks();
    // Remove links first: fs.rmSync follows junctions that lstat reports as directories.
    const errors: unknown[] = [];
    for (let cleanup = cleanups.pop(); cleanup; cleanup = cleanups.pop()) {
      try {
        cleanup();
      } catch (error) {
        errors.push(error);
      }
    }
    fs.rmSync(root, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
    if (errors.length > 0) {
      throw errors[0];
    }
  });

  it("uploads regular and nested files", async () => {
    await createClient().datasets.uploadFolder(datasetName, datasetVersion, uploadDir);
    expect(registeredFiles()).toEqual({ "top.txt": "top", "nested/inner.txt": "inner" });
  });

  it.each([true, false])("isolates retries (cleanup allowed: %s)", async (canDelete) => {
    let failedBlob: string | undefined;
    onUpload.mockImplementation((name) => {
      if (uploaded.size === 2 && !failedBlob) {
        failedBlob = name;
        fs.writeFileSync(nodePath.join(uploadDir, name.slice(name.indexOf("/") + 1)), "changed");
      }
    });
    if (!canDelete) {
      deleteBlob.mockImplementation(() => {
        throw new Error("Delete is not authorized.");
      });
    }
    const datasets = createClient().datasets;
    const upload = () => datasets.uploadFolder(datasetName, datasetVersion, uploadDir);
    await expect(upload()).rejects.toThrow(/changed during upload/);
    expect(datasetCreated).toBe(false);
    expect(deleteBlob).toHaveBeenCalledTimes(2);
    if (!failedBlob) {
      throw new Error("Expected a mutation on the second upload");
    }
    expect(deleteBlob).toHaveBeenCalledWith(failedBlob, `"${failedBlob}"`);
    expect(uploaded.has(failedBlob)).toBe(!canDelete);
    const relativePath = failedBlob.slice(failedBlob.indexOf("/") + 1);
    fs.unlinkSync(nodePath.join(uploadDir, relativePath));

    await upload();
    const expected: Record<string, string> = { "top.txt": "top", "nested/inner.txt": "inner" };
    delete expected[relativePath];
    expect(registeredFiles()).toEqual(expected);
    expect(uploaded.has(failedBlob)).toBe(!canDelete);
  });

  it("isolates a concurrent upload that fails after the first attempt lists its blobs", async () => {
    const other = nodePath.join(root, "other");
    fs.mkdirSync(nodePath.join(other, "nested"), { recursive: true });
    fs.writeFileSync(nodePath.join(other, "nested", "inner.txt"), "other inner");
    const target = nodePath.join(other, "top.txt");
    fs.writeFileSync(target, "other top");
    onUpload.mockImplementation((_name, contents) => {
      if (contents === "other top") {
        fs.writeFileSync(target, "changed during upload");
      }
    });
    const datasets = createClient().datasets;
    afterListing.mockImplementationOnce(async () => {
      await expect(datasets.uploadFolder(datasetName, datasetVersion, other)).rejects.toThrow(
        /top\.txt.*changed during upload/,
      );
      expect(datasetCreated).toBe(false);
    });

    await datasets.uploadFolder(datasetName, datasetVersion, uploadDir);
    expect(registeredFiles()).toEqual({ "top.txt": "top", "nested/inner.txt": "inner" });
    const registeredPrefix = registeredUri?.slice(containerUrl.length + 1);
    expect(deleteBlob).toHaveBeenCalled();
    for (const [name] of deleteBlob.mock.calls) {
      expect(name.startsWith(registeredPrefix ?? "")).toBe(false);
    }
  });

  it("rejects an empty folder path before accessing the filesystem", async () => {
    const lstat = vi.spyOn(fs.promises, "lstat").mockRejectedValue(new Error("Unexpected lstat"));
    await expect(
      createClient().datasets.uploadFolder(datasetName, datasetVersion, ""),
    ).rejects.toThrow(/path must not be empty/);
    expect(lstat).not.toHaveBeenCalled();
    expect(requestCount).toBe(0);
  });

  it.skipIf(process.platform === "win32")(
    "resolves parent components on the filesystem",
    async () => {
      const datasets = createClient().datasets;
      await expect(
        datasets.uploadFolder(datasetName, datasetVersion, `${uploadDir}/missing/..`),
      ).rejects.toThrow(/does not exist/);
      expect(requestCount).toBe(0);

      await datasets.uploadFolder(datasetName, datasetVersion, `${uploadDir}/nested/..`);
      expect(registeredFiles()).toEqual({
        "top.txt": "top",
        "nested/inner.txt": "inner",
      });
    },
  );

  it("skips a symbolic link to a file", async (ctx) => {
    if (!trySymlink(externalFile, nodePath.join(uploadDir, "link.txt"), "file")) {
      ctx.skip();
    }
    await createClient().datasets.uploadFolder(datasetName, datasetVersion, uploadDir);
    expect(registeredFiles()).toEqual({ "top.txt": "top", "nested/inner.txt": "inner" });
    expect([...uploaded.values()]).not.toContain(externalContent);
  });

  it("skips a symbolic link to a directory", async (ctx) => {
    if (!trySymlink(externalDir, nodePath.join(uploadDir, "linkdir"), "dir")) {
      ctx.skip();
    }
    await createClient().datasets.uploadFolder(datasetName, datasetVersion, uploadDir);
    expect(registeredFiles()).toEqual({ "top.txt": "top", "nested/inner.txt": "inner" });
    expect([...uploaded.values()]).not.toContain(externalContent);
  });

  it("rejects uploadFile on a symlink", async (ctx) => {
    const linkPath = nodePath.join(uploadDir, "link.txt");
    if (!trySymlink(externalFile, linkPath, "file")) {
      ctx.skip();
    }
    await expect(
      createClient().datasets.uploadFile(datasetName, datasetVersion, linkPath),
    ).rejects.toThrow(/symbolic link/);
    expect(uploaded.size).toBe(0);
  });
  it("rejects uploadFolder on a symlinked folder before any network call", async (ctx) => {
    const linkPath = nodePath.join(root, "data");
    if (!trySymlink(externalDir, linkPath, "dir")) {
      ctx.skip();
    }
    for (const folderPath of [linkPath, `${linkPath}${nodePath.sep}`, `${linkPath}/.`]) {
      await expect(
        createClient().datasets.uploadFolder(datasetName, datasetVersion, folderPath),
      ).rejects.toThrow(/folder is a symbolic link/);
    }
    expect(requestCount).toBe(0);
    expect(uploaded.size).toBe(0);
  });

  it.skipIf(process.platform === "win32")(
    "uploads a clean tree when the native realpath fails",
    async () => {
      vi.spyOn(fs.promises, "realpath").mockRejectedValue(
        Object.assign(new Error("operation not permitted"), { code: "EPERM" }),
      );
      await createClient().datasets.uploadFolder(datasetName, datasetVersion, uploadDir);
      expect(registeredFiles()).toEqual({
        "top.txt": "top",
        "nested/inner.txt": "inner",
      });
    },
  );

  it.runIf(process.platform === "win32")(
    "rejects the folder on Windows when its real path cannot be resolved",
    async () => {
      vi.spyOn(fs.promises, "realpath").mockRejectedValue(
        Object.assign(new Error("operation not permitted"), { code: "EPERM" }),
      );
      await expect(
        createClient().datasets.uploadFolder(datasetName, datasetVersion, uploadDir),
      ).rejects.toThrow(
        /Unable to resolve the real path of the folder \(EPERM\), so its contents cannot be safely uploaded: .*Copy the files to a local folder and upload that folder instead\./,
      );
      expect(requestCount).toBe(0);
      expect(uploaded.size).toBe(0);
    },
  );

  it("uploads a clean tree when realpath fails only for entries", async () => {
    const originalRealpath = fs.promises.realpath.bind(fs.promises);
    vi.spyOn(fs.promises, "realpath").mockImplementation((async (path: fs.PathLike) => {
      const resolved = nodePath.resolve(String(path));
      if (resolved === nodePath.resolve(uploadDir) || String(path).startsWith("/proc/self/fd/")) {
        return originalRealpath(path);
      }
      throw Object.assign(new Error("unknown error"), { code: "EUNKNOWN" });
    }) as typeof fs.promises.realpath);
    const upload = createClient().datasets.uploadFolder(datasetName, datasetVersion, uploadDir);
    if (process.platform === "win32") {
      // On Windows the resolved path of each opened file must be verified.
      await expect(upload).rejects.toMatchObject({ name: "UploadIntegrityError" });
      expect(datasetCreated).toBe(false);
    } else {
      await upload;
      expect(registeredFiles()).toEqual({
        "top.txt": "top",
        "nested/inner.txt": "inner",
      });
    }
  });

  it.skipIf(process.platform === "win32")(
    "skips links to directories when the native realpath fails",
    async (ctx) => {
      if (!trySymlink(externalDir, nodePath.join(uploadDir, "linkdir"), "dir")) {
        ctx.skip();
      }
      vi.spyOn(fs.promises, "realpath").mockRejectedValue(
        Object.assign(new Error("illegal operation on a directory"), { code: "EISDIR" }),
      );
      await createClient().datasets.uploadFolder(datasetName, datasetVersion, uploadDir);
      expect(registeredFiles()).toEqual({ "top.txt": "top", "nested/inner.txt": "inner" });
      expect([...uploaded.values()]).not.toContain(externalContent);
    },
  );

  it("accepts entries reported as links on Windows only when they resolve to themselves", async () => {
    // Windows reports every reparse point (e.g. cloud-file placeholders) as a link in readdir.
    const originalReaddir = fs.promises.readdir.bind(fs.promises);
    const reportedAsLinks = new Set(["upload", "nested", "top.txt"]);
    vi.spyOn(fs.promises, "readdir").mockImplementation((async (
      path: fs.PathLike,
      opts?: unknown,
    ) => {
      const entries = await originalReaddir(path, opts as never);
      for (const entry of entries as unknown as fs.Dirent[]) {
        if (typeof entry === "object" && reportedAsLinks.has(entry.name)) {
          entry.isSymbolicLink = () => true;
        }
      }
      return entries;
    }) as typeof fs.promises.readdir);
    const upload = createClient().datasets.uploadFolder(datasetName, datasetVersion, uploadDir);
    if (process.platform === "win32") {
      await upload;
      expect(registeredFiles()).toEqual({
        "top.txt": "top",
        "nested/inner.txt": "inner",
      });
    } else {
      await expect(upload).rejects.toThrow(/folder is a symbolic link/);
      expect(requestCount).toBe(0);
    }
  });

  it("does not create a dataset when enumeration fails", async () => {
    const originalReaddir = fs.promises.readdir.bind(fs.promises);
    vi.spyOn(fs.promises, "readdir").mockImplementation((async (
      path: fs.PathLike,
      opts?: unknown,
    ) => {
      if (nodePath.resolve(String(path)) === nodePath.resolve(uploadDir, "nested")) {
        throw Object.assign(new Error("permission denied"), { code: "EACCES" });
      }
      return originalReaddir(path, opts as never);
    }) as typeof fs.promises.readdir);
    await expect(
      createClient().datasets.uploadFolder(datasetName, datasetVersion, uploadDir),
    ).rejects.toThrow(/permission denied/);
    expect(requestCount).toBe(0);
    expect(uploaded.size).toBe(0);
  });

  it("rejects a folder when a listed regular file disappears before inspection", async () => {
    const originalReaddir = fs.promises.readdir.bind(fs.promises);
    vi.spyOn(fs.promises, "readdir").mockImplementation((async (
      path: fs.PathLike,
      opts?: unknown,
    ) => {
      const entries = await originalReaddir(path, opts as never);
      if (path === uploadDir) {
        fs.unlinkSync(nodePath.join(uploadDir, "top.txt"));
      }
      return entries;
    }) as typeof fs.promises.readdir);
    await expect(
      createClient().datasets.uploadFolder(datasetName, datasetVersion, uploadDir),
    ).rejects.toThrow(/top\.txt.*disappeared during enumeration/);
    expect(requestCount).toBe(0);
    expect(uploaded.size).toBe(0);
  });

  it("enumerates both sibling paths when they share a directory identity", async () => {
    const first = nodePath.join(uploadDir, "nested");
    const second = nodePath.join(uploadDir, "alias");
    fs.mkdirSync(second);
    fs.writeFileSync(nodePath.join(second, "inner.txt"), "inner");
    const sameIdentity = fs.lstatSync(first, { bigint: true });
    const originalLstat = fs.promises.lstat.bind(fs.promises);
    vi.spyOn(fs.promises, "lstat").mockImplementation((async (
      path: fs.PathLike,
      opts?: fs.StatOptions,
    ) => (path === second ? sameIdentity : originalLstat(path, opts))) as typeof fs.promises.lstat);

    const { files } = await collectUploadFiles(await resolveUploadRoot(uploadDir), "[test]");
    expect(files.map(({ relativePath }) => relativePath).sort()).toEqual([
      "alias/inner.txt",
      "nested/inner.txt",
      "top.txt",
    ]);
  });

  describe("on file systems that do not report file IDs", () => {
    const pathKey = (path: unknown): string => {
      const resolved = nodePath.resolve(String(path));
      return process.platform === "win32" ? resolved.toLowerCase() : resolved;
    };

    /** Reports `ino` as 0 from lstat for the entries selected by `matches`. */
    function zeroLstatIno(matches: (path: string, stat: fs.BigIntStats) => boolean): void {
      const originalLstat = fs.promises.lstat.bind(fs.promises);
      vi.spyOn(fs.promises, "lstat").mockImplementation((async (
        path: fs.PathLike,
        opts?: fs.StatOptions,
      ) => {
        const stat = await originalLstat(path, opts);
        if (typeof stat.ino === "bigint" && matches(pathKey(path), stat as fs.BigIntStats)) {
          (stat as fs.BigIntStats).ino = 0n;
        }
        return stat;
      }) as typeof fs.promises.lstat);
    }

    function rootKeys(): Set<string> {
      return new Set([pathKey(uploadDir), pathKey(fs.realpathSync.native(uploadDir))]);
    }

    it("explains why a single file without a file ID cannot be uploaded", async () => {
      const target = nodePath.join(uploadDir, "top.txt");
      zeroLstatIno((path) => path === pathKey(target));
      await expect(
        createClient().datasets.uploadFile(datasetName, datasetVersion, target),
      ).rejects.toThrow(/does not report file IDs/);
      expect(requestCount).toBe(0);
    });

    it("rejects the folder when its subdirectories do not report file IDs", async () => {
      fs.mkdirSync(nodePath.join(uploadDir, "other"));
      fs.writeFileSync(nodePath.join(uploadDir, "other", "more.txt"), "more");
      const roots = rootKeys();
      zeroLstatIno((path, stat) => stat.isDirectory() && !roots.has(path));
      const warning = vi.spyOn(logger, "warning");
      await expect(
        createClient().datasets.uploadFolder(datasetName, datasetVersion, uploadDir),
      ).rejects.toThrow(/does not report file IDs/);
      expect(warning.mock.calls.flat().join("\n")).not.toMatch(/already visited/);
      expect(requestCount).toBe(0);
      expect(uploaded.size).toBe(0);
    });

    it("rejects a root folder that does not report file IDs", async () => {
      const roots = rootKeys();
      zeroLstatIno((path) => roots.has(path));
      await expect(
        createClient().datasets.uploadFolder(datasetName, datasetVersion, uploadDir),
      ).rejects.toThrow(/does not report file IDs/);
      expect(requestCount).toBe(0);
      expect(uploaded.size).toBe(0);
    });

    it("rejects opened files that do not report file IDs", async () => {
      const uploadRoot = await resolveUploadRoot(uploadDir);
      const { files } = await collectUploadFiles(uploadRoot, "[test]");
      expect(files).toHaveLength(2);
      const probe = await fs.promises.open(nodePath.join(uploadDir, "top.txt"), "r");
      const handlePrototype = Object.getPrototypeOf(probe) as {
        stat: (opts?: fs.StatOptions) => Promise<fs.Stats | fs.BigIntStats>;
      };
      await probe.close();
      zeroLstatIno((_path, stat) => stat.isFile());
      for (const entry of files) {
        entry.stat.ino = 0n;
      }
      const originalStat = handlePrototype.stat;
      vi.spyOn(handlePrototype, "stat").mockImplementation(async function (
        this: unknown,
        opts?: fs.StatOptions,
      ) {
        const stat = await originalStat.call(this, opts);
        if (typeof stat.ino === "bigint") {
          (stat as fs.BigIntStats).ino = 0n;
        }
        return stat;
      });
      for (const entry of files) {
        await expect(openUploadEntry(uploadRoot, entry)).rejects.toMatchObject({
          name: "UploadIntegrityError",
        });
      }
    });
  });

  it("aborts when a file is renamed and recreated before it is opened", async () => {
    const target = nodePath.join(uploadDir, "top.txt");
    const originalOpen = fs.promises.open.bind(fs.promises);
    let recreated = false;
    vi.spyOn(fs.promises, "open").mockImplementation(async (path, flags, mode) => {
      if (!recreated && nodePath.resolve(String(path)) === nodePath.resolve(target)) {
        recreated = true;
        retryFs(() => fs.renameSync(target, nodePath.join(root, "top-moved.txt")));
        fs.writeFileSync(target, externalContent);
      }
      return originalOpen(path, flags, mode);
    });
    await expect(
      createClient().datasets.uploadFolder(datasetName, datasetVersion, uploadDir),
    ).rejects.toMatchObject({ name: "UploadIntegrityError" });
    expect(recreated).toBe(true);
    expect([...uploaded.values()]).not.toContain(externalContent);
    expect(datasetCreated).toBe(false);
  });

  describe.runIf(process.platform === "win32")(
    "junctions that lstat reports as directories",
    () => {
      /** Creates a junction that lstat reports as a directory rather than as a link. */
      async function tryVolumeJunction(target: string, linkPath: string): Promise<boolean> {
        const { execFileSync } = await import("node:child_process");
        let volume: string;
        try {
          volume = execFileSync("mountvol", [nodePath.parse(target).root, "/L"], {
            encoding: "utf8",
          }).trim();
        } catch {
          return false;
        }
        if (!/^\\\\\?\\Volume\{[0-9a-f-]+\}\\$/i.test(volume)) {
          return false;
        }
        try {
          fs.symlinkSync(
            volume + target.slice(nodePath.parse(target).root.length),
            linkPath,
            "junction",
          );
        } catch {
          return false;
        }
        cleanups.push(() => removeLink(linkPath));
        return (
          fs.existsSync(nodePath.join(linkPath, "external.txt")) &&
          !fs.lstatSync(linkPath).isSymbolicLink()
        );
      }

      it("skips such a junction inside the folder", async (ctx) => {
        if (!(await tryVolumeJunction(externalDir, nodePath.join(uploadDir, "volume-link")))) {
          ctx.skip();
        }
        await createClient().datasets.uploadFolder(datasetName, datasetVersion, uploadDir);
        expect(registeredFiles()).toEqual({ "top.txt": "top", "nested/inner.txt": "inner" });
        expect([...uploaded.values()]).not.toContain(externalContent);
      });

      it("rejects a folder containing such a junction when the native realpath fails", async (ctx) => {
        if (!(await tryVolumeJunction(externalDir, nodePath.join(uploadDir, "volume-link")))) {
          ctx.skip();
        }
        vi.spyOn(fs.promises, "realpath").mockRejectedValue(
          Object.assign(new Error("operation not permitted"), { code: "EPERM" }),
        );
        await expect(
          createClient().datasets.uploadFolder(datasetName, datasetVersion, uploadDir),
        ).rejects.toThrow(/Unable to resolve the real path of the folder/);
        expect(requestCount).toBe(0);
        expect(uploaded.size).toBe(0);
      });

      it("rejects such a junction as the folder", async (ctx) => {
        const linkPath = nodePath.join(root, "volume-root");
        if (!(await tryVolumeJunction(externalDir, linkPath))) {
          ctx.skip();
        }
        await expect(
          createClient().datasets.uploadFolder(datasetName, datasetVersion, linkPath),
        ).rejects.toThrow(/folder is a symbolic link/);
        expect(requestCount).toBe(0);
        expect(uploaded.size).toBe(0);
      });

      it("aborts when a directory resolves differently on later checks", async (ctx) => {
        const subDir = nodePath.join(uploadDir, "sub");
        const subFile = nodePath.join(subDir, "external.txt");
        const staging = nodePath.join(root, "staging");
        fs.mkdirSync(subDir);
        fs.writeFileSync(subFile, "original");
        if (!(await tryVolumeJunction(externalDir, staging))) {
          ctx.skip();
        }
        const externalIno = fs.statSync(externalFile, { bigint: true }).ino;
        const replace = createDirectoryReplacement(subDir, staging, root, cleanups);
        const key = (path: unknown): string => nodePath.resolve(String(path)).toLowerCase();
        const targets = new Set([key(subDir), key(subFile)]);
        const realpathCalls = new Set<string>();
        let openedReplacement = false;
        const originalLstat = fs.promises.lstat.bind(fs.promises);
        const originalRealpath = fs.promises.realpath.bind(fs.promises);
        const originalReaddir = fs.promises.readdir.bind(fs.promises);
        const originalOpen = fs.promises.open.bind(fs.promises);
        vi.spyOn(fs.promises, "lstat").mockImplementation((async (
          path: fs.PathLike,
          opts?: fs.StatOptions,
        ) => {
          if (targets.has(key(path))) {
            replace(true);
          }
          return originalLstat(path, opts);
        }) as typeof fs.promises.lstat);
        vi.spyOn(fs.promises, "realpath").mockImplementation((async (path: fs.PathLike) => {
          const pathKey = key(path);
          if (targets.has(pathKey)) {
            // The first resolution of each path sees the original directory, later ones the junction.
            replace(realpathCalls.has(pathKey));
            realpathCalls.add(pathKey);
          }
          return originalRealpath(path);
        }) as typeof fs.promises.realpath);
        vi.spyOn(fs.promises, "readdir").mockImplementation((async (
          path: fs.PathLike,
          opts?: unknown,
        ) => {
          if (key(path) === key(subDir)) {
            replace(true);
          }
          return originalReaddir(path, opts as never);
        }) as typeof fs.promises.readdir);
        vi.spyOn(fs.promises, "open").mockImplementation(async (path, flags, mode) => {
          if (key(path) !== key(subFile)) {
            return originalOpen(path, flags, mode);
          }
          replace(true);
          const handle = await originalOpen(path, flags, mode);
          try {
            openedReplacement = (await handle.stat({ bigint: true })).ino === externalIno;
          } catch (error) {
            await handle.close();
            throw error;
          }
          return handle;
        });
        await expect(
          createClient().datasets.uploadFolder(datasetName, datasetVersion, uploadDir),
        ).rejects.toMatchObject({ name: "UploadIntegrityError" });
        expect(openedReplacement).toBe(true);
        expect([...uploaded.values()]).not.toContain(externalContent);
        expect(datasetCreated).toBe(false);
      });
    },
  );

  describe("when a parent directory changes during upload", () => {
    let subData: string;
    let externalIno: bigint;
    let replace: (replaced: boolean) => void;

    beforeEach((ctx) => {
      const subDir = nodePath.join(uploadDir, "sub");
      const link = nodePath.join(root, "sub-link");
      subData = nodePath.join(subDir, "data.txt");
      fs.mkdirSync(subDir);
      fs.writeFileSync(subData, "original");
      fs.writeFileSync(nodePath.join(externalDir, "data.txt"), externalContent);
      externalIno = fs.statSync(nodePath.join(externalDir, "data.txt"), { bigint: true }).ino;
      if (!trySymlink(externalDir, link, "dir")) {
        ctx.skip();
      }
      cleanups.push(() => removeLink(link));
      replace = createDirectoryReplacement(subDir, link, root, cleanups);
    });

    /**
     * Replaces `sub` during selected file system calls to verify that changes between enumeration
     * and upload are detected.
     */
    function installReplacementHooks(restoreAfterOpen: boolean): {
      openedReplacement: () => boolean;
    } {
      let openedReplacement = false;
      const isTarget = (path: unknown): boolean =>
        nodePath.resolve(String(path)) === nodePath.resolve(subData);
      const originalLstat = fs.promises.lstat.bind(fs.promises);
      const originalOpen = fs.promises.open.bind(fs.promises);
      let enumerated = false;
      vi.spyOn(fs.promises, "lstat").mockImplementation((async (
        path: fs.PathLike,
        opts?: fs.StatOptions,
      ) => {
        if (enumerated || !isTarget(path)) {
          return originalLstat(path, opts);
        }
        enumerated = true;
        replace(true);
        const result = originalLstat(path, opts);
        await result.then(
          () => undefined,
          () => undefined,
        );
        replace(false);
        return result;
      }) as typeof fs.promises.lstat);
      vi.spyOn(fs.promises, "open").mockImplementation(async (path, flags, mode) => {
        if (!isTarget(path)) {
          return originalOpen(path, flags, mode);
        }
        replace(true);
        const handle = await originalOpen(path, flags, mode);
        try {
          openedReplacement = (await handle.stat({ bigint: true })).ino === externalIno;
          if (restoreAfterOpen) {
            replace(false);
          }
        } catch (error) {
          await handle.close();
          throw error;
        }
        return handle;
      });
      return { openedReplacement: () => openedReplacement };
    }

    for (const restoreAfterOpen of [false, true]) {
      it(`aborts the whole upload (restored after open: ${restoreAfterOpen})`, async () => {
        const hooks = installReplacementHooks(restoreAfterOpen);
        await expect(
          createClient().datasets.uploadFolder(datasetName, datasetVersion, uploadDir),
        ).rejects.toMatchObject({ name: "UploadIntegrityError" });
        expect(hooks.openedReplacement()).toBe(true);
        expect([...uploaded.values()]).not.toContain(externalContent);
        expect(datasetCreated).toBe(false);
      });
    }
  });
});
