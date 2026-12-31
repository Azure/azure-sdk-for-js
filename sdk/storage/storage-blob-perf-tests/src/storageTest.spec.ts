// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { randomUUID } from "node:crypto";
import { PerfTest, getEnvVar } from "@azure-tools/test-perf";
import type { Pipeline } from "@azure/core-rest-pipeline";
import {
  BlobServiceClient,
  ContainerClient,
  StorageSharedKeyCredential,
} from "@azure/storage-blob";
import { getValueInConnString } from "./utils/utils.js";

// Expects the .env file at the same level
import "dotenv/config";

export abstract class StorageBlobTest<TOptions> extends PerfTest<TOptions> {
  blobServiceClient: BlobServiceClient;
  containerClient: ContainerClient;
  sharedKeyCredential: StorageSharedKeyCredential;
  static containerName = randomUUID();

  constructor() {
    super();
    const connectionString = getEnvVar("STORAGE_CONNECTION_STRING");
    this.sharedKeyCredential = new StorageSharedKeyCredential(
      getValueInConnString(connectionString, "AccountName"),
      getValueInConnString(connectionString, "AccountKey"),
    );
    this.blobServiceClient = BlobServiceClient.fromConnectionString(connectionString);
    const options = this.configureClientOptions({ additionalPolicies: [] });

    // Blob 12.35.0 moved the pipeline to `client`.
    const context = this.blobServiceClient["storageClientContext"] as
      { client: { pipeline: Pipeline } } | { pipeline: Pipeline };
    const pipeline = "client" in context ? context.client.pipeline : context.pipeline;
    for (const { policy } of options.additionalPolicies ?? []) {
      pipeline.addPolicy(policy, { afterPhase: "Sign" });
    }
    this.containerClient = this.blobServiceClient.getContainerClient(StorageBlobTest.containerName);
  }

  public async globalSetup() {
    await this.containerClient.create();
  }

  public async globalCleanup() {
    await this.containerClient.delete();
  }
}
