// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { MigrateWavesManagementClient } = require("@azure/arm-migratewaves");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to deletes a step from the runbook.
 *
 * @summary deletes a step from the runbook.
 * x-ms-original-file: 2026-08-01-preview/Runbooks_DeleteStep_MaximumSet_Gen.json
 */
async function runbooksDeleteStepMaximumSet() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F628DFC8-CF82-400F-A6A9-ED3CEC3ECEAD";
  const client = new MigrateWavesManagementClient(credential, subscriptionId);
  const result = await client.runbooks.deleteStep("rgwaves", "project1", "runbook1", {
    stepId: "approval-step",
  });
  console.log(result);
}

async function main() {
  await runbooksDeleteStepMaximumSet();
}

main().catch(console.error);
