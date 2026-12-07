// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { GuestConfigurationClient } from "@azure/arm-guestconfiguration";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to gets an installed application of an Arc-enabled machine.
 *
 * @summary gets an installed application of an Arc-enabled machine.
 * x-ms-original-file: 2026-03-19-preview/arcMachineInventoryApplicationsGet.json
 */
async function getAApplicationOfAnArcEnabledMachine(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new GuestConfigurationClient(credential, subscriptionId);
  const result = await client.arcMachineInventoryApplications.get(
    "myResourceGroup",
    "myArcMachine",
    "sample1",
  );
  console.log(result);
}

async function main(): Promise<void> {
  await getAApplicationOfAnArcEnabledMachine();
}

main().catch(console.error);
