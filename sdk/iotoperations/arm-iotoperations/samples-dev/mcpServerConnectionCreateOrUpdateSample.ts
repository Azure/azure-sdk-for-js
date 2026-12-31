// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { IoTOperationsClient } from "@azure/arm-iotoperations";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to create a McpServerConnectionResource
 *
 * @summary create a McpServerConnectionResource
 * x-ms-original-file: 2026-12-01-preview/McpServerConnection_CreateOrUpdate_MaximumSet_Gen.json
 */
async function mcpServerConnectionCreateOrUpdateMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F8C729F9-DF9C-4743-848F-96EE433D8E53";
  const client = new IoTOperationsClient(credential, subscriptionId);
  const result = await client.mcpServerConnection.createOrUpdate(
    "rgiotoperations",
    "resource-123",
    "resource-123",
    {
      properties: {
        service: { name: "aio-mcp", namespace: "azure-iot-operations", port: 443, path: "/mcp" },
        trustedCaCertificateConfigMapRef: "aio-trust-bundle-ca",
        mcpProtocolVersion: "2026-07-28",
        authentication: {
          method: "ServiceAccountToken",
          serviceAccountTokenSettings: { audience: "aio-internal" },
        },
        authorization: { mode: "PolicyBased", policyRef: { name: "aio-mcp-policy-v1" } },
      },
      extendedLocation: {
        name: "/subscriptions/F8C729F9-DF9C-4743-848F-96EE433D8E53/resourceGroups/rgiotoperations/providers/Microsoft.ExtendedLocation/customLocations/resource-123",
        type: "CustomLocation",
      },
    },
  );
  console.log(result);
}

/**
 * This sample demonstrates how to create a McpServerConnectionResource
 *
 * @summary create a McpServerConnectionResource
 * x-ms-original-file: 2026-12-01-preview/McpServerConnection_CreateOrUpdate_Minimal.json
 */
async function mcpServerConnectionCreateOrUpdateMinimal(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F8C729F9-DF9C-4743-848F-96EE433D8E53";
  const client = new IoTOperationsClient(credential, subscriptionId);
  const result = await client.mcpServerConnection.createOrUpdate(
    "rgiotoperations",
    "resource-123",
    "resource-123",
    {
      properties: { service: { name: "aio-mcp" }, authorization: { mode: "Disabled" } },
      extendedLocation: {
        name: "/subscriptions/F8C729F9-DF9C-4743-848F-96EE433D8E53/resourceGroups/rgiotoperations/providers/Microsoft.ExtendedLocation/customLocations/resource-123",
        type: "CustomLocation",
      },
    },
  );
  console.log(result);
}

async function main(): Promise<void> {
  await mcpServerConnectionCreateOrUpdateMaximumSet();
  await mcpServerConnectionCreateOrUpdateMinimal();
}

main().catch(console.error);
