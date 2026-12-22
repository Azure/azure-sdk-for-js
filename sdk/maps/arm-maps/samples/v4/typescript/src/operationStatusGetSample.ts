// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { AzureMapsManagementClient } from "@azure/arm-maps";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to get the status of a long running azure asynchronous operation.
 *
 * @summary get the status of a long running azure asynchronous operation.
 * x-ms-original-file: 2026-12-01/GetOperationStatus.json
 */
async function operationStatusGet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new AzureMapsManagementClient(credential, subscriptionId);
  const result = await client.operationStatus.get("eastus", "01234567-89ab-4def-0123-456789abcdef");
  console.log(result);
}

async function main(): Promise<void> {
  await operationStatusGet();
}

main().catch(console.error);
