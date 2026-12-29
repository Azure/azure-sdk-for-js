// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { IoTOperationsClient } = require("@azure/arm-iotoperations");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to get a AioApplicationProfileResource
 *
 * @summary get a AioApplicationProfileResource
 * x-ms-original-file: 2026-12-01-preview/V1_AioApplicationProfile_Get_MaximumSet_Gen.json
 */
async function aioApplicationProfileGet() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F8C729F9-DF9C-4743-848F-96EE433D8E53";
  const client = new IoTOperationsClient(credential, subscriptionId);
  const result = await client.aioApplicationProfile.get(
    "rgiotoperations",
    "aio-instance",
    "application-profile-1",
  );
  console.log(result);
}

async function main() {
  await aioApplicationProfileGet();
}

main().catch(console.error);
