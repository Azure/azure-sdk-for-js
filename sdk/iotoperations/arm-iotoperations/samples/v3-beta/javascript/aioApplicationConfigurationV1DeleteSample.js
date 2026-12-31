// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { IoTOperationsClient } = require("@azure/arm-iotoperations");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to delete a AioApplicationConfigurationV1Resource
 *
 * @summary delete a AioApplicationConfigurationV1Resource
 * x-ms-original-file: 2026-12-01-preview/V1_AioApplicationConfiguration_Delete_MaximumSet_Gen.json
 */
async function aioApplicationConfigurationV1Delete() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F8C729F9-DF9C-4743-848F-96EE433D8E53";
  const client = new IoTOperationsClient(credential, subscriptionId);
  await client.aioApplicationConfigurationV1.delete(
    "rgiotoperations",
    "aio-instance",
    "application-profile-1",
    "edge-application-configuration-1",
  );
}

async function main() {
  await aioApplicationConfigurationV1Delete();
}

main().catch(console.error);
