// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migrate";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to get a URL to download runbook content.
 *
 * @summary get a URL to download runbook content.
 * x-ms-original-file: 2026-08-01-preview/Runbooks_GenerateDownloadUrl_MaximumSet_Gen.json
 */
async function runbooksGenerateDownloadUrlMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "11111111-2222-3333-4444-555555555555";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.runbooks.generateDownloadUrl("rgwaves", "myProject", "runbook1", {
    mode: "Directory",
  });
  console.log(result);
}

async function main(): Promise<void> {
  await runbooksGenerateDownloadUrlMaximumSet();
}

main().catch(console.error);
