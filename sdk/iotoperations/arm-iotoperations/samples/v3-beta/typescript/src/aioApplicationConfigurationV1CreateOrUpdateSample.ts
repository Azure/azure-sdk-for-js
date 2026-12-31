// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { IoTOperationsClient } from "@azure/arm-iotoperations";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to create a AioApplicationConfigurationV1Resource
 *
 * @summary create a AioApplicationConfigurationV1Resource
 * x-ms-original-file: 2026-12-01-preview/V1_AioApplicationConfiguration_CreateOrUpdate_MaximumSet_Gen.json
 */
async function aioApplicationConfigurationV1CreateOrUpdate(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F8C729F9-DF9C-4743-848F-96EE433D8E53";
  const client = new IoTOperationsClient(credential, subscriptionId);
  const result = await client.aioApplicationConfigurationV1.createOrUpdate(
    "rgiotoperations",
    "aio-instance",
    "application-profile-1",
    "edge-application-configuration-1",
    {
      properties: {
        aioIntegration: { mqttBroker: { accessMode: "All" }, stateStore: { accessMode: "All" } },
        diagnostics: { logs: { level: "info" } },
        services: [{ name: "http", ports: [{ name: "http", port: 8080, protocol: "Http" }] }],
        runtimeConfiguration: {
          runtimeConfigurationType: "ImageConfiguration",
          imageConfigurationSettings: { imagePullPolicy: "IfNotPresent", replicas: 1 },
        },
      },
    },
  );
  console.log(result);
}

/**
 * This sample demonstrates how to create a AioApplicationConfigurationV1Resource
 *
 * @summary create a AioApplicationConfigurationV1Resource
 * x-ms-original-file: 2026-12-01-preview/V1_AioApplicationConfiguration_CreateOrUpdate_MinimumSet_Gen.json
 */
async function aioApplicationConfigurationV1CreateOrUpdateMinimumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F8C729F9-DF9C-4743-848F-96EE433D8E53";
  const client = new IoTOperationsClient(credential, subscriptionId);
  const result = await client.aioApplicationConfigurationV1.createOrUpdate(
    "rgiotoperations",
    "aio-instance",
    "application-profile-1",
    "edge-application-configuration-1",
    {
      properties: {
        runtimeConfiguration: {
          runtimeConfigurationType: "ImageConfiguration",
          imageConfigurationSettings: {},
        },
      },
    },
  );
  console.log(result);
}

async function main(): Promise<void> {
  await aioApplicationConfigurationV1CreateOrUpdate();
  await aioApplicationConfigurationV1CreateOrUpdateMinimumSet();
}

main().catch(console.error);
