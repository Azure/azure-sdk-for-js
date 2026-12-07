// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { MigrateClient } = require("@azure/arm-migrate");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to update the status of a step of a runbook execution.
 *
 * @summary update the status of a step of a runbook execution.
 * x-ms-original-file: 2026-08-01-preview/RunbookExecutions_UpdateStepStatus_MaximumSet_Gen.json
 */
async function runbookExecutionsUpdateStepStatusMaximumSet() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "11111111-2222-3333-4444-555555555555";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.runbookExecutions.updateStepStatus(
    "rgwaves",
    "myProject",
    "runbook1",
    "execution1",
    { action: "Start", comment: "Approved by owner", targetId: "step-1", entities: ["entity1"] },
  );
  console.log(result);
}

async function main() {
  await runbookExecutionsUpdateStepStatusMaximumSet();
}

main().catch(console.error);
