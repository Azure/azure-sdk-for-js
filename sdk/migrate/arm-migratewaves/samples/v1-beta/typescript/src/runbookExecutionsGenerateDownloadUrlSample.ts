// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateWavesManagementClient } from "@azure/arm-migratewaves";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to generates a download URL for runbook execution artifact content.
 *
 * @summary generates a download URL for runbook execution artifact content.
 * x-ms-original-file: 2026-08-01-preview/RunbookExecutions_GenerateDownloadUrl_MaximumSet_Gen.json
 */
async function runbookExecutionsGenerateDownloadUrlMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F628DFC8-CF82-400F-A6A9-ED3CEC3ECEAD";
  const client = new MigrateWavesManagementClient(credential, subscriptionId);
  const result = await client.runbookExecutions.generateDownloadUrl(
    "rgwaves",
    "project1",
    "runbook1",
    "execution1",
    { mode: "File", path: "logs/execution.log" },
  );
  console.log(result);
}

async function main(): Promise<void> {
  await runbookExecutionsGenerateDownloadUrlMaximumSet();
}

main().catch(console.error);
