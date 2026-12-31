// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateWavesManagementClient } from "@azure/arm-migratewaves";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to deletes a runbook.
 *
 * @summary deletes a runbook.
 * x-ms-original-file: 2026-08-01-preview/Runbooks_Delete_MaximumSet_Gen.json
 */
async function runbooksDeleteMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F628DFC8-CF82-400F-A6A9-ED3CEC3ECEAD";
  const client = new MigrateWavesManagementClient(credential, subscriptionId);
  await client.runbooks.delete("rgwaves", "project1", "runbook1");
}

async function main(): Promise<void> {
  await runbooksDeleteMaximumSet();
}

main().catch(console.error);
