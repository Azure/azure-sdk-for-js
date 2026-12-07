// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { MigrateClient } = require("@azure/arm-migrate");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to perform an action on a runbook execution.
 *
 * @summary perform an action on a runbook execution.
 * x-ms-original-file: 2026-08-01-preview/RunbookExecutions_PerformAction_MaximumSet_Gen.json
 */
async function runbookExecutionsPerformActionMaximumSet() {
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

async function main() {
  await runbookExecutionsPerformActionMaximumSet();
}

main().catch(console.error);
