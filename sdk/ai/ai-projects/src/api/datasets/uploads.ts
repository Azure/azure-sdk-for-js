// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import fs from "node:fs";
import type { BigIntStats, ReadStream } from "node:fs";
import type { FileHandle } from "node:fs/promises";
import nodePath from "node:path";
import { ContainerClient } from "@azure/storage-blob";
import type { DatasetUploadInternalOptions, AIProjectContext as Client } from "../index.js";
import type { DatasetVersionUnion, PendingUploadRequest } from "../../models/models.js";
import { logger } from "../../logger.js";
import { createOrUpdate, pendingUpload } from "./operations.js";

// Internal helper method to create a new dataset and return a ContainerClient from azure-storage-blob package, to the dataset's blob storage.
async function createDatasetAndGetItsContainer(
  context: Client,
  name: string,
  version: string,
  options?: DatasetUploadInternalOptions,
): Promise<{ containerClient: ContainerClient; version: string }> {
  const { connectionName, projectOptions = {} } = options || {};
  // Start a pending upload to get the container URL with SAS token
  const pendingUploadResponse = await pendingUpload(context, name, version, {
    pendingUploadType: "BlobReference",
    connectionName,
  } as PendingUploadRequest);

  const blobReference = pendingUploadResponse.blobReference;
  // Validate the response
  if (!blobReference) {
    throw new Error("Blob reference for consumption is not present");
  }

  if (!blobReference.credential?.type) {
    throw new Error("Credential type is not present");
  }

  if (blobReference.credential.type !== "SAS") {
    throw new Error("Credential type is not SAS");
  }

  if (!blobReference.blobUri) {
    throw new Error("Blob URI is not present or empty");
  }

  // Log metadata only; upload URLs can contain credentials.
  logger.verbose(
    `[createDatasetAndGetItsContainer] pendingUploadResponse.pendingUploadId = ${pendingUploadResponse.pendingUploadId}`,
  );
  logger.verbose(
    `[createDatasetAndGetItsContainer] pendingUploadResponse.pendingUploadType = ${pendingUploadResponse.pendingUploadType}`,
  );
  logger.verbose(
    `[createDatasetAndGetItsContainer] blobReference.storageAccountArmId = ${blobReference.storageAccountArmId}`,
  );
  logger.verbose(
    `[createDatasetAndGetItsContainer] blobReference.credential.type = ${blobReference.credential.type}`,
  );

  // Create container client from the blob URI (which includes the SAS token)
  const containerClient = new ContainerClient(blobReference.credential.sasUri);

  const pipeline = containerClient["storageClientContext"].pipeline;
  for (const { policy } of projectOptions.additionalPolicies ?? []) {
    pipeline.addPolicy(policy, { afterPhase: "Sign" });
  }

  return {
    containerClient,
    version,
  };
}

// O_NOFOLLOW and O_NONBLOCK are undefined on Windows; openRegularFile's identity check covers it.
const SAFE_OPEN_FLAGS =
  fs.constants.O_RDONLY | (fs.constants.O_NOFOLLOW ?? 0) | (fs.constants.O_NONBLOCK ?? 0);

function isWithinRoot(root: string, candidate: string): boolean {
  const relative = nodePath.relative(root, candidate);
  return (
    relative === "" ||
    (!nodePath.isAbsolute(relative) &&
      relative !== ".." &&
      !relative.startsWith(`..${nodePath.sep}`))
  );
}

function isSameFile(expected: BigIntStats, actual: BigIntStats): boolean {
  if (actual.ino !== expected.ino) {
    return false;
  }
  // On Windows, path-based and handle-based stats can report different volume serial numbers
  // for the same file, so compare the creation time instead of the device id.
  return process.platform === "win32"
    ? actual.birthtimeNs === expected.birthtimeNs
    : actual.dev === expected.dev;
}

/**
 * Opens a regular file without following symbolic links and verifies that the opened handle
 * refers to the same file that was observed by `lstat`, so the file cannot be swapped between
 * enumeration and upload.
 */
async function openRegularFile(filePath: string, expected: BigIntStats): Promise<FileHandle> {
  const handle = await fs.promises.open(filePath, SAFE_OPEN_FLAGS);
  try {
    const actual = await handle.stat({ bigint: true });
    if (!actual.isFile() || !isSameFile(expected, actual)) {
      throw new Error(`File changed while preparing upload: ${filePath}`);
    }
    return handle;
  } catch (error) {
    await handle.close();
    throw error;
  }
}

