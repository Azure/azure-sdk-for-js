// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { IoTOperationsClient } = require("@azure/arm-iotoperations");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to get a McpServerConnectionResource
 *
 * @summary get a McpServerConnectionResource
 * x-ms-original-file: 2026-12-01-preview/McpServerConnection_Get_MaximumSet_Gen.json
 */
async function mcpServerConnectionGetMaximumSet() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F8C729F9-DF9C-4743-848F-96EE433D8E53";
  const client = new IoTOperationsClient(credential, subscriptionId);
  const result = await client.mcpServerConnection.get(
    "rgiotoperations",
    "resource-123",
    "resource-123",
  );
  console.log(result);
}

async function main() {
  await mcpServerConnectionGetMaximumSet();
}

main().catch(console.error);
