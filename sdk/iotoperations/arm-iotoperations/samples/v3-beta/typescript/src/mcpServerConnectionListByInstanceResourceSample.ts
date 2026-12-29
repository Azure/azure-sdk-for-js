// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { IoTOperationsClient } from "@azure/arm-iotoperations";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to list McpServerConnectionResource resources by InstanceResource
 *
 * @summary list McpServerConnectionResource resources by InstanceResource
 * x-ms-original-file: 2026-12-01-preview/McpServerConnection_ListByInstanceResource_MaximumSet_Gen.json
 */
async function mcpServerConnectionListByInstanceResourceMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F8C729F9-DF9C-4743-848F-96EE433D8E53";
  const client = new IoTOperationsClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.mcpServerConnection.listByInstanceResource(
    "rgiotoperations",
    "resource-123",
  )) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main(): Promise<void> {
  await mcpServerConnectionListByInstanceResourceMaximumSet();
}

main().catch(console.error);
