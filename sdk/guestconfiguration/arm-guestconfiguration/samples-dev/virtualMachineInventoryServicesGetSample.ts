// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { GuestConfigurationClient } from "@azure/arm-guestconfiguration";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to gets a service of a virtual machine.
 *
 * @summary gets a service of a virtual machine.
 * x-ms-original-file: 2026-03-19-preview/virtualMachineInventoryServicesGet.json
 */
async function getAServiceOfAVirtualMachine(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new GuestConfigurationClient(credential, subscriptionId);
  const result = await client.virtualMachineInventoryServices.get(
    "myResourceGroup",
    "myVm",
    "sample1",
  );
  console.log(result);
}

async function main(): Promise<void> {
  await getAServiceOfAVirtualMachine();
}

main().catch(console.error);
