// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migratecollectors";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to create a HypervCollector
 *
 * @summary create a HypervCollector
 * x-ms-original-file: 2024-03-03-preview/HypervCollectorsOperations_Create_MaximumSet_Gen.json
 */
async function hypervCollectorsOperationsCreate(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "4bd2aa0f-2bd2-4d67-91a8-5a4533d58600";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.hypervCollectorsOperations.create(
    "ayagrawRG",
    "app18700project",
    "test-697cecollector",
    {
      properties: {
        agentProperties: {
          id: "12f1d90f-b3fa-4926-8893-e56803a09af0",
          version: "2.0.1993.19",
          lastHeartbeatUtc: new Date("2022-07-07T14:25:35.708325Z"),
          spnDetails: {
            authority: "https://login.windows.net/72f988bf-86f1-41af-91ab-2d7cd011db47",
            applicationId: "e3bd6eaa-980b-40ae-a30e-2a5069ba097c",
            audience: "e3bd6eaa-980b-40ae-a30e-2a5069ba097c",
            objectId: "01b9f9e2-2d82-414c-adaa-09ce259b6b44",
            tenantId: "72f988bf-86f1-41af-91ab-2d7cd011db47",
          },
        },
        discoverySiteId:
          "/subscriptions/4bd2aa0f-2bd2-4d67-91a8-5a4533d58600/resourceGroups/ayagrawRG/providers/Microsoft.OffAzure/HyperVSites/test-60527site",
      },
    },
  );
  console.log(result);
}

async function main(): Promise<void> {
  await hypervCollectorsOperationsCreate();
}

main().catch(console.error);
