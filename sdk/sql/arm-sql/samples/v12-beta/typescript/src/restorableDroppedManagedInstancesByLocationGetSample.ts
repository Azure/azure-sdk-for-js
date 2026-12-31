// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { SqlManagementClient } from "@azure/arm-sql";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to gets a restorable dropped managed instance in a location.
 *
 * @summary gets a restorable dropped managed instance in a location.
 * x-ms-original-file: 2026-11-01-preview/RestorableDroppedManagedInstanceGetByLocation.json
 */
async function getsARestorableDroppedManagedInstanceInALocation(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-1111-2222-3333-444444444444";
  const client = new SqlManagementClient(credential, subscriptionId);
  const result = await client.restorableDroppedManagedInstancesByLocation.get(
    "eastus",
    "dropped-mi,134300610000000000",
  );
  console.log(result);
}

async function main(): Promise<void> {
  await getsARestorableDroppedManagedInstanceInALocation();
}

main().catch(console.error);
