// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { IoTOperationsClient } = require("@azure/arm-iotoperations");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to delete a AioConnectorConfigurationResource
 *
 * @summary delete a AioConnectorConfigurationResource
 * x-ms-original-file: 2026-12-01-preview/AioConnectorConfiguration_Delete_MaximumSet_Gen.json
 */
async function aioConnectorConfigurationDelete() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F8C729F9-DF9C-4743-848F-96EE433D8E53";
  const client = new IoTOperationsClient(credential, subscriptionId);
  await client.aioConnectorConfiguration.delete(
    "rgiotoperations",
    "aio-instance",
    "application-definition-1",
    "connector-application-configuration-1",
  );
}

async function main() {
  await aioConnectorConfigurationDelete();
}

main().catch(console.error);
