// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { IoTOperationsClient } = require("@azure/arm-iotoperations");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to create a EdgeRegistryResource
 *
 * @summary create a EdgeRegistryResource
 * x-ms-original-file: 2026-12-01-preview/EdgeRegistry_CreateOrUpdate_MaximumSet_Gen.json
 */
async function edgeRegistryCreateOrUpdateMaximumSet() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "5ce7b0e2-8e44-4517-9151-43e3d7b6f985";
  const client = new IoTOperationsClient(credential, subscriptionId);
  const result = await client.edgeRegistry.createOrUpdate(
    "rgiotoperations",
    "aio-instance",
    "edge-registry",
    {
      properties: {},
      extendedLocation: {
        name: "/subscriptions/5ce7b0e2-8e44-4517-9151-43e3d7b6f985/resourceGroups/rgiotoperations/providers/Microsoft.ExtendedLocation/customLocations/aio-location",
        type: "CustomLocation",
      },
    },
  );
  console.log(result);
}

/**
 * This sample demonstrates how to create a EdgeRegistryResource
 *
 * @summary create a EdgeRegistryResource
 * x-ms-original-file: 2026-12-01-preview/EdgeRegistry_CreateOrUpdate_MinimumSet_Gen.json
 */
async function edgeRegistryCreateOrUpdateMinimumSet() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "5ce7b0e2-8e44-4517-9151-43e3d7b6f985";
  const client = new IoTOperationsClient(credential, subscriptionId);
  const result = await client.edgeRegistry.createOrUpdate(
    "rgiotoperations",
    "aio-instance",
    "edge-registry",
    { properties: {} },
  );
  console.log(result);
}

async function main() {
  await edgeRegistryCreateOrUpdateMaximumSet();
  await edgeRegistryCreateOrUpdateMinimumSet();
}

main().catch(console.error);