async function uploadFromHandle(
  handle: FileHandle,
  upload: (stream: ReadStream) => Promise<unknown>,
): Promise<void> {
  const stream = handle.createReadStream({ start: 0, autoClose: false });
  try {
    await upload(stream);
  } finally {
    stream.destroy();
    await handle.close();
  }
}

export async function uploadFile(
  context: Client,
  name: string,
  version: string,
  filePath: string,
  options?: DatasetUploadInternalOptions,
): Promise<DatasetVersionUnion> {
  let stat: BigIntStats;
  try {
    stat = await fs.promises.lstat(filePath, { bigint: true });
  } catch {
    throw new Error(`File does not exist at path: ${filePath}`);
  }
  if (stat.isDirectory()) {
    throw new Error(`The provided file is actually a folder. Use method uploadFolder instead`);
  }
  if (stat.isSymbolicLink()) {
    throw new Error(`The provided file is a symbolic link, which is not supported: ${filePath}`);
  }
  if (!stat.isFile()) {
    throw new Error(`The provided path is not a regular file: ${filePath}`);
  }

  const handle = await openRegularFile(filePath, stat);
  let containerClient: ContainerClient;
  let outputVersion: string;
  try {
    ({ containerClient, version: outputVersion } = await createDatasetAndGetItsContainer(
      context,
      name,
      version,
      options,
    ));
  } catch (error) {
    await handle.close();
    throw error;
  }
  // file name as blob name
  const blobName = nodePath.basename(filePath);
  const blockBlobClient = containerClient.getBlockBlobClient(blobName);
  await uploadFromHandle(handle, (stream) => blockBlobClient.uploadStream(stream));

  const datasetVersion = await createOrUpdate(context, name, outputVersion, {
    name: name,
    version: outputVersion,
    type: "uri_file",
    dataUri: blockBlobClient.url,
  });
  return datasetVersion;
}

type DirectoryIdentity = { path: string; stat: BigIntStats };
type FolderEntry = {
  path: string;
  absolutePath: string;
  stat: BigIntStats;
  chain: DirectoryIdentity[];
};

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
 * Verifies, after a file has been opened, that the handle still refers to a file inside the
 * upload root. This guards against a directory in the path being swapped for a link between
 * enumeration and open. Returns a reason when the file must be skipped.
 */
async function verifyOpenedFile(
  handle: FileHandle,
  entry: FolderEntry,
  realRoot: string,
): Promise<string | undefined> {
  if (process.platform === "linux") {
    let resolved: string | undefined;
    try {
      resolved = await fs.promises.realpath(`/proc/self/fd/${handle.fd}`);
    } catch {
      // /proc is unavailable; rely on the path-based checks below.
    }
    if (resolved !== undefined && (resolved === realRoot || !isWithinRoot(realRoot, resolved))) {
      return "the opened file resolves outside the folder";
    }
  }
  for (const directory of entry.chain) {
    if (!(await isSameDirectory(directory))) {
      return `directory '${directory.path}' changed while preparing upload`;
    }
  }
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
    return "the file changed while preparing upload";
  }
  return undefined;
}

/**
 * Uploads the regular files of a folder, preserving their relative paths as blob names.
 * Symbolic links (and Windows junctions) inside the folder are skipped, and files that do not
 * resolve within the folder are never uploaded. The folder itself must not be a symbolic link.
 * Ancestor directories of `folderPath` are not validated and must be trusted by the caller.
 */
