// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { IoTOperationsClient } = require("@azure/arm-iotoperations");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to delete a AioApplicationProfileResource
 *
 * @summary delete a AioApplicationProfileResource
 * x-ms-original-file: 2026-12-01-preview/V1_AioApplicationProfile_Delete_MaximumSet_Gen.json
 */
async function aioApplicationProfileDelete() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F8C729F9-DF9C-4743-848F-96EE433D8E53";
  const client = new IoTOperationsClient(credential, subscriptionId);
  await client.aioApplicationProfile.delete(
    "rgiotoperations",
    "aio-instance",
    "application-profile-1",
  );
}

async function main() {
  await aioApplicationProfileDelete();
}

main().catch(console.error);
