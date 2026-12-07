// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { GuestConfigurationClient } from "@azure/arm-guestconfiguration";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to gets a local group of a virtual machine.
 *
 * @summary gets a local group of a virtual machine.
 * x-ms-original-file: 2026-03-19-preview/virtualMachineInventoryGroupsGet.json
 */
async function getALocalGroupOfAVirtualMachine(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new GuestConfigurationClient(credential, subscriptionId);
  const result = await client.virtualMachineInventoryGroups.get(
    "myResourceGroup",
    "myVm",
    "sample1",
  );
  console.log(result);
}

async function main(): Promise<void> {
  await getALocalGroupOfAVirtualMachine();
}

main().catch(console.error);
