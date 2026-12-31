// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { IoTOperationsClient } = require("@azure/arm-iotoperations");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to list AioConnectorConfigurationResource resources by AioApplicationDefinitionResource
 *
 * @summary list AioConnectorConfigurationResource resources by AioApplicationDefinitionResource
 * x-ms-original-file: 2026-12-01-preview/AioConnectorConfiguration_ListByAioApplicationDefinitionResource_MaximumSet_Gen.json
 */
async function aioConnectorConfigurationListByAioApplicationDefinitionResource() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F8C729F9-DF9C-4743-848F-96EE433D8E53";
  const client = new IoTOperationsClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.aioConnectorConfiguration.listByAioApplicationDefinitionResource(
    "rgiotoperations",
    "aio-instance",
    "application-definition-1",
  )) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main() {
  await aioConnectorConfigurationListByAioApplicationDefinitionResource();
}

main().catch(console.error);
