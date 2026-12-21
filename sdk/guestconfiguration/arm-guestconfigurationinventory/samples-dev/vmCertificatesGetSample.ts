// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { GuestConfigurationInventoryManagementClient } from "@azure/arm-guestconfigurationinventory";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to get a specific certificate inventory item for a virtual machine.
 *
 * @summary get a specific certificate inventory item for a virtual machine.
 * x-ms-original-file: 2026-03-19-preview/getVmCertificate.json
 */
async function getACertificateInventoryItemForAVirtualMachine(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new GuestConfigurationInventoryManagementClient(credential, subscriptionId);
  const result = await client.vmCertificates.get(
    "myResourceGroupName",
    "myVmName",
    "A1B2C3D4E5F6A7B8C9D0E1F2A3B4C5D6E7F8A9B0",
  );
  console.log(result);
}

async function main(): Promise<void> {
  await getACertificateInventoryItemForAVirtualMachine();
}

main().catch(console.error);
