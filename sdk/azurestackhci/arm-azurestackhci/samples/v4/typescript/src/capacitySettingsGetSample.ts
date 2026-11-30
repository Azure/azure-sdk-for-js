// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { AzureStackHCIClient } from "@azure/arm-azurestackhci";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to get the Capacity Settings singleton for a cluster.
 *
 * @summary get the Capacity Settings singleton for a cluster.
 * x-ms-original-file: 2027-01-01/GetCapacitySettings.json
 */
async function getCapacitySettings(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "fd3c3665-1729-4b7b-9a38-238e83b0f98b";
  const client = new AzureStackHCIClient(credential, subscriptionId);
  const result = await client.capacitySettings.get("test-rg", "myCluster", "default");
  console.log(result);
}

async function main(): Promise<void> {
  await getCapacitySettings();
}

main().catch(console.error);
