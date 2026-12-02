// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { GuestConfigurationInventoryManagementClient } from "@azure/arm-guestconfigurationinventory";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to list all application inventory items for a virtual machine.
 *
 * @summary list all application inventory items for a virtual machine.
 * x-ms-original-file: 2026-03-19-preview/listVmApplications.json
 */
async function listAllApplicationInventoryItemsForAVirtualMachine(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new GuestConfigurationInventoryManagementClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.vmApplications.list("myResourceGroupName", "myVMName")) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main(): Promise<void> {
  await listAllApplicationInventoryItemsForAVirtualMachine();
}

main().catch(console.error);
