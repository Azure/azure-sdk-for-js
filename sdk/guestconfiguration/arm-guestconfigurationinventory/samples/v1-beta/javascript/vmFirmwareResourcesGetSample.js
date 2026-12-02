// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const {
  GuestConfigurationInventoryManagementClient,
} = require("@azure/arm-guestconfigurationinventory");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to get a specific firmware inventory item for a virtual machine.
 *
 * @summary get a specific firmware inventory item for a virtual machine.
 * x-ms-original-file: 2026-03-19-preview/getVmFirmwareResource.json
 */
async function getAFirmwareInventoryItemForAVirtualMachine() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new GuestConfigurationInventoryManagementClient(credential, subscriptionId);
  const result = await client.vmFirmwareResources.get(
    "myResourceGroupName",
    "myVmName",
    "1b9a7a11-7f5c-48c6-90c8-726c10bc5dea",
  );
  console.log(result);
}

async function main() {
  await getAFirmwareInventoryItemForAVirtualMachine();
}

main().catch(console.error);
