// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { GuestConfigurationClient } from "@azure/arm-guestconfiguration";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to lists the installed applications of a virtual machine.
 *
 * @summary lists the installed applications of a virtual machine.
 * x-ms-original-file: 2026-03-19-preview/virtualMachineInventoryApplicationsList.json
 */
async function listTheApplicationsOfAVirtualMachine(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new GuestConfigurationClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.virtualMachineInventoryApplications.list(
    "myResourceGroup",
    "myVm",
  )) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main(): Promise<void> {
  await listTheApplicationsOfAVirtualMachine();
}

main().catch(console.error);
