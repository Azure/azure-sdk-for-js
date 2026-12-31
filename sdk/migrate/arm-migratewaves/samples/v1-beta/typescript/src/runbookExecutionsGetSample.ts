// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateWavesManagementClient } from "@azure/arm-migratewaves";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to gets a runbook execution.
 *
 * @summary gets a runbook execution.
 * x-ms-original-file: 2026-08-01-preview/RunbookExecutions_Get_MaximumSet_Gen.json
 */
async function runbookExecutionsGetMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F628DFC8-CF82-400F-A6A9-ED3CEC3ECEAD";
  const client = new MigrateWavesManagementClient(credential, subscriptionId);
  const result = await client.runbookExecutions.get(
    "rgwaves",
    "project1",
    "runbook1",
    "execution1",
  );
  console.log(result);
}

async function main(): Promise<void> {
  await runbookExecutionsGetMaximumSet();
}

main().catch(console.error);
