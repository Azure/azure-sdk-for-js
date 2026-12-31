// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateWavesManagementClient } from "@azure/arm-migratewaves";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to generates an upload URL for runbook execution artifact content.
 *
 * @summary generates an upload URL for runbook execution artifact content.
 * x-ms-original-file: 2026-08-01-preview/RunbookExecutions_GenerateUploadUrl_MaximumSet_Gen.json
 */
async function runbookExecutionsGenerateUploadUrlMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F628DFC8-CF82-400F-A6A9-ED3CEC3ECEAD";
  const client = new MigrateWavesManagementClient(credential, subscriptionId);
  const result = await client.runbookExecutions.generateUploadUrl(
    "rgwaves",
    "project1",
    "runbook1",
    "execution1",
    { path: "logs/validation.json" },
  );
  console.log(result);
}

async function main(): Promise<void> {
  await runbookExecutionsGenerateUploadUrlMaximumSet();
}

main().catch(console.error);
