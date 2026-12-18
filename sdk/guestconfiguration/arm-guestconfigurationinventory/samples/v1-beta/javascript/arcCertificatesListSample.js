// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const {
  GuestConfigurationInventoryManagementClient,
} = require("@azure/arm-guestconfigurationinventory");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to list all certificate inventory items for an Arc machine.
 *
 * @summary list all certificate inventory items for an Arc machine.
 * x-ms-original-file: 2026-03-19-preview/listArcCertificates.json
 */
async function listAllCertificateInventoryItemsForAnArcMachine() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new GuestConfigurationInventoryManagementClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.arcCertificates.list("myResourceGroupName", "myMachineName")) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main() {
  await listAllCertificateInventoryItemsForAnArcMachine();
}

main().catch(console.error);
