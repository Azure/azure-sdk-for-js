// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { MigrateClient } = require("@azure/arm-migrate");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to update a step of a runbook.
 *
 * @summary update a step of a runbook.
 * x-ms-original-file: 2026-08-01-preview/Runbooks_UpdateStep_MaximumSet_Gen.json
 */
async function runbooksUpdateStepMaximumSet() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "11111111-2222-3333-4444-555555555555";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.runbooks.updateStep("rgwaves", "myProject", "runbook1", {
    stepId: "step-1",
    displayName: "Display name",
    description: "Description",
    dependsOn: [
      {
        waitFor: "Step",
        stepId: "step-1",
        entityPairs: [{ dependentEntity: "entity1", waitsFor: "entity2" }],
      },
    ],
  });
  console.log(result);
}

async function main() {
  await runbooksUpdateStepMaximumSet();
}

main().catch(console.error);
