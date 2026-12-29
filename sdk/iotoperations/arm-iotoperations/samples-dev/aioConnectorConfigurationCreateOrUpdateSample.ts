// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { IoTOperationsClient } from "@azure/arm-iotoperations";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to create a AioConnectorConfigurationResource
 *
 * @summary create a AioConnectorConfigurationResource
 * x-ms-original-file: 2026-12-01-preview/AioConnectorConfiguration_CreateOrUpdate_MaximumSet_Gen.json
 */
async function aioConnectorConfigurationCreateOrUpdate(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F8C729F9-DF9C-4743-848F-96EE433D8E53";
  const client = new IoTOperationsClient(credential, subscriptionId);
  const result = await client.aioConnectorConfiguration.createOrUpdate(
    "rgiotoperations",
    "aio-instance",
    "application-definition-1",
    "connector-application-configuration-1",
    {
      properties: {
        deviceConfiguration: {
          allocation: { policy: "Bucketized", bucketSize: 10 },
          deviceInboundEndpointTypes: [
            {
              displayName: "Microsoft REST connector",
              endpointType: "Microsoft.Rest",
              version: "0.0.1",
            },
          ],
        },
        configuration: {
          configKey1: "configValue1",
          retryCount: 3,
          features: { telemetryEnabled: true },
        },
        aioIntegration: { mqttBroker: { accessMode: "All" }, stateStore: { accessMode: "All" } },
        diagnostics: { logs: { level: "info" } },
        services: [
          {
            name: "http",
            serviceType: "ClusterIp",
            ports: [{ name: "http", port: 8080, protocol: "Http" }],
          },
        ],
        runtimeConfiguration: {
          runtimeConfigurationType: "ImageConfiguration",
          imageConfigurationSettings: {
            imagePullPolicy: "IfNotPresent",
            persistentVolumeClaims: [{ claimName: "akri-pvc-data", mountPath: "/var/akri/data" }],
            readinessProbe: { exec: { command: ["cat", "/tmp/ready"] } },
            replicas: 1,
            secrets: [
              {
                secretKey: "username",
                secretAlias: "rest-credentials",
                secretRef: "rest-credentials-secret",
              },
            ],
            trustSettings: { trustListSecretRef: "akri-trust-bundle" },
          },
        },
      },
    },
  );
  console.log(result);
}

/**
 * This sample demonstrates how to create a AioConnectorConfigurationResource
 *
 * @summary create a AioConnectorConfigurationResource
 * x-ms-original-file: 2026-12-01-preview/AioConnectorConfiguration_CreateOrUpdate_MinimumSet_Gen.json
 */
async function aioConnectorConfigurationCreateOrUpdateMinimumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F8C729F9-DF9C-4743-848F-96EE433D8E53";
  const client = new IoTOperationsClient(credential, subscriptionId);
  const result = await client.aioConnectorConfiguration.createOrUpdate(
    "rgiotoperations",
    "aio-instance",
    "application-definition-1",
    "connector-application-configuration-1",
    {
      properties: {
        runtimeConfiguration: {
          runtimeConfigurationType: "ImageConfiguration",
          imageConfigurationSettings: {},
        },
        deviceConfiguration: {
          allocation: { policy: "Bucketized" },
          deviceInboundEndpointTypes: [{ endpointType: "Microsoft.Rest" }],
        },
      },
    },
  );
  console.log(result);
}

async function main(): Promise<void> {
  await aioConnectorConfigurationCreateOrUpdate();
  await aioConnectorConfigurationCreateOrUpdateMinimumSet();
}

main().catch(console.error);
