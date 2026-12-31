// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { IoTOperationsClient } = require("@azure/arm-iotoperations");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to get a McpGatewayResource
 *
 * @summary get a McpGatewayResource
 * x-ms-original-file: 2026-12-01-preview/McpGateway_Get.json
 */
async function mcpGatewayGet() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new IoTOperationsClient(credential, subscriptionId);
  const result = await client.mcpGateway.get("rgiotoperations", "my-aio-instance", "default");
  console.log(result);
}

async function main() {
  await mcpGatewayGet();
}

main().catch(console.error);
