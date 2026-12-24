// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateWavesManagementClient } from "@azure/arm-migratewaves";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to updates the status of a step in the runbook execution.
 *
 * @summary updates the status of a step in the runbook execution.
 * x-ms-original-file: 2026-08-01-preview/RunbookExecutions_UpdateStepStatus_MaximumSet_Gen.json
 */
async function runbookExecutionsUpdateStepStatusMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F628DFC8-CF82-400F-A6A9-ED3CEC3ECEAD";
  const client = new MigrateWavesManagementClient(credential, subscriptionId);
  const result = await client.runbookExecutions.updateStepStatus(
    "rgwaves",
    "project1",
    "runbook1",
    "execution1",
    {
      action: "Complete",
      comment: "Replication completed successfully.",
      targetId: "replicate-step",
      entities: ["entity1"],
    },
  );
  console.log(result);
}

async function main(): Promise<void> {
  await runbookExecutionsUpdateStepStatusMaximumSet();
}

main().catch(console.error);
