// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { IoTOperationsClient } = require("@azure/arm-iotoperations");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to delete a AioConnectorApplicationConfigurationResource
 *
 * @summary delete a AioConnectorApplicationConfigurationResource
 * x-ms-original-file: 2026-12-01-preview/V1_AioConnectorApplicationConfiguration_Delete_MaximumSet_Gen.json
 */
async function aioConnectorApplicationConfigurationDelete() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F8C729F9-DF9C-4743-848F-96EE433D8E53";
  const client = new IoTOperationsClient(credential, subscriptionId);
  await client.aioConnectorApplicationConfiguration.delete(
    "rgiotoperations",
    "aio-instance",
    "application-profile-1",
    "connector-application-configuration-1",
  );
}

async function main() {
  await aioConnectorApplicationConfigurationDelete();
}

main().catch(console.error);
