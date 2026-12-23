// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migratecollectors";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to get a VmwareCollector
 *
 * @summary get a VmwareCollector
 * x-ms-original-file: 2024-03-03-preview/VmwareCollectorsOperations_Get_MaximumSet_Gen.json
 */
async function vmwareCollectorsOperationsGet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "4bd2aa0f-2bd2-4d67-91a8-5a4533d58600";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.vmwareCollectorsOperations.get(
    "ayagrawRG",
    "app18700project",
    "Vmware2258collector",
  );
  console.log(result);
}

async function main(): Promise<void> {
  await vmwareCollectorsOperationsGet();
}

main().catch(console.error);
