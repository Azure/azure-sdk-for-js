// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateWavesManagementClient } from "@azure/arm-migratewaves";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to updates a runbook execution.
 *
 * @summary updates a runbook execution.
 * x-ms-original-file: 2026-08-01-preview/RunbookExecutions_Update_MaximumSet_Gen.json
 */
async function runbookExecutionsUpdateMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F628DFC8-CF82-400F-A6A9-ED3CEC3ECEAD";
  const client = new MigrateWavesManagementClient(credential, subscriptionId);
  const result = await client.runbookExecutions.update(
    "rgwaves",
    "project1",
    "runbook1",
    "execution1",
    { properties: { status: "Paused" } },
  );
  console.log(result);
}

async function main(): Promise<void> {
  await runbookExecutionsUpdateMaximumSet();
}

main().catch(console.error);
