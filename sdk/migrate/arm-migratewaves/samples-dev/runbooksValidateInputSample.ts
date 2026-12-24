// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateWavesManagementClient } from "@azure/arm-migratewaves";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to validates the runbook input and returns the validated runbook.
 *
 * @summary validates the runbook input and returns the validated runbook.
 * x-ms-original-file: 2026-08-01-preview/Runbooks_ValidateInput_MaximumSet_Gen.json
 */
async function runbooksValidateInputMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F628DFC8-CF82-400F-A6A9-ED3CEC3ECEAD";
  const client = new MigrateWavesManagementClient(credential, subscriptionId);
  const result = await client.runbooks.validateInput("rgwaves", "project1", "runbook1");
  console.log(result);
}

async function main(): Promise<void> {
  await runbooksValidateInputMaximumSet();
}

main().catch(console.error);
