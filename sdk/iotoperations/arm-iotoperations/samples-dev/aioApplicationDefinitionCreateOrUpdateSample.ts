// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { IoTOperationsClient } from "@azure/arm-iotoperations";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to create a AioApplicationDefinitionResource
 *
 * @summary create a AioApplicationDefinitionResource
 * x-ms-original-file: 2026-12-01-preview/AioApplicationDefinition_CreateOrUpdate_MaximumSet_Gen.json
 */
async function aioApplicationDefinitionCreateOrUpdate(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F8C729F9-DF9C-4743-848F-96EE433D8E53";
  const client = new IoTOperationsClient(credential, subscriptionId);
  const result = await client.aioApplicationDefinition.createOrUpdate(
    "rgiotoperations",
    "aio-instance",
    "application-definition-1",
    {
      properties: {
        aioMetadata: { aioMinVersion: "1.2.0", aioMaxVersion: "1.4.0" },
        applicationMetadataRef: "akri-connectors/rest-metadata:0.5.0",
        applicationSource: "Marketplace",
        applicationType: "Connector",
        imageDetails: {
          imageName: "akri-connectors/rest",
          registrySettings: {
            registrySettingsType: "ContainerRegistry",
            containerRegistrySettings: {
              registry: "akribuilds.azurecr.io",
              imagePullSecrets: [{ secretRef: "akribuilds-pull-secret" }],
            },
          },
          tagDigestSettings: { tagDigestType: "Tag", tag: "0.5.0-20250825.4" },
        },
        resources: { requests: { cpu: "250m", memory: "512Mi" } },
      },
      extendedLocation: {
        name: "/subscriptions/F8C729F9-DF9C-4743-848F-96EE433D8E53/resourceGroups/rgiotoperations/providers/Microsoft.ExtendedLocation/customLocations/aio-cluster",
        type: "CustomLocation",
      },
    },
  );
  console.log(result);
}

/**
 * This sample demonstrates how to create a AioApplicationDefinitionResource
 *
 * @summary create a AioApplicationDefinitionResource
 * x-ms-original-file: 2026-12-01-preview/AioApplicationDefinition_CreateOrUpdate_MinimumSet_Gen.json
 */
async function aioApplicationDefinitionCreateOrUpdateMinimumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F8C729F9-DF9C-4743-848F-96EE433D8E53";
  const client = new IoTOperationsClient(credential, subscriptionId);
  const result = await client.aioApplicationDefinition.createOrUpdate(
    "rgiotoperations",
    "aio-instance",
    "application-definition-1",
    {
      properties: {
        applicationMetadataRef: "applications/temperature-monitor:1.0.0",
        applicationSource: "UserDefined",
        applicationType: "AioApplication",
        imageDetails: { imageName: "applications/temperature-monitor" },
      },
    },
  );
  console.log(result);
}

async function main(): Promise<void> {
  await aioApplicationDefinitionCreateOrUpdate();
  await aioApplicationDefinitionCreateOrUpdateMinimumSet();
}

main().catch(console.error);
