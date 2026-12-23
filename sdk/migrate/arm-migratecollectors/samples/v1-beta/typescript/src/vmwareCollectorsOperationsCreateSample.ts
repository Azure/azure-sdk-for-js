// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migratecollectors";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to create a VmwareCollector
 *
 * @summary create a VmwareCollector
 * x-ms-original-file: 2024-03-03-preview/VmwareCollectorsOperations_Create_MaximumSet_Gen.json
 */
async function vmwareCollectorsOperationsCreate(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "4bd2aa0f-2bd2-4d67-91a8-5a4533d58600";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.vmwareCollectorsOperations.create(
    "ayagrawRG",
    "app18700project",
    "Vmware2258collector",
    {
      properties: {
        agentProperties: {
          id: "fe243486-3318-41fa-aaba-c48b5df75308",
          version: "1.0.8.383",
          lastHeartbeatUtc: new Date("2022-03-29T12:10:08.9167289Z"),
          spnDetails: {
            authority: "https://login.windows.net/72f988bf-86f1-41af-91ab-2d7cd011db47",
            applicationId: "82b3e452-c0e8-4662-8347-58282925ae84",
            audience: "82b3e452-c0e8-4662-8347-58282925ae84",
            objectId: "3fc89111-1405-4938-9214-37aa4739401d",
            tenantId: "72f988bf-86f1-41af-91ab-2d7cd011db47",
          },
        },
        discoverySiteId:
          "/subscriptions/4bd2aa0f-2bd2-4d67-91a8-5a4533d58600/resourceGroups/ayagrawRG/providers/Microsoft.OffAzure/VMwareSites/Vmware2744site",
      },
    },
  );
  console.log(result);
}

async function main(): Promise<void> {
  await vmwareCollectorsOperationsCreate();
}

main().catch(console.error);
