// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { MigrateClient } = require("@azure/arm-migratecollectors");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to get a HypervCollector
 *
 * @summary get a HypervCollector
 * x-ms-original-file: 2024-03-03-preview/HypervCollectorsOperations_Get_MaximumSet_Gen.json
 */
async function hypervCollectorsOperationsGet() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "4bd2aa0f-2bd2-4d67-91a8-5a4533d58600";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.hypervCollectorsOperations.get(
    "ayagrawRG",
    "app18700project",
    "test-697cecollector",
  );
  console.log(result);
}

async function main() {
  await hypervCollectorsOperationsGet();
}

main().catch(console.error);
