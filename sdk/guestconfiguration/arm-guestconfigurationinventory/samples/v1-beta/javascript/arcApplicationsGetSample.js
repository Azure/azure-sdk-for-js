// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const {
  GuestConfigurationInventoryManagementClient,
} = require("@azure/arm-guestconfigurationinventory");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to get a specific application inventory item for an Arc machine.
 *
 * @summary get a specific application inventory item for an Arc machine.
 * x-ms-original-file: 2026-03-19-preview/getArcApplication.json
 */
async function getAnApplicationInventoryItemForAnArcMachine() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new GuestConfigurationInventoryManagementClient(credential, subscriptionId);
  const result = await client.arcApplications.get(
    "myResourceGroupName",
    "myMachineName",
    "GoogleChrome",
  );
  console.log(result);
}

async function main() {
  await getAnApplicationInventoryItemForAnArcMachine();
}

main().catch(console.error);
