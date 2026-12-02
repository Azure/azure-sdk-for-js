// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { GuestConfigurationInventoryManagementClient } from "@azure/arm-guestconfigurationinventory";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to list all windows role inventory items for an Arc machine.
 *
 * @summary list all windows role inventory items for an Arc machine.
 * x-ms-original-file: 2026-03-19-preview/listArcWindowsRoles.json
 */
async function listAllWindowsRoleInventoryItemsForAnArcMachine(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new GuestConfigurationInventoryManagementClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.arcWindowsRoles.list("myResourceGroupName", "myMachineName")) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main(): Promise<void> {
  await listAllWindowsRoleInventoryItemsForAnArcMachine();
}

main().catch(console.error);
