// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const {
  GuestConfigurationInventoryManagementClient,
} = require("@azure/arm-guestconfigurationinventory");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to list all firmware inventory items for a virtual machine.
 *
 * @summary list all firmware inventory items for a virtual machine.
 * x-ms-original-file: 2026-03-19-preview/listVmFirmwareResources.json
 */
async function listAllFirmwareInventoryItemsForAVirtualMachine() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new GuestConfigurationInventoryManagementClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.vmFirmwareResources.list("myResourceGroupName", "myVMName")) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main() {
  await listAllFirmwareInventoryItemsForAVirtualMachine();
}

main().catch(console.error);
