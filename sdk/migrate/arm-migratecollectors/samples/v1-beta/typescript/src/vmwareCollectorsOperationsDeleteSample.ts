// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migratecollectors";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to delete a VmwareCollector
 *
 * @summary delete a VmwareCollector
 * x-ms-original-file: 2024-03-03-preview/VmwareCollectorsOperations_Delete_MaximumSet_Gen.json
 */
async function vmwareCollectorsOperationsDelete(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "4bd2aa0f-2bd2-4d67-91a8-5a4533d58600";
  const client = new MigrateClient(credential, subscriptionId);
  await client.vmwareCollectorsOperations.delete(
    "ayagrawRG",
    "app18700project",
    "Vmware2258collector",
  );
}

async function main(): Promise<void> {
  await vmwareCollectorsOperationsDelete();
}

main().catch(console.error);
