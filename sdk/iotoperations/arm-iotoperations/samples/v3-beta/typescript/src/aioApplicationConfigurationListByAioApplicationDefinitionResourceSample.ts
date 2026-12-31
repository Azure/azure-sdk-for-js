// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { IoTOperationsClient } from "@azure/arm-iotoperations";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to list AioApplicationConfigurationResource resources by AioApplicationDefinitionResource
 *
 * @summary list AioApplicationConfigurationResource resources by AioApplicationDefinitionResource
 * x-ms-original-file: 2026-12-01-preview/AioApplicationConfiguration_ListByAioApplicationDefinitionResource_MaximumSet_Gen.json
 */
async function aioApplicationConfigurationListByAioApplicationDefinitionResource(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F8C729F9-DF9C-4743-848F-96EE433D8E53";
  const client = new IoTOperationsClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.aioApplicationConfiguration.listByAioApplicationDefinitionResource(
    "rgiotoperations",
    "aio-instance",
    "application-definition-1",
  )) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main(): Promise<void> {
  await aioApplicationConfigurationListByAioApplicationDefinitionResource();
}

main().catch(console.error);
