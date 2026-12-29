// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { AzureStackHCIClient } from "@azure/arm-azurestackhci";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to delete the Capacity Settings singleton for a cluster.
 *
 * @summary delete the Capacity Settings singleton for a cluster.
 * x-ms-original-file: 2027-01-01/DeleteCapacitySettings.json
 */
async function deleteCapacitySettings(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "fd3c3665-1729-4b7b-9a38-238e83b0f98b";
  const client = new AzureStackHCIClient(credential, subscriptionId);
  await client.capacitySettings.delete("test-rg", "myCluster", "default");
}

async function main(): Promise<void> {
  await deleteCapacitySettings();
}

main().catch(console.error);
