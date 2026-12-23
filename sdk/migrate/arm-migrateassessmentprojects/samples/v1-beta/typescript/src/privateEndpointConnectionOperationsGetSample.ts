// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migrateassessmentprojects";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to get a PrivateEndpointConnection
 *
 * @summary get a PrivateEndpointConnection
 * x-ms-original-file: 2024-03-03-preview/PrivateEndpointConnectionOperations_Get_MaximumSet_Gen.json
 */
async function privateEndpointConnectionOperationsGet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "4bd2aa0f-2bd2-4d67-91a8-5a4533d58600";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.privateEndpointConnectionOperations.get(
    "sakanwar",
    "sakanwar1204project",
    "sakanwar1204project1634pe.bf42f8a1-09f5-4ee4-aea6-a019cc60f9d7",
  );
  console.log(result);
}

async function main(): Promise<void> {
  await privateEndpointConnectionOperationsGet();
}

main().catch(console.error);
