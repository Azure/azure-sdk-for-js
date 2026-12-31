// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { IoTOperationsClient } from "@azure/arm-iotoperations";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to get a AioConnectorApplicationConfigurationResource
 *
 * @summary get a AioConnectorApplicationConfigurationResource
 * x-ms-original-file: 2026-12-01-preview/V1_AioConnectorApplicationConfiguration_Get_MaximumSet_Gen.json
 */
async function aioConnectorApplicationConfigurationGet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F8C729F9-DF9C-4743-848F-96EE433D8E53";
  const client = new IoTOperationsClient(credential, subscriptionId);
  const result = await client.aioConnectorApplicationConfiguration.get(
    "rgiotoperations",
    "aio-instance",
    "application-profile-1",
    "connector-application-configuration-1",
  );
  console.log(result);
}

async function main(): Promise<void> {
  await aioConnectorApplicationConfigurationGet();
}

main().catch(console.error);
