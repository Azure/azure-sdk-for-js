// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { IoTOperationsClient } from "@azure/arm-iotoperations";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to create a AioApplicationConfigurationResource
 *
 * @summary create a AioApplicationConfigurationResource
 * x-ms-original-file: 2026-12-01-preview/AioApplicationConfiguration_CreateOrUpdate_MaximumSet_Gen.json
 */
async function aioApplicationConfigurationCreateOrUpdate(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F8C729F9-DF9C-4743-848F-96EE433D8E53";
  const client = new IoTOperationsClient(credential, subscriptionId);
  const result = await client.aioApplicationConfiguration.createOrUpdate(
    "rgiotoperations",
    "aio-instance",
    "application-definition-1",
    "edge-application-configuration-1",
    {
      properties: {
        aioIntegration: { mqttBroker: { accessMode: "All" }, stateStore: { accessMode: "All" } },
        diagnostics: { logs: { level: "info" } },
        services: [{ name: "http", ports: [{ name: "http", port: 8080, protocol: "Http" }] }],
        runtimeConfiguration: {
          runtimeConfigurationType: "ImageConfiguration",
          imageConfigurationSettings: {
            imagePullPolicy: "IfNotPresent",
            replicas: 1,
            resources: { limits: { cpu: "1", memory: "1Gi" } },
          },
        },
      },
    },
  );
  console.log(result);
}

/**
 * This sample demonstrates how to create a AioApplicationConfigurationResource
 *
 * @summary create a AioApplicationConfigurationResource
 * x-ms-original-file: 2026-12-01-preview/AioApplicationConfiguration_CreateOrUpdate_MinimumSet_Gen.json
 */
async function aioApplicationConfigurationCreateOrUpdateMinimumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F8C729F9-DF9C-4743-848F-96EE433D8E53";
  const client = new IoTOperationsClient(credential, subscriptionId);
  const result = await client.aioApplicationConfiguration.createOrUpdate(
    "rgiotoperations",
    "aio-instance",
    "application-definition-1",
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
  await aioApplicationConfigurationCreateOrUpdate();
  await aioApplicationConfigurationCreateOrUpdateMinimumSet();
}

main().catch(console.error);
