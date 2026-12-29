// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { IoTOperationsClient } from "@azure/arm-iotoperations";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to list EdgeRegistryResource resources by InstanceResource
 *
 * @summary list EdgeRegistryResource resources by InstanceResource
 * x-ms-original-file: 2026-12-01-preview/EdgeRegistry_ListByInstanceResource_MaximumSet_Gen.json
 */
async function edgeRegistryListByInstanceResourceMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "5ce7b0e2-8e44-4517-9151-43e3d7b6f985";
  const client = new IoTOperationsClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.edgeRegistry.listByInstanceResource(
    "rgiotoperations",
    "aio-instance",
  )) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main(): Promise<void> {
  await edgeRegistryListByInstanceResourceMaximumSet();
}

main().catch(console.error);
