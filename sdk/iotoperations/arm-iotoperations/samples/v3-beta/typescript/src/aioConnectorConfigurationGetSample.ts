// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { IoTOperationsClient } from "@azure/arm-iotoperations";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to get a AioConnectorConfigurationResource
 *
 * @summary get a AioConnectorConfigurationResource
 * x-ms-original-file: 2026-12-01-preview/AioConnectorConfiguration_Get_MaximumSet_Gen.json
 */
async function aioConnectorConfigurationGet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F8C729F9-DF9C-4743-848F-96EE433D8E53";
  const client = new IoTOperationsClient(credential, subscriptionId);
  const result = await client.aioConnectorConfiguration.get(
    "rgiotoperations",
    "aio-instance",
    "application-definition-1",
    "connector-application-configuration-1",
  );
  console.log(result);
}

async function main(): Promise<void> {
  await aioConnectorConfigurationGet();
}

main().catch(console.error);
