// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { MigrateWavesManagementClient } = require("@azure/arm-migratewaves");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to updates a step in the runbook.
 *
 * @summary updates a step in the runbook.
 * x-ms-original-file: 2026-08-01-preview/Runbooks_UpdateStep_MaximumSet_Gen.json
 */
async function runbooksUpdateStepMaximumSet() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F628DFC8-CF82-400F-A6A9-ED3CEC3ECEAD";
  const client = new MigrateWavesManagementClient(credential, subscriptionId);
  const result = await client.runbooks.updateStep("rgwaves", "project1", "runbook1", {
    stepId: "migrate-step",
    displayName: "Migrate production servers",
    description: "Migrates servers after replication completes.",
    dependsOn: [{ waitFor: "Step", stepId: "replicate-step" }],
  });
  console.log(result);
}

async function main() {
  await runbooksUpdateStepMaximumSet();
}

main().catch(console.error);
