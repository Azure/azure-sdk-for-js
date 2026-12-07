// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migrate";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to add a step to a runbook.
 *
 * @summary add a step to a runbook.
 * x-ms-original-file: 2026-08-01-preview/Runbooks_AddStep_MaximumSet_Gen.json
 */
async function runbooksAddStepMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "11111111-2222-3333-4444-555555555555";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.runbooks.addStep("rgwaves", "myProject", "runbook1", {
    stepRef: "common.manual",
    workstreamId: "workstream-1",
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

async function main(): Promise<void> {
  await runbooksAddStepMaximumSet();
}

main().catch(console.error);
