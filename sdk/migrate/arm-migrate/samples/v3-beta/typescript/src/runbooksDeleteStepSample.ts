// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migrate";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to delete a step from a runbook.
 *
 * @summary delete a step from a runbook.
 * x-ms-original-file: 2026-08-01-preview/Runbooks_DeleteStep_MaximumSet_Gen.json
 */
async function runbooksDeleteStepMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "11111111-2222-3333-4444-555555555555";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.runbooks.deleteStep("rgwaves", "myProject", "runbook1", {
    stepId: "step-1",
  });
  console.log(result);
}

async function main(): Promise<void> {
  await runbooksDeleteStepMaximumSet();
}

main().catch(console.error);
