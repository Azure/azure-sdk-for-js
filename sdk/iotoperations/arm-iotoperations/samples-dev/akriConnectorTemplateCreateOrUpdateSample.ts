// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { IoTOperationsClient } from "@azure/arm-iotoperations";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to create a AkriConnectorTemplateResource
 *
 * @summary create a AkriConnectorTemplateResource
 * x-ms-original-file: 2026-12-01-preview/AkriConnectorTemplate_CreateOrUpdate_MaximumSet_Gen.json
 */
async function akriConnectorTemplateCreateOrUpdateMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F8C729F9-DF9C-4743-848F-96EE433D8E53";
  const client = new IoTOperationsClient(credential, subscriptionId);
  const result = await client.akriConnectorTemplate.createOrUpdate(
    "rgiotoperations",
    "resource-name123",
    "resource-name123",
    {
      properties: {
        aioMetadata: { aioMinVersion: "1.2.0", aioMaxVersion: "1.4.0" },
        runtimeConfiguration: {
          runtimeConfigurationType: "ManagedConfiguration",
          managedConfigurationSettings: {
            managedConfigurationType: "ImageConfiguration",
            imageConfigurationSettings: {
              registrySettings: {
                registrySettingsType: "ContainerRegistry",
                containerRegistrySettings: {
                  registry: "akribuilds.azurecr.io",
                  imagePullSecrets: [{ secretRef: "akribuilds-pull-secret" }],
                },
              },
              imageName: "akri-connectors/rest",
              tagDigestSettings: { tagDigestType: "Tag", tag: "0.5.0-20250825.4" },
              imagePullPolicy: "IfNotPresent",
              replicas: 3,
              readinessProbe: {
                exec: { command: ["cat", "/tmp/ready"] },
                failureThreshold: 3,
                initialDelaySeconds: 5,
                periodSeconds: 10,
                successThreshold: 1,
                timeoutSeconds: 2,
              },
            },
            allocation: { policy: "Bucketized", bucketSize: 10 },
            persistentVolumeClaims: [{ claimName: "akri-pvc-data", mountPath: "/var/akri/data" }],
            persistentVolumeClaimTemplates: [
              {
                metadata: { name: "akri-pvc-template" },
                spec: {
                  accessModes: ["ReadWriteOnce"],
                  resources: { requests: { storage: "1Gi" } },
                },
              },
            ],
            additionalConfiguration: { configKey1: "configValue1" },
            secrets: [
              {
                secretAlias: "rest-credentials",
                secretKey: "username",
                secretRef: "rest-credentials-secret",
              },
            ],
            trustSettings: { trustListSecretRef: "akri-trust-bundle" },
          },
        },
        diagnostics: { logs: { level: "info" } },
        deviceInboundEndpointTypes: [
          {
            endpointType: "Microsoft.Rest",
            version: "0.0.1",
            displayName: "Microsoft REST connector",
          },
        ],
        mqttConnectionConfiguration: {
          authentication: {
            method: "ServiceAccountToken",
            serviceAccountTokenSettings: { audience: "MQ-SAT" },
          },
          host: "aio-broker:18883",
          protocol: "Mqtt",
          keepAliveSeconds: 10,
          maxInflightMessages: 10,
          sessionExpirySeconds: 60,
          tls: {
            mode: "Enabled",
            trustedCaCertificateConfigMapRef: "azure-iot-operations-aio-ca-trust-bundle",
          },
        },
        connectorMetadataRef: "akri-connectors/metadata:0.5.0",
      },
      extendedLocation: {
        name: "/subscriptions/F8C729F9-DF9C-4743-848F-96EE433D8E53/resourceGroups/rgiotoperations/providers/Microsoft.ExtendedLocation/customLocations/resource-123",
        type: "CustomLocation",
      },
    },
  );
  console.log(result);
}

async function main(): Promise<void> {
  await akriConnectorTemplateCreateOrUpdateMaximumSet();
}

main().catch(console.error);
