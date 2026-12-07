// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migrate";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to get a URL to upload runbook execution content.
 *
 * @summary get a URL to upload runbook execution content.
 * x-ms-original-file: 2026-08-01-preview/RunbookExecutions_GenerateUploadUrl_MaximumSet_Gen.json
 */
async function runbookExecutionsGenerateUploadUrlMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "11111111-2222-3333-4444-555555555555";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.runbookExecutions.generateUploadUrl(
    "rgwaves",
    "myProject",
    "runbook1",
    "execution1",
    { path: "runbook/content.zip" },
  );
  console.log(result);
}

async function main(): Promise<void> {
  await runbookExecutionsGenerateUploadUrlMaximumSet();
}

main().catch(console.error);
