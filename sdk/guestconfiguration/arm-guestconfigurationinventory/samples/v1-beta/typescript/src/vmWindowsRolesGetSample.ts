// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { GuestConfigurationInventoryManagementClient } from "@azure/arm-guestconfigurationinventory";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to get a specific windows role inventory item for a virtual machine.
 *
 * @summary get a specific windows role inventory item for a virtual machine.
 * x-ms-original-file: 2026-03-19-preview/getVmWindowsRole.json
 */
async function getAWindowsRoleInventoryItemForAVirtualMachine(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new GuestConfigurationInventoryManagementClient(credential, subscriptionId);
  const result = await client.vmWindowsRoles.get(
    "myResourceGroupName",
    "myVmName",
    "AD-Domain-Services",
  );
  console.log(result);
}

async function main(): Promise<void> {
  await getAWindowsRoleInventoryItemForAVirtualMachine();
}

main().catch(console.error);
