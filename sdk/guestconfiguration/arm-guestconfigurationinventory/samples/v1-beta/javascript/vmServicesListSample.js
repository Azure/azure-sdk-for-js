// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const {
  GuestConfigurationInventoryManagementClient,
} = require("@azure/arm-guestconfigurationinventory");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to list all service inventory items for a virtual machine.
 *
 * @summary list all service inventory items for a virtual machine.
 * x-ms-original-file: 2026-03-19-preview/listVmServices.json
 */
async function listAllServiceInventoryItemsForAVirtualMachine() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new GuestConfigurationInventoryManagementClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.vmServices.list("myResourceGroupName", "myVMName")) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main() {
  await listAllServiceInventoryItemsForAVirtualMachine();
}

main().catch(console.error);
