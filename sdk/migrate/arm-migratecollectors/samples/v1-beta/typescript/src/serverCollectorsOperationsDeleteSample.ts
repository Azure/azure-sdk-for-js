// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migratecollectors";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to delete a ServerCollector
 *
 * @summary delete a ServerCollector
 * x-ms-original-file: 2024-03-03-preview/ServerCollectorsOperations_Delete_MaximumSet_Gen.json
 */
async function serverCollectorsOperationsDelete(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "4bd2aa0f-2bd2-4d67-91a8-5a4533d58600";
  const client = new MigrateClient(credential, subscriptionId);
  await client.serverCollectorsOperations.delete(
    "ayagrawRG",
    "app18700project",
    "walter389fcollector",
  );
}

async function main(): Promise<void> {
  await serverCollectorsOperationsDelete();
}

main().catch(console.error);
