// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migratecollectors";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to create a SqlCollector
 *
 * @summary create a SqlCollector
 * x-ms-original-file: 2024-03-03-preview/SqlCollectorOperations_Create_MaximumSet_Gen.json
 */
async function sqlCollectorOperationsCreate(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "4bd2aa0f-2bd2-4d67-91a8-5a4533d58600";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.sqlCollectorOperations.create(
    "rgmigrate",
    "fci-test6904project",
    "fci-test0c1esqlsitecollector",
    {
      properties: {
        agentProperties: {
          id: "630da710-4d44-41f7-a189-72fe3db5502b-agent",
          spnDetails: {
            authority: "https://login.windows.net/72f988bf-86f1-41af-91ab-2d7cd011db47",
            applicationId: "db9c4c3d-477c-4d5a-817b-318276713565",
            audience: "db9c4c3d-477c-4d5a-817b-318276713565",
            objectId: "e50236ad-ad07-47d4-af71-ed7b52d200d5",
            tenantId: "72f988bf-86f1-41af-91ab-2d7cd011db47",
          },
        },
        discoverySiteId:
          "/subscriptions/4bd2aa0f-2bd2-4d67-91a8-5a4533d58600/resourceGroups/bansalankit-rg/providers/Microsoft.OffAzure/MasterSites/fci-ankit-test6065mastersite/SqlSites/fci-ankit-test6065sqlsites",
      },
    },
  );
  console.log(result);
}

async function main(): Promise<void> {
  await sqlCollectorOperationsCreate();
}

main().catch(console.error);
