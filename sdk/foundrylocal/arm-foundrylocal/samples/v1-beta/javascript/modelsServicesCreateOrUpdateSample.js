// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { FoundryLocalClient } = require("@azure/arm-foundrylocal");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to create a ModelsService
 *
 * @summary create a ModelsService
 * x-ms-original-file: 2026-12-01-preview/ModelsServices_CreateOrUpdate.json
 */
async function createOrUpdateAModelsService() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new FoundryLocalClient(credential, subscriptionId);
  const result = await client.modelsServices.createOrUpdate("rg1", "edge", {
    location: "eastus2",
    extendedLocation: {
      name: "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/rg1/providers/Microsoft.ExtendedLocation/customLocations/my-custom-location",
      type: "CustomLocation",
    },
    tags: { environment: "test" },
    properties: { displayName: "Edge models" },
  });
  console.log(result);
}

/**
 * This sample demonstrates how to create a ModelsService
 *
 * @summary create a ModelsService
 * x-ms-original-file: 2026-12-01-preview/ModelsServices_CreateOrUpdate_Minimal.json
 */
async function createAModelsServiceWithOnlyTheRequiredProperties() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new FoundryLocalClient(credential, subscriptionId);
  const result = await client.modelsServices.createOrUpdate("rg1", "edge", {
    location: "eastus2",
    extendedLocation: {
      name: "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/rg1/providers/Microsoft.ExtendedLocation/customLocations/my-custom-location",
      type: "CustomLocation",
    },
  });
  console.log(result);
}

async function main() {
  await createOrUpdateAModelsService();
  await createAModelsServiceWithOnlyTheRequiredProperties();
}

main().catch(console.error);
