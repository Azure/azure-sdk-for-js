// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { AzureStackHCIClient } from "@azure/arm-azurestackhci";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to list the Capacity Settings singletons under a cluster. The collection contains the
 * single `default` resource.
 *
 * @summary list the Capacity Settings singletons under a cluster. The collection contains the
 * single `default` resource.
 * x-ms-original-file: 2027-01-01/ListCapacitySettingsByCluster.json
 */
async function listCapacitySettingsByCluster(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "fd3c3665-1729-4b7b-9a38-238e83b0f98b";
  const client = new AzureStackHCIClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.capacitySettings.listByClusters("test-rg", "myCluster")) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main(): Promise<void> {
  await listCapacitySettingsByCluster();
}

main().catch(console.error);
