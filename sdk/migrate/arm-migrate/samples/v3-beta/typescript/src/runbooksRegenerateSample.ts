// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migrate";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to regenerate a runbook from its current scope and configuration.
 *
 * @summary regenerate a runbook from its current scope and configuration.
 * x-ms-original-file: 2026-08-01-preview/Runbooks_Regenerate_MaximumSet_Gen.json
 */
async function runbooksRegenerateMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "11111111-2222-3333-4444-555555555555";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.runbooks.regenerate("rgwaves", "myProject", "runbook1");
  console.log(result);
}

async function main(): Promise<void> {
  await runbooksRegenerateMaximumSet();
}

main().catch(console.error);
