// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { IoTOperationsClient } from "@azure/arm-iotoperations";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to delete a McpGatewayResource
 *
 * @summary delete a McpGatewayResource
 * x-ms-original-file: 2026-12-01-preview/McpGateway_Delete.json
 */
async function mcpGatewayDelete(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new IoTOperationsClient(credential, subscriptionId);
  await client.mcpGateway.delete("rgiotoperations", "my-aio-instance", "default");
}

async function main(): Promise<void> {
  await mcpGatewayDelete();
}

main().catch(console.error);