export async function uploadFolder(
  context: Client,
  name: string,
  version: string,
  folderPath: string,
  options?: DatasetUploadInternalOptions,
): Promise<DatasetVersionUnion> {
  // Resolve first so trailing separators do not make lstat follow a link at the root.
  const rootPath = nodePath.resolve(folderPath);
  let rootStat: BigIntStats;
  try {
    rootStat = await fs.promises.lstat(rootPath, { bigint: true });
  } catch {
    throw new Error(`Folder does not exist at path: ${folderPath}`);
  }
  if (rootStat.isSymbolicLink()) {
    throw new Error(
      `The provided folder is a symbolic link, which is not supported: ${folderPath}`,
    );
  }
  // Check if the folder is a file
  if (rootStat.isFile()) {
    throw new Error(`The provided path is actually a file. Use method uploadFile instead`);
  }
  if (!rootStat.isDirectory()) {
    throw new Error(`The provided path is not a folder: ${folderPath}`);
  }
  const rootIdentity: DirectoryIdentity = { path: rootPath, stat: rootStat };
  const realRoot = await fs.promises.realpath(rootPath);
  if (!(await isSameDirectory({ path: realRoot, stat: rootStat }))) {
    throw new Error(`Folder changed while preparing upload: ${folderPath}`);
  }

  const { containerClient, version: outputVersion } = await createDatasetAndGetItsContainer(
    context,
    name,
    version,
    options,
  );

  if (!(await isSameDirectory(rootIdentity))) {
    throw new Error(`Folder changed while preparing upload: ${folderPath}`);
  }

  // Recursively collect regular files, never following symbolic links or leaving the root folder.
  async function getAllFiles(
    dir: string,
    chain: DirectoryIdentity[],
    fileList: FolderEntry[] = [],
  ): Promise<FolderEntry[]> {
    const absoluteDir = chain[chain.length - 1].path;
    const files = await fs.promises.readdir(absoluteDir);

    for (const file of files) {
      const filePath = `${dir}/${file}`;
      const absolutePath = nodePath.join(absoluteDir, file);
      const stat = await fs.promises.lstat(absolutePath, { bigint: true });

      if (stat.isSymbolicLink()) {
        logger.warning(`[uploadFolder] Skipping symbolic link '${filePath}'`);
        continue;
      }
      if (!stat.isDirectory() && !stat.isFile()) {
        logger.warning(`[uploadFolder] Skipping '${filePath}' because it is not a regular file`);
        continue;
      }
      if (!isWithinRoot(realRoot, await fs.promises.realpath(absolutePath))) {
        logger.warning(
          `[uploadFolder] Skipping '${filePath}' because it resolves outside the folder`,
        );
        continue;
      }

      if (stat.isDirectory()) {
        await getAllFiles(filePath, [...chain, { path: absolutePath, stat }], fileList);
      } else {
        fileList.push({ path: filePath, absolutePath, stat, chain });
      }
    }

    return fileList;
  }

  // Get all files in the folder
  const allFiles = await getAllFiles(folderPath, [rootIdentity]);
  let filteredFiles = allFiles;
  if (options?.filePattern) {
    try {
      const filePattern = new RegExp(options.filePattern);
      filteredFiles = allFiles.filter((file) => filePattern.test(file.path));
    } catch {
      // If regex pattern is invalid, ignore the pattern and upload all files
    }
  }

  if (filteredFiles.length === 0) {
    throw new Error("The provided folder is empty.");
  }

  // Upload each file to blob storage while maintaining relative paths
  for (const entry of filteredFiles) {
    const { path: filePath, stat } = entry;
    // Create blob name as relative path from the base folder
    const relativePath = nodePath.relative(folderPath, filePath).split(nodePath.sep).join("/");

    logger.verbose(
      `[uploadFolderAndCreate] Start uploading file '${filePath}' as blob '${relativePath}'`,
    );

    // Get a block blob client for the relative path
    const blobClient = containerClient.getBlockBlobClient(relativePath);

    // Re-open without following links and confirm it is still the enumerated regular file
    const handle = await openRegularFile(entry.absolutePath, stat);
    const skipReason = await verifyOpenedFile(handle, entry, realRoot).catch(
      () => "the file could not be verified",
    );
    if (skipReason !== undefined) {
      await handle.close();
      logger.warning(`[uploadFolder] Skipping '${filePath}' because ${skipReason}`);
      continue;
    }
    await uploadFromHandle(handle, (stream) => blobClient.uploadStream(stream));
    logger.verbose(
      `[uploadFolderAndCreate] Done uploading file '${filePath}' as blob '${relativePath}'`,
    );
  }

  // Create dataset version that references this folder
  const datasetVersion = await createOrUpdate(context, name, outputVersion, {
    name: name,
    version: outputVersion,
    type: "uri_folder",
    dataUri: containerClient.url,
  });

  return datasetVersion;
}
