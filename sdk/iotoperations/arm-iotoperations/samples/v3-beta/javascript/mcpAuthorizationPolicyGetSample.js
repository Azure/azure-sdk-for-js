// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { IoTOperationsClient } = require("@azure/arm-iotoperations");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to get a McpAuthorizationPolicyResource
 *
 * @summary get a McpAuthorizationPolicyResource
 * x-ms-original-file: 2026-12-01-preview/McpAuthorizationPolicy_Get_MaximumSet_Gen.json
 */
async function mcpAuthorizationPolicyGetMaximumSet() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F8C729F9-DF9C-4743-848F-96EE433D8E53";
  const client = new IoTOperationsClient(credential, subscriptionId);
  const result = await client.mcpAuthorizationPolicy.get(
    "rgiotoperations",
    "resource-123",
    "resource-123",
  );
  console.log(result);
}

async function main() {
  await mcpAuthorizationPolicyGetMaximumSet();
}

main().catch(console.error);
