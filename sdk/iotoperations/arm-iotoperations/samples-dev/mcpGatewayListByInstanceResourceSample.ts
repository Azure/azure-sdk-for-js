// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { IoTOperationsClient } from "@azure/arm-iotoperations";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to list McpGatewayResource resources by InstanceResource
 *
 * @summary list McpGatewayResource resources by InstanceResource
 * x-ms-original-file: 2026-12-01-preview/McpGateway_ListByInstanceResource.json
 */
async function mcpGatewayListByInstanceResource(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new IoTOperationsClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.mcpGateway.listByInstanceResource(
    "rgiotoperations",
    "my-aio-instance",
  )) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main(): Promise<void> {
  await mcpGatewayListByInstanceResource();
}

main().catch(console.error);
