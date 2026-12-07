// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { GuestConfigurationClient } from "@azure/arm-guestconfiguration";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to lists the certificates of a virtual machine.
 *
 * @summary lists the certificates of a virtual machine.
 * x-ms-original-file: 2026-03-19-preview/virtualMachineInventoryCertificatesList.json
 */
async function listTheCertificatesOfAVirtualMachine(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new GuestConfigurationClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.virtualMachineInventoryCertificates.list(
    "myResourceGroup",
    "myVm",
  )) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main(): Promise<void> {
  await listTheCertificatesOfAVirtualMachine();
}

main().catch(console.error);
