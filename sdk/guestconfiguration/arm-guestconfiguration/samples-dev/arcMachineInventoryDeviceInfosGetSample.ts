// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { GuestConfigurationClient } from "@azure/arm-guestconfiguration";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to gets the device information of an Arc-enabled machine.
 *
 * @summary gets the device information of an Arc-enabled machine.
 * x-ms-original-file: 2026-03-19-preview/arcMachineInventoryDeviceInfosGet.json
 */
async function getTheDeviceInformationOfAnArcEnabledMachine(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new GuestConfigurationClient(credential, subscriptionId);
  const result = await client.arcMachineInventoryDeviceInfos.get(
    "myResourceGroup",
    "myArcMachine",
    "sample1",
  );
  console.log(result);
}

async function main(): Promise<void> {
  await getTheDeviceInformationOfAnArcEnabledMachine();
}

main().catch(console.error);
