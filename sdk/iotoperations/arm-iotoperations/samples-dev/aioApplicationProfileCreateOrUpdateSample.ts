// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { IoTOperationsClient } from "@azure/arm-iotoperations";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to create a AioApplicationProfileResource
 *
 * @summary create a AioApplicationProfileResource
 * x-ms-original-file: 2026-12-01-preview/V1_AioApplicationProfile_CreateOrUpdate_MaximumSet_Gen.json
 */
async function aioApplicationProfileCreateOrUpdate(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F8C729F9-DF9C-4743-848F-96EE433D8E53";
  const client = new IoTOperationsClient(credential, subscriptionId);
  const result = await client.aioApplicationProfile.createOrUpdate(
    "rgiotoperations",
    "aio-instance",
    "application-profile-1",
    {
      properties: {
        aioMetadata: { aioMinVersion: "1.2.0", aioMaxVersion: "1.4.0" },
        applicationSource: "UserDefined",
        applicationType: "AioApplication",
        applicationMetadataRef: "akri-connectors/rest-metadata:0.5.0",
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
 * This sample demonstrates how to create a AioApplicationProfileResource
 *
 * @summary create a AioApplicationProfileResource
 * x-ms-original-file: 2026-12-01-preview/V1_AioApplicationProfile_CreateOrUpdate_MinimumSet_Gen.json
 */
async function aioApplicationProfileCreateOrUpdateMinimumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F8C729F9-DF9C-4743-848F-96EE433D8E53";
  const client = new IoTOperationsClient(credential, subscriptionId);
  const result = await client.aioApplicationProfile.createOrUpdate(
    "rgiotoperations",
    "aio-instance",
    "application-profile-1",
    {
      properties: {
        applicationSource: "UserDefined",
        applicationType: "AioApplication",
        applicationMetadataRef: "applications/temperature-monitor:1.0.0",
        imageDetails: { imageName: "applications/temperature-monitor" },
      },
    },
  );
  console.log(result);
}

async function main(): Promise<void> {
  await aioApplicationProfileCreateOrUpdate();
  await aioApplicationProfileCreateOrUpdateMinimumSet();
}

main().catch(console.error);
