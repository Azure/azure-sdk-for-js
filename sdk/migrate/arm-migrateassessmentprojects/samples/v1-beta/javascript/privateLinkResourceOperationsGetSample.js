// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { MigrateClient } = require("@azure/arm-migrateassessmentprojects");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to get a PrivateLinkResource
 *
 * @summary get a PrivateLinkResource
 * x-ms-original-file: 2024-03-03-preview/PrivateLinkResourceOperations_Get_MaximumSet_Gen.json
 */
async function privateLinkResourceOperationsGet() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "4bd2aa0f-2bd2-4d67-91a8-5a4533d58600";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.privateLinkResourceOperations.get(
    "sakanwar",
    "sakanwar1204project",
    "Default",
  );
  console.log(result);
}

async function main() {
  await privateLinkResourceOperationsGet();
}

main().catch(console.error);
