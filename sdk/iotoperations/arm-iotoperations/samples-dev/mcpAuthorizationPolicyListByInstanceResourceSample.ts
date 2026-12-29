// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { IoTOperationsClient } from "@azure/arm-iotoperations";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to list McpAuthorizationPolicyResource resources by InstanceResource
 *
 * @summary list McpAuthorizationPolicyResource resources by InstanceResource
 * x-ms-original-file: 2026-12-01-preview/McpAuthorizationPolicy_ListByInstanceResource_MaximumSet_Gen.json
 */
async function mcpAuthorizationPolicyListByInstanceResourceMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F8C729F9-DF9C-4743-848F-96EE433D8E53";
  const client = new IoTOperationsClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.mcpAuthorizationPolicy.listByInstanceResource(
    "rgiotoperations",
    "resource-123",
  )) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main(): Promise<void> {
  await mcpAuthorizationPolicyListByInstanceResourceMaximumSet();
}

main().catch(console.error);
