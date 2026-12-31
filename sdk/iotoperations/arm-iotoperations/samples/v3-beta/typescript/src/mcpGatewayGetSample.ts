// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { IoTOperationsClient } from "@azure/arm-iotoperations";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to get a McpGatewayResource
 *
 * @summary get a McpGatewayResource
 * x-ms-original-file: 2026-12-01-preview/McpGateway_Get.json
 */
async function mcpGatewayGet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new IoTOperationsClient(credential, subscriptionId);
  const result = await client.mcpGateway.get("rgiotoperations", "my-aio-instance", "default");
  console.log(result);
}

async function main(): Promise<void> {
  await mcpGatewayGet();
}

main().catch(console.error);
