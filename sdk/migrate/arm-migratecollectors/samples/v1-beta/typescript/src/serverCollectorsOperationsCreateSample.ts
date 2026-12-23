// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migratecollectors";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to create a ServerCollector
 *
 * @summary create a ServerCollector
 * x-ms-original-file: 2024-03-03-preview/ServerCollectorsOperations_Create_MaximumSet_Gen.json
 */
async function serverCollectorsOperationsCreate(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "4bd2aa0f-2bd2-4d67-91a8-5a4533d58600";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.serverCollectorsOperations.create(
    "ayagrawRG",
    "app18700project",
    "walter389fcollector",
    {
      properties: {
        agentProperties: {
          id: "498e4965-bbb1-47c2-8613-345baff9c509",
          spnDetails: {
            authority: "https://login.windows.net/72f988bf-86f1-41af-91ab-2d7cd011db47",
            applicationId: "65153d2f-9afb-44e8-b3ca-1369150b7354",
            audience: "65153d2f-9afb-44e8-b3ca-1369150b7354",
            objectId: "ddde6f96-87c8-420b-9d4d-f16a5090519e",
            tenantId: "72f988bf-86f1-41af-91ab-2d7cd011db47",
          },
        },
        discoverySiteId:
          "/subscriptions/4bd2aa0f-2bd2-4d67-91a8-5a4533d58600/resourceGroups/ayagrawRG/providers/Microsoft.OffAzure/ServerSites/walter7155site",
      },
    },
  );
  console.log(result);
}

async function main(): Promise<void> {
  await serverCollectorsOperationsCreate();
}

main().catch(console.error);
