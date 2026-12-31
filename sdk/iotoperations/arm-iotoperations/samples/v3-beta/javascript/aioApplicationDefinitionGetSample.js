// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { IoTOperationsClient } = require("@azure/arm-iotoperations");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to get a AioApplicationDefinitionResource
 *
 * @summary get a AioApplicationDefinitionResource
 * x-ms-original-file: 2026-12-01-preview/AioApplicationDefinition_Get_MaximumSet_Gen.json
 */
async function aioApplicationDefinitionGet() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F8C729F9-DF9C-4743-848F-96EE433D8E53";
  const client = new IoTOperationsClient(credential, subscriptionId);
  const result = await client.aioApplicationDefinition.get(
    "rgiotoperations",
    "aio-instance",
    "application-definition-1",
  );
  console.log(result);
}

async function main() {
  await aioApplicationDefinitionGet();
}

main().catch(console.error);
