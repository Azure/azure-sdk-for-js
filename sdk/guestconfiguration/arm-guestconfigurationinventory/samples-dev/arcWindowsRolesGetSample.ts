// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { GuestConfigurationInventoryManagementClient } from "@azure/arm-guestconfigurationinventory";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to get a specific windows role inventory item for an Arc machine.
 *
 * @summary get a specific windows role inventory item for an Arc machine.
 * x-ms-original-file: 2026-03-19-preview/getArcWindowsRole.json
 */
async function getAWindowsRoleInventoryItemForAnArcMachine(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new GuestConfigurationInventoryManagementClient(credential, subscriptionId);
  const result = await client.arcWindowsRoles.get(
    "myResourceGroupName",
    "myMachineName",
    "AD-Domain-Services",
  );
  console.log(result);
}

async function main(): Promise<void> {
  await getAWindowsRoleInventoryItemForAnArcMachine();
}

main().catch(console.error);
