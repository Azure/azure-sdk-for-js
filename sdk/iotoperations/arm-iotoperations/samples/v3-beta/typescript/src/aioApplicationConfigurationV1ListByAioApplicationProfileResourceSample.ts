// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { IoTOperationsClient } from "@azure/arm-iotoperations";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to list AioApplicationConfigurationV1Resource resources by AioApplicationProfileResource
 *
 * @summary list AioApplicationConfigurationV1Resource resources by AioApplicationProfileResource
 * x-ms-original-file: 2026-12-01-preview/V1_AioApplicationConfiguration_ListByAioApplicationProfileResource_MaximumSet_Gen.json
 */
async function aioApplicationConfigurationV1ListByAioApplicationProfileResource(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F8C729F9-DF9C-4743-848F-96EE433D8E53";
  const client = new IoTOperationsClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.aioApplicationConfigurationV1.listByAioApplicationProfileResource(
    "rgiotoperations",
    "aio-instance",
    "application-profile-1",
  )) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main(): Promise<void> {
  await aioApplicationConfigurationV1ListByAioApplicationProfileResource();
}

main().catch(console.error);
