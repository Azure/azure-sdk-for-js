// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migratecollectors";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to create a ImportCollector
 *
 * @summary create a ImportCollector
 * x-ms-original-file: 2024-03-03-preview/ImportCollectorsOperations_Create_MaximumSet_Gen.json
 */
async function importCollectorsOperationsCreate(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "4bd2aa0f-2bd2-4d67-91a8-5a4533d58600";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.importCollectorsOperations.create(
    "ayagrawRG",
    "app18700project",
    "importCollectore7d5",
    {
      properties: {
        discoverySiteId:
          "/subscriptions/4bd2aa0f-2bd2-4d67-91a8-5a4533d58600/resourcegroups/ayagrawRG/providers/microsoft.offazure/importsites/actualSEA37d4importSite",
      },
    },
  );
  console.log(result);
}

async function main(): Promise<void> {
  await importCollectorsOperationsCreate();
}

main().catch(console.error);
