// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { GuestConfigurationClient } from "@azure/arm-guestconfiguration";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to gets a service of an Arc-enabled machine.
 *
 * @summary gets a service of an Arc-enabled machine.
 * x-ms-original-file: 2026-03-19-preview/arcMachineInventoryServicesGet.json
 */
async function getAServiceOfAnArcEnabledMachine(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new GuestConfigurationClient(credential, subscriptionId);
  const result = await client.arcMachineInventoryServices.get(
    "myResourceGroup",
    "myArcMachine",
    "sample1",
  );
  console.log(result);
}

async function main(): Promise<void> {
  await getAServiceOfAnArcEnabledMachine();
}

main().catch(console.error);
