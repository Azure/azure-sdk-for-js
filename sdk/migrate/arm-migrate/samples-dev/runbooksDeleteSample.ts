// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migrate";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to delete a Runbook
 *
 * @summary delete a Runbook
 * x-ms-original-file: 2026-08-01-preview/Runbooks_Delete_MaximumSet_Gen.json
 */
async function runbooksDeleteMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "11111111-2222-3333-4444-555555555555";
  const client = new MigrateClient(credential, subscriptionId);
  await client.runbooks.delete("rgwaves", "myProject", "runbook1");
}

async function main(): Promise<void> {
  await runbooksDeleteMaximumSet();
}

main().catch(console.error);
