// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const {
  GuestConfigurationInventoryManagementClient,
} = require("@azure/arm-guestconfigurationinventory");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to get a specific group inventory item for an Arc machine.
 *
 * @summary get a specific group inventory item for an Arc machine.
 * x-ms-original-file: 2026-03-19-preview/getArcGroup.json
 */
async function getAGroupInventoryItemForAnArcMachine() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new GuestConfigurationInventoryManagementClient(credential, subscriptionId);
  const result = await client.arcGroups.get(
    "myResourceGroupName",
    "myMachineName",
    "Administrators",
  );
  console.log(result);
}

async function main() {
  await getAGroupInventoryItemForAnArcMachine();
}

main().catch(console.error);
