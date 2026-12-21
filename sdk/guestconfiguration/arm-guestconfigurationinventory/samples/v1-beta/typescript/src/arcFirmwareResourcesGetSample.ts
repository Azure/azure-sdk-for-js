// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { GuestConfigurationInventoryManagementClient } from "@azure/arm-guestconfigurationinventory";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to get a specific firmware inventory item for an Arc machine.
 *
 * @summary get a specific firmware inventory item for an Arc machine.
 * x-ms-original-file: 2026-03-19-preview/getArcFirmwareResource.json
 */
async function getAFirmwareInventoryItemForAnArcMachine(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new GuestConfigurationInventoryManagementClient(credential, subscriptionId);
  const result = await client.arcFirmwareResources.get(
    "myResourceGroupName",
    "myMachineName",
    "1b9a7a11-7f5c-48c6-90c8-726c10bc5dea",
  );
  console.log(result);
}

async function main(): Promise<void> {
  await getAFirmwareInventoryItemForAnArcMachine();
}

main().catch(console.error);
