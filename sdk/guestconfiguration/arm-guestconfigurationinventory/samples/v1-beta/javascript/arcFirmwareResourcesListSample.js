// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const {
  GuestConfigurationInventoryManagementClient,
} = require("@azure/arm-guestconfigurationinventory");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to list all firmware inventory items for an Arc machine.
 *
 * @summary list all firmware inventory items for an Arc machine.
 * x-ms-original-file: 2026-03-19-preview/listArcFirmwareResources.json
 */
async function listAllFirmwareInventoryItemsForAnArcMachine() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new GuestConfigurationInventoryManagementClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.arcFirmwareResources.list(
    "myResourceGroupName",
    "myMachineName",
  )) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main() {
  await listAllFirmwareInventoryItemsForAnArcMachine();
}

main().catch(console.error);
