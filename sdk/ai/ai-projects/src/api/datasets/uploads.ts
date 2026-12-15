// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import fs from "node:fs";
import type { BigIntStats } from "node:fs";
import nodePath from "node:path";
import { ContainerClient } from "@azure/storage-blob";
import type { DatasetUploadInternalOptions, AIProjectContext as Client } from "../index.js";
import type { DatasetVersionUnion, PendingUploadRequest } from "../../models/models.js";
import { logger } from "../../logger.js";
import {
  collectUploadFiles,
  openRegularFile,
  openUploadEntry,
  resolveUploadRoot,
  uploadFromHandle,
} from "../localUploadFiles.js";
import { createOrUpdate, pendingUpload } from "./operations.js";

// Removes the SAS token (and any other query or fragment) so the dataset does not reference upload credentials.
function getUnsignedUrl(url: string): string {
  const unsignedUrl = new URL(url);
  unsignedUrl.search = "";
  unsignedUrl.hash = "";
  return unsignedUrl.toString();
}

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
    dataUri: getUnsignedUrl(blockBlobClient.url),
  });
  return datasetVersion;
}

/**
 * Uploads the regular files of a folder, preserving their relative paths as blob names.
 * Symbolic links and junctions inside the folder are skipped, and the folder itself must not be a
 * symbolic link or junction. All local validation and enumeration happens before the dataset is
 * created. If a file or directory changes between enumeration and upload, the whole upload is
 * aborted and no dataset version is created.
 */
export async function uploadFolder(
  context: Client,
  name: string,
  version: string,
  folderPath: string,
  options?: DatasetUploadInternalOptions,
): Promise<DatasetVersionUnion> {
  const root = await resolveUploadRoot(folderPath, {
    fileMessage: "The provided path is actually a file. Use method uploadFile instead",
  });
  const { files: allFiles } = await collectUploadFiles(root, "[uploadFolder]");

  let filteredFiles = allFiles;
  if (options?.filePattern) {
    try {
      const filePattern = new RegExp(options.filePattern);
      filteredFiles = allFiles.filter((file) =>
        filePattern.test(`${folderPath}/${file.relativePath}`),
      );
    } catch {
      // If regex pattern is invalid, ignore the pattern and upload all files
    }
  }

  if (filteredFiles.length === 0) {
    throw new Error("The provided folder is empty.");
  }

  const { containerClient, version: outputVersion } = await createDatasetAndGetItsContainer(
    context,
    name,
    version,
    options,
  );

  // Upload each file to blob storage while maintaining relative paths
  for (const entry of filteredFiles) {
    const blobName = entry.relativePath;
    logger.verbose(`[uploadFolderAndCreate] Start uploading file as blob '${blobName}'`);
    const blobClient = containerClient.getBlockBlobClient(blobName);
    // Throws (aborting the whole upload) if the file no longer matches what was enumerated.
    const handle = await openUploadEntry(root, entry);
    await uploadFromHandle(handle, (stream) => blobClient.uploadStream(stream));
    logger.verbose(`[uploadFolderAndCreate] Done uploading file as blob '${blobName}'`);
  }

  // Create dataset version that references this folder
  const datasetVersion = await createOrUpdate(context, name, outputVersion, {
    name: name,
    version: outputVersion,
    type: "uri_folder",
    dataUri: getUnsignedUrl(containerClient.url),
  });

  return datasetVersion;
}
