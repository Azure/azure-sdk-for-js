// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migratecollectors";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to create a WebAppCollector
 *
 * @summary create a WebAppCollector
 * x-ms-original-file: 2024-03-03-preview/WebAppCollectorOperations_Create_MaximumSet_Gen.json
 */
async function webAppCollectorOperationsCreate(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "6D59B561-47B6-4AB8-84B5-39CF2B808C26";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.webAppCollectorOperations.create(
    "rgopenapi",
    "sumukk-ccy-bcs4557project",
    "collector1",
    {
      properties: {
        agentProperties: {
          id: "fed93df5-b787-4e3f-a764-e3d2b9101a59-agent",
          lastHeartbeatUtc: new Date("2023-11-03T05:43:02.078Z"),
          spnDetails: {
            authority: "https://login.microsoftonline.com/72f988bf-86f1-41af-91ab-2d7cd011db47",
            applicationId: "2f70d5e8-7adc-4c64-910a-7031079efc6e",
            audience: "2f70d5e8-7adc-4c64-910a-7031079efc6e",
            objectId: "2f70d5e8-7adc-4c64-910a-7031079efc6e",
            tenantId: "2f70d5e8-7adc-4c64-910a-7031079efc6e",
          },
        },
        discoverySiteId:
          "/subscriptions/4bd2aa0f-2bd2-4d67-91a8-5a4533d58600/resourceGroups/sumukk-ccy-bcs/providers/Microsoft.OffAzure/MasterSites/sumukk-ccy-bcs9880mastersite/WebAppSites/sumukk-ccy-bcs9880webappsites",
      },
    },
  );
  console.log(result);
}

async function main(): Promise<void> {
  await webAppCollectorOperationsCreate();
}

main().catch(console.error);
