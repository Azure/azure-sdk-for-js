// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migrate";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to perform an action on a runbook execution.
 *
 * @summary perform an action on a runbook execution.
 * x-ms-original-file: 2026-08-01-preview/RunbookExecutions_PerformAction_MaximumSet_Gen.json
 */
async function runbookExecutionsPerformActionMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "11111111-2222-3333-4444-555555555555";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.runbookExecutions.performAction(
    "rgwaves",
    "myProject",
    "runbook1",
    "execution1",
    { action: "Start", comment: "Approved by owner", targetId: "step-1", entities: ["entity1"] },
  );
  console.log(result);
}

async function main(): Promise<void> {
  await runbookExecutionsPerformActionMaximumSet();
}

main().catch(console.error);
