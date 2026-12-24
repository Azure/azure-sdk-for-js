// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateWavesManagementClient } from "@azure/arm-migratewaves";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to performs an action on the runbook execution.
 *
 * @summary performs an action on the runbook execution.
 * x-ms-original-file: 2026-08-01-preview/RunbookExecutions_PerformAction_MaximumSet_Gen.json
 */
async function runbookExecutionsPerformActionMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F628DFC8-CF82-400F-A6A9-ED3CEC3ECEAD";
  const client = new MigrateWavesManagementClient(credential, subscriptionId);
  const result = await client.runbookExecutions.performAction(
    "rgwaves",
    "project1",
    "runbook1",
    "execution1",
    {
      action: "Pause",
      comment: "Paused for a scheduled validation window.",
      targetId: "workstream1",
      entities: ["entity1"],
    },
  );
  console.log(result);
}

async function main(): Promise<void> {
  await runbookExecutionsPerformActionMaximumSet();
}

main().catch(console.error);
