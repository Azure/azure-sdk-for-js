// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { IoTOperationsClient } = require("@azure/arm-iotoperations");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to delete a McpAuthorizationPolicyResource
 *
 * @summary delete a McpAuthorizationPolicyResource
 * x-ms-original-file: 2026-12-01-preview/McpAuthorizationPolicy_Delete_MaximumSet_Gen.json
 */
async function mcpAuthorizationPolicyDeleteMaximumSet() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F8C729F9-DF9C-4743-848F-96EE433D8E53";
  const client = new IoTOperationsClient(credential, subscriptionId);
  await client.mcpAuthorizationPolicy.delete("rgiotoperations", "resource-123", "resource-123");
}

async function main() {
  await mcpAuthorizationPolicyDeleteMaximumSet();
}

main().catch(console.error);
