// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { GuestConfigurationClient } from "@azure/arm-guestconfiguration";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to lists the local groups of an Arc-enabled machine.
 *
 * @summary lists the local groups of an Arc-enabled machine.
 * x-ms-original-file: 2026-03-19-preview/arcMachineInventoryGroupsList.json
 */
async function listTheLocalGroupsOfAnArcEnabledMachine(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new GuestConfigurationClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.arcMachineInventoryGroups.list(
    "myResourceGroup",
    "myArcMachine",
  )) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main(): Promise<void> {
  await listTheLocalGroupsOfAnArcEnabledMachine();
}

main().catch(console.error);
