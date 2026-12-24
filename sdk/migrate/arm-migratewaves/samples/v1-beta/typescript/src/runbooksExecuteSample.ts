// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateWavesManagementClient } from "@azure/arm-migratewaves";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to starts an execution of the runbook.
 *
 * @summary starts an execution of the runbook.
 * x-ms-original-file: 2026-08-01-preview/Runbooks_Execute_MaximumSet_Gen.json
 */
async function runbooksExecuteMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F628DFC8-CF82-400F-A6A9-ED3CEC3ECEAD";
  const client = new MigrateWavesManagementClient(credential, subscriptionId);
  const result = await client.runbooks.execute("rgwaves", "project1", "runbook1");
  console.log(result);
}

async function main(): Promise<void> {
  await runbooksExecuteMaximumSet();
}

main().catch(console.error);
