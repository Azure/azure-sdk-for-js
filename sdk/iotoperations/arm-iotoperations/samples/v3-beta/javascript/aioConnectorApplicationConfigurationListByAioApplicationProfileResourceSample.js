// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { IoTOperationsClient } = require("@azure/arm-iotoperations");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to list AioConnectorApplicationConfigurationResource resources by AioApplicationProfileResource
 *
 * @summary list AioConnectorApplicationConfigurationResource resources by AioApplicationProfileResource
 * x-ms-original-file: 2026-12-01-preview/V1_AioConnectorApplicationConfiguration_ListByAioApplicationProfileResource_MaximumSet_Gen.json
 */
async function aioConnectorApplicationConfigurationListByAioApplicationProfileResource() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F8C729F9-DF9C-4743-848F-96EE433D8E53";
  const client = new IoTOperationsClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.aioConnectorApplicationConfiguration.listByAioApplicationProfileResource(
    "rgiotoperations",
    "aio-instance",
    "application-profile-1",
  )) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main() {
  await aioConnectorApplicationConfigurationListByAioApplicationProfileResource();
}

main().catch(console.error);
