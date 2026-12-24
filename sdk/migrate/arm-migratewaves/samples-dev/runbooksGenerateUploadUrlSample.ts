// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateWavesManagementClient } from "@azure/arm-migratewaves";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to generates an upload URL for runbook artifact content.
 *
 * @summary generates an upload URL for runbook artifact content.
 * x-ms-original-file: 2026-08-01-preview/Runbooks_GenerateUploadUrl_MaximumSet_Gen.json
 */
async function runbooksGenerateUploadUrlMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F628DFC8-CF82-400F-A6A9-ED3CEC3ECEAD";
  const client = new MigrateWavesManagementClient(credential, subscriptionId);
  const result = await client.runbooks.generateUploadUrl("rgwaves", "project1", "runbook1", {
    path: "runbooks/runbook1/input.json",
  });
  console.log(result);
}

async function main(): Promise<void> {
  await runbooksGenerateUploadUrlMaximumSet();
}

main().catch(console.error);
