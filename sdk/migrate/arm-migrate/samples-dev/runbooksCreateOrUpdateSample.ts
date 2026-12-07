// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migrate";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to create a Runbook
 *
 * @summary create a Runbook
 * x-ms-original-file: 2026-08-01-preview/Runbooks_CreateOrUpdate_MaximumSet_Gen.json
 */
async function runbooksCreateOrUpdateMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "11111111-2222-3333-4444-555555555555";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.runbooks.createOrUpdate("rgwaves", "myProject", "runbook1", {
    properties: { scope: { scopeType: "Wave" }, description: "Description" },
  });
  console.log(result);
}

async function main(): Promise<void> {
  await runbooksCreateOrUpdateMaximumSet();
}

main().catch(console.error);
