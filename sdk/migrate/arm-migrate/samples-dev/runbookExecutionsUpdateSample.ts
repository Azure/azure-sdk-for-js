// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migrate";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to update a runbook execution.
 *
 * @summary update a runbook execution.
 * x-ms-original-file: 2026-08-01-preview/RunbookExecutions_Update_MaximumSet_Gen.json
 */
async function runbookExecutionsUpdateMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "11111111-2222-3333-4444-555555555555";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.runbookExecutions.update(
    "rgwaves",
    "myProject",
    "runbook1",
    "execution1",
    { properties: { status: "Running" } },
  );
  console.log(result);
}

async function main(): Promise<void> {
  await runbookExecutionsUpdateMaximumSet();
}

main().catch(console.error);
