// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { MigrateWavesManagementClient } = require("@azure/arm-migratewaves");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to provides an approval decision for a step in the runbook execution.
 *
 * @summary provides an approval decision for a step in the runbook execution.
 * x-ms-original-file: 2026-08-01-preview/RunbookExecutions_ProvideApproval_MaximumSet_Gen.json
 */
async function runbookExecutionsProvideApprovalMaximumSet() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F628DFC8-CF82-400F-A6A9-ED3CEC3ECEAD";
  const client = new MigrateWavesManagementClient(credential, subscriptionId);
  const result = await client.runbookExecutions.provideApproval(
    "rgwaves",
    "project1",
    "runbook1",
    "execution1",
    {
      action: "Approve",
      comment: "Approved after validation completed.",
      targetId: "approval-step",
      entities: ["entity1"],
    },
  );
  console.log(result);
}

async function main() {
  await runbookExecutionsProvideApprovalMaximumSet();
}

main().catch(console.error);
