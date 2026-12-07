// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { GuestConfigurationClient } from "@azure/arm-guestconfiguration";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to gets a Windows role of an Arc-enabled machine.
 *
 * @summary gets a Windows role of an Arc-enabled machine.
 * x-ms-original-file: 2026-03-19-preview/arcMachineInventoryWindowsRolesGet.json
 */
async function getAWindowsRoleOfAnArcEnabledMachine(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new GuestConfigurationClient(credential, subscriptionId);
  const result = await client.arcMachineInventoryWindowsRoles.get(
    "myResourceGroup",
    "myArcMachine",
    "sample1",
  );
  console.log(result);
}

async function main(): Promise<void> {
  await getAWindowsRoleOfAnArcEnabledMachine();
}

main().catch(console.error);
