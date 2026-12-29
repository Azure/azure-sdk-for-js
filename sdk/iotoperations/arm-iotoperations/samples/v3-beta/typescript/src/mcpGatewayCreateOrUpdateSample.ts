// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { IoTOperationsClient } from "@azure/arm-iotoperations";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to create a McpGatewayResource
 *
 * @summary create a McpGatewayResource
 * x-ms-original-file: 2026-12-01-preview/McpGateway_CreateOrUpdate_Automatic.json
 */
async function mcpGatewayCreateOrUpdateAutomatic(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new IoTOperationsClient(credential, subscriptionId);
  const result = await client.mcpGateway.createOrUpdate(
    "rgiotoperations",
    "my-aio-instance",
    "default",
    {
      properties: {
        endpoint: {
          authentication: {
            method: "ServiceAccountToken",
            serviceAccountTokenSettings: { audiences: ["aio-mcp-frontend"] },
          },
          tls: {
            mode: "Automatic",
            certManagerCertificateSpec: {
              duration: "720h",
              secretName: "customer-gateway-tls",
              renewBefore: "240h",
              privateKey: { algorithm: "Ec256", rotationPolicy: "Always" },
              san: { dns: ["mcp.example.com"], ip: [] },
              issuerRef: { name: "customer-issuer", kind: "Issuer" },
            },
          },
        },
      },
    },
  );
  console.log(result);
}

/**
 * This sample demonstrates how to create a McpGatewayResource
 *
 * @summary create a McpGatewayResource
 * x-ms-original-file: 2026-12-01-preview/McpGateway_CreateOrUpdate_Manual.json
 */
async function mcpGatewayCreateOrUpdateManual(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new IoTOperationsClient(credential, subscriptionId);
  const result = await client.mcpGateway.createOrUpdate(
    "rgiotoperations",
    "my-aio-instance",
    "customer-gateway",
    {
      properties: {
        endpoint: {
          servicePort: 443,
          authentication: {
            method: "ServiceAccountToken",
            serviceAccountTokenSettings: { audiences: ["aio-mcp-frontend", "customer-mcp-client"] },
          },
          tls: { mode: "Manual", manual: { secretRef: "customer-gateway-tls" } },
        },
      },
    },
  );
  console.log(result);
}

async function main(): Promise<void> {
  await mcpGatewayCreateOrUpdateAutomatic();
  await mcpGatewayCreateOrUpdateManual();
}

main().catch(console.error);
