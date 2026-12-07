// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { GuestConfigurationClient } from "@azure/arm-guestconfiguration";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to gets a firmware resource of an Arc-enabled machine.
 *
 * @summary gets a firmware resource of an Arc-enabled machine.
 * x-ms-original-file: 2026-03-19-preview/arcMachineInventoryFirmwareResourcesGet.json
 */
async function getAFirmwareResourceOfAnArcEnabledMachine(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new GuestConfigurationClient(credential, subscriptionId);
  const result = await client.arcMachineInventoryFirmwareResources.get(
    "myResourceGroup",
    "myArcMachine",
    "sample1",
  );
  console.log(result);
}

async function main(): Promise<void> {
  await getAFirmwareResourceOfAnArcEnabledMachine();
}

main().catch(console.error);
