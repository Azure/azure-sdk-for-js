// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { IoTOperationsClient } from "@azure/arm-iotoperations";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to get a EdgeRegistryResource
 *
 * @summary get a EdgeRegistryResource
 * x-ms-original-file: 2026-12-01-preview/EdgeRegistry_Get_MaximumSet_Gen.json
 */
async function edgeRegistryGetMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "5ce7b0e2-8e44-4517-9151-43e3d7b6f985";
  const client = new IoTOperationsClient(credential, subscriptionId);
  const result = await client.edgeRegistry.get("rgiotoperations", "aio-instance", "edge-registry");
  console.log(result);
}

async function main(): Promise<void> {
  await edgeRegistryGetMaximumSet();
}

main().catch(console.error);
