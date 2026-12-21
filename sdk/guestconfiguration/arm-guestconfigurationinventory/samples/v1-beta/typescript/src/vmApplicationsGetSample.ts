// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { GuestConfigurationInventoryManagementClient } from "@azure/arm-guestconfigurationinventory";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to get a specific application inventory item for a virtual machine.
 *
 * @summary get a specific application inventory item for a virtual machine.
 * x-ms-original-file: 2026-03-19-preview/getVmApplication.json
 */
async function getAnApplicationInventoryItemForAVirtualMachine(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new GuestConfigurationInventoryManagementClient(credential, subscriptionId);
  const result = await client.vmApplications.get("myResourceGroupName", "myVmName", "GoogleChrome");
  console.log(result);
}

async function main(): Promise<void> {
  await getAnApplicationInventoryItemForAVirtualMachine();
}

main().catch(console.error);
