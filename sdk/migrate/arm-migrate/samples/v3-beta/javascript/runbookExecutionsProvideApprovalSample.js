// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { MigrateClient } = require("@azure/arm-migrate");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to approve a step of a runbook execution that is waiting for approval.
 *
 * @summary approve a step of a runbook execution that is waiting for approval.
 * x-ms-original-file: 2026-08-01-preview/RunbookExecutions_ProvideApproval_MaximumSet_Gen.json
 */
async function runbookExecutionsProvideApprovalMaximumSet() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "11111111-2222-3333-4444-555555555555";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.runbookExecutions.provideApproval(
    "rgwaves",
    "myProject",
    "runbook1",
    "execution1",
    { action: "Approve", comment: "Approved by owner", targetId: "step-1", entities: ["entity1"] },
  );
  console.log(result);
}

async function main() {
  await runbookExecutionsProvideApprovalMaximumSet();
}

main().catch(console.error);
