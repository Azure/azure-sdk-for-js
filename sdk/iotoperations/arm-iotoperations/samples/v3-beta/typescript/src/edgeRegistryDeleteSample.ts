// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { IoTOperationsClient } from "@azure/arm-iotoperations";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to delete a EdgeRegistryResource
 *
 * @summary delete a EdgeRegistryResource
 * x-ms-original-file: 2026-12-01-preview/EdgeRegistry_Delete_MaximumSet_Gen.json
 */
async function edgeRegistryDeleteMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "5ce7b0e2-8e44-4517-9151-43e3d7b6f985";
  const client = new IoTOperationsClient(credential, subscriptionId);
  await client.edgeRegistry.delete("rgiotoperations", "aio-instance", "edge-registry");
}

async function main(): Promise<void> {
  await edgeRegistryDeleteMaximumSet();
}

main().catch(console.error);
