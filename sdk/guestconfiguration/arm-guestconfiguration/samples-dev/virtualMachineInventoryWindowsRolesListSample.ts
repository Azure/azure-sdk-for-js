// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { GuestConfigurationClient } from "@azure/arm-guestconfiguration";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to lists the Windows roles of a virtual machine.
 *
 * @summary lists the Windows roles of a virtual machine.
 * x-ms-original-file: 2026-03-19-preview/virtualMachineInventoryWindowsRolesList.json
 */
async function listTheWindowsRolesOfAVirtualMachine(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new GuestConfigurationClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.virtualMachineInventoryWindowsRoles.list(
    "myResourceGroup",
    "myVm",
  )) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main(): Promise<void> {
  await listTheWindowsRolesOfAVirtualMachine();
}

main().catch(console.error);
