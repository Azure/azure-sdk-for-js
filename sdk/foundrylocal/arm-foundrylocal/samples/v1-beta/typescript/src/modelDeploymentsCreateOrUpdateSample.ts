// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FoundryLocalClient } from "@azure/arm-foundrylocal";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to create a ModelDeployment
 *
 * @summary create a ModelDeployment
 * x-ms-original-file: 2026-12-01-preview/ModelDeployments_CreateOrUpdate.json
 */
async function createOrUpdateAModelDeployment(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new FoundryLocalClient(credential, subscriptionId);
  const result = await client.modelDeployments.createOrUpdate("rg1", "edge", "phi-4-deployment", {
    location: "eastus2",
    extendedLocation: {
      name: "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/rg1/providers/Microsoft.ExtendedLocation/customLocations/my-custom-location",
      type: "CustomLocation",
    },
    properties: {
      model: { kind: "Catalog", assetId: "azureml://registries/azureml/models/phi-4/versions/1" },
      workloadType: "Generative",
      replicas: 1,
      resources: {
        requests: { cpu: "100m", memory: "256Mi" },
        limits: { cpu: "1000m", memory: "1Gi", gpu: 1 },
      },
    },
  });
  console.log(result);
}

/**
 * This sample demonstrates how to create a ModelDeployment
 *
 * @summary create a ModelDeployment
 * x-ms-original-file: 2026-12-01-preview/ModelDeployments_CreateOrUpdate_AzureML.json
 */
async function deployAnInlineCustomAzureMLModel(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new FoundryLocalClient(credential, subscriptionId);
  const result = await client.modelDeployments.createOrUpdate("rg1", "edge", "custom-model", {
    location: "eastus2",
    extendedLocation: {
      name: "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/rg1/providers/Microsoft.ExtendedLocation/customLocations/my-custom-location",
      type: "CustomLocation",
    },
    properties: {
      model: {
        kind: "Custom",
        task: "chat-completion",
        source: { kind: "AzureML", registry: "private-registry", model: "my-model", tag: "latest" },
      },
      compute: "Cpu",
      runtime: "OnnxGenai",
      workloadType: "Generative",
      replicas: 1,
    },
  });
  console.log(result);
}

/**
 * This sample demonstrates how to create a ModelDeployment
 *
 * @summary create a ModelDeployment
 * x-ms-original-file: 2026-12-01-preview/ModelDeployments_CreateOrUpdate_AzureML_AssetId.json
 */
async function deployARegisteredCustomAzureMLModelByAssetID(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new FoundryLocalClient(credential, subscriptionId);
  const result = await client.modelDeployments.createOrUpdate("rg1", "edge", "registered-model", {
    location: "eastus2",
    extendedLocation: {
      name: "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/rg1/providers/Microsoft.ExtendedLocation/customLocations/my-custom-location",
      type: "CustomLocation",
    },
    properties: {
      model: {
        kind: "Custom",
        source: {
          kind: "AzureML",
          assetId: "azureml://registries/private-registry/models/my-model/versions/7",
        },
      },
      replicas: 1,
    },
  });
  console.log(result);
}

/**
 * This sample demonstrates how to create a ModelDeployment
 *
 * @summary create a ModelDeployment
 * x-ms-original-file: 2026-12-01-preview/ModelDeployments_CreateOrUpdate_ChangeCustomModel.json
 */
async function changeTheVersionOfARegisteredCustomModel(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new FoundryLocalClient(credential, subscriptionId);
  const result = await client.modelDeployments.createOrUpdate("rg1", "edge", "registered-model", {
    location: "eastus2",
    extendedLocation: {
      name: "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/rg1/providers/Microsoft.ExtendedLocation/customLocations/my-custom-location",
      type: "CustomLocation",
    },
    properties: {
      model: {
        kind: "Custom",
        source: {
          kind: "AzureML",
          assetId: "azureml://registries/private-registry/models/my-model/versions/8",
        },
      },
      workloadType: "Generative",
      replicas: 1,
    },
  });
  console.log(result);
}

/**
 * This sample demonstrates how to create a ModelDeployment
 *
 * @summary create a ModelDeployment
 * x-ms-original-file: 2026-12-01-preview/ModelDeployments_CreateOrUpdate_ChangeModel.json
 */
async function changeTheCatalogModelOfAModelDeployment(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new FoundryLocalClient(credential, subscriptionId);
  const result = await client.modelDeployments.createOrUpdate("rg1", "edge", "phi-4-deployment", {
    location: "eastus2",
    extendedLocation: {
      name: "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/rg1/providers/Microsoft.ExtendedLocation/customLocations/my-custom-location",
      type: "CustomLocation",
    },
    properties: {
      model: { kind: "Catalog", assetId: "azureml://registries/azureml/models/phi-4/versions/2" },
      workloadType: "Generative",
      replicas: 1,
    },
  });
  console.log(result);
}

/**
 * This sample demonstrates how to create a ModelDeployment
 *
 * @summary create a ModelDeployment
 * x-ms-original-file: 2026-12-01-preview/ModelDeployments_CreateOrUpdate_Maas.json
 */
async function deployAModelsAsAServiceModel(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new FoundryLocalClient(credential, subscriptionId);
  const result = await client.modelDeployments.createOrUpdate("rg1", "edge", "maas-model", {
    location: "eastus2",
    extendedLocation: {
      name: "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/rg1/providers/Microsoft.ExtendedLocation/customLocations/my-custom-location",
      type: "CustomLocation",
    },
    properties: {
      model: {
        kind: "Maas",
        format: "OpenAI",
        modelName: "gpt-4o",
        modelVersion: "2024-08-06",
        backendRef: "configured-backend",
        maasDeploymentName: "gpt-4o-edge",
        sku: { name: "ProvisionedManaged", capacity: 100 },
      },
      workloadType: "Generative",
      replicas: 1,
    },
  });
  console.log(result);
}

/**
 * This sample demonstrates how to create a ModelDeployment
 *
 * @summary create a ModelDeployment
 * x-ms-original-file: 2026-12-01-preview/ModelDeployments_CreateOrUpdate_MaasCapacity.json
 */
async function changeTheCapacityOfAMaaSDeployment(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new FoundryLocalClient(credential, subscriptionId);
  const result = await client.modelDeployments.createOrUpdate("rg1", "edge", "maas-model", {
    location: "eastus2",
    extendedLocation: {
      name: "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/rg1/providers/Microsoft.ExtendedLocation/customLocations/my-custom-location",
      type: "CustomLocation",
    },
    properties: {
      model: {
        kind: "Maas",
        format: "OpenAI",
        modelName: "gpt-4o",
        modelVersion: "2024-08-06",
        backendRef: "configured-backend",
        maasDeploymentName: "gpt-4o-edge",
        sku: { name: "ProvisionedManaged", capacity: 120 },
      },
      workloadType: "Generative",
      replicas: 1,
    },
  });
  console.log(result);
}

async function main(): Promise<void> {
  await createOrUpdateAModelDeployment();
  await deployAnInlineCustomAzureMLModel();
  await deployARegisteredCustomAzureMLModelByAssetID();
  await changeTheVersionOfARegisteredCustomModel();
  await changeTheCatalogModelOfAModelDeployment();
  await deployAModelsAsAServiceModel();
  await changeTheCapacityOfAMaaSDeployment();
}

main().catch(console.error);
