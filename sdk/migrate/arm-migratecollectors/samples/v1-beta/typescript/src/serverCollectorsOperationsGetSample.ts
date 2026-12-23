// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migratecollectors";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to get a ServerCollector
 *
 * @summary get a ServerCollector
 * x-ms-original-file: 2024-03-03-preview/ServerCollectorsOperations_Get_MaximumSet_Gen.json
 */
async function serverCollectorsOperationsGet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "4bd2aa0f-2bd2-4d67-91a8-5a4533d58600";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.serverCollectorsOperations.get(
    "ayagrawRG",
    "app18700project",
    "walter389fcollector",
  );
  console.log(result);
}

async function main(): Promise<void> {
  await serverCollectorsOperationsGet();
}

main().catch(console.error);
