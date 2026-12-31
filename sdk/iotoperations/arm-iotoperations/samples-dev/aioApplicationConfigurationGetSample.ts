// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { IoTOperationsClient } from "@azure/arm-iotoperations";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to get a AioApplicationConfigurationResource
 *
 * @summary get a AioApplicationConfigurationResource
 * x-ms-original-file: 2026-12-01-preview/AioApplicationConfiguration_Get_MaximumSet_Gen.json
 */
async function aioApplicationConfigurationGet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F8C729F9-DF9C-4743-848F-96EE433D8E53";
  const client = new IoTOperationsClient(credential, subscriptionId);
  const result = await client.aioApplicationConfiguration.get(
    "rgiotoperations",
    "aio-instance",
    "application-definition-1",
    "edge-application-configuration-1",
  );
  console.log(result);
}

async function main(): Promise<void> {
  await aioApplicationConfigurationGet();
}

main().catch(console.error);
