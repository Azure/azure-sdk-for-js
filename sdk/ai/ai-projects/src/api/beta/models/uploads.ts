// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { BlobServiceClient } from "@azure/storage-blob";
import type { AIProjectContext as Client } from "../../index.js";
import type { ModelVersion } from "../../../models/models.js";
import type { BetaModelsCreateFromSourceOptions } from "./options.js";
import {
  collectUploadFiles,
  openUploadEntry,
  resolveUploadRoot,
  uploadFromHandle,
} from "../../localUploadFiles.js";
import { get, pendingCreateVersion, pendingUpload } from "./operations.js";

/**
 * Uploads the regular files of `source` and registers a model version. `source` must contain only
 * regular files and directories: a symbolic link or junction anywhere in it (or as `source`
 * itself) is rejected. Local validation and enumeration happen before the pending upload is
 * started; if a file or directory changes between enumeration and upload, the whole operation is
 * aborted.
 */
export async function createFromSource(
  context: Client,
  name: string,
  version: string,
  source: string,
  options: BetaModelsCreateFromSourceOptions = {},
): Promise<ModelVersion> {
  const pollingTimeout = options.pollingTimeout ?? 300_000;
  const pollingInterval = options.pollingInterval ?? 2_000;

  // Validate and enumerate local files before contacting the service
  const root = await resolveUploadRoot(source);
  const { files } = await collectUploadFiles(root, "[models.create]", { rejectLinks: true });
  if (files.length === 0) {
    throw new Error("The provided folder contains no files to upload.");
  }

  // Step 1: Get a pending upload SAS URL
  const uploadResponse = await pendingUpload(context, name, version, {
    pendingUploadType: "TemporaryBlobReference",
  });

  // Step 2: Upload local files to the blob container
  const containerClient = new BlobServiceClient(
    uploadResponse.blobReference.credential.sasUri,
  ).getContainerClient("");
  for (const entry of files) {
    const blockBlobClient = containerClient.getBlockBlobClient(entry.relativePath);
    // Throws (aborting the whole upload) if the file no longer matches what was enumerated.
    const handle = await openUploadEntry(root, entry);
    await uploadFromHandle(handle, (stream) => blockBlobClient.uploadStream(stream));
  }

  // Step 3: Trigger async model version creation
  await pendingCreateVersion(context, name, version, {
    blobUri: uploadResponse.blobReference.blobUri,
    weightType: options.weightType,
    baseModel: options.baseModel,
    description: options.description,
    tags: options.tags,
    name,
    version,
  });

  // Step 4: Poll until the model version is available
  const deadline = Date.now() + pollingTimeout;
  while (Date.now() < deadline) {
    try {
      return await get(context, name, version);
    } catch (e: unknown) {
      if (typeof e === "object" && e !== null && "statusCode" in e && e.statusCode === 404) {
        await new Promise((resolve) => setTimeout(resolve, pollingInterval));
      } else {
        throw e;
      }
    }
  }
  throw new Error(
    `Model version '${name}@${version}' did not become available within ${pollingTimeout}ms.`,
  );
}
