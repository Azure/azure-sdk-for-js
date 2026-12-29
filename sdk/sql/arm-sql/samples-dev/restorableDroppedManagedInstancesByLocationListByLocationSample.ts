// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { SqlManagementClient } from "@azure/arm-sql";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to gets a list of restorable dropped managed instances in a location.
 *
 * @summary gets a list of restorable dropped managed instances in a location.
 * x-ms-original-file: 2026-11-01-preview/RestorableDroppedManagedInstanceListByLocation.json
 */
async function listsRestorableDroppedManagedInstancesInALocation(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-1111-2222-3333-444444444444";
  const client = new SqlManagementClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.restorableDroppedManagedInstancesByLocation.listByLocation(
    "eastus",
  )) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main(): Promise<void> {
  await listsRestorableDroppedManagedInstancesInALocation();
}

main().catch(console.error);
