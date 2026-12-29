// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { IoTOperationsClient } from "@azure/arm-iotoperations";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to delete a AioApplicationDefinitionResource
 *
 * @summary delete a AioApplicationDefinitionResource
 * x-ms-original-file: 2026-12-01-preview/AioApplicationDefinition_Delete_MaximumSet_Gen.json
 */
async function aioApplicationDefinitionDelete(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F8C729F9-DF9C-4743-848F-96EE433D8E53";
  const client = new IoTOperationsClient(credential, subscriptionId);
  await client.aioApplicationDefinition.delete(
    "rgiotoperations",
    "aio-instance",
    "application-definition-1",
  );
}

async function main(): Promise<void> {
  await aioApplicationDefinitionDelete();
}

main().catch(console.error);
