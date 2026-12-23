// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { MigrateClient } = require("@azure/arm-migratecollectors");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to delete a HypervCollector
 *
 * @summary delete a HypervCollector
 * x-ms-original-file: 2024-03-03-preview/HypervCollectorsOperations_Delete_MaximumSet_Gen.json
 */
async function hypervCollectorsOperationsDelete() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "4bd2aa0f-2bd2-4d67-91a8-5a4533d58600";
  const client = new MigrateClient(credential, subscriptionId);
  await client.hypervCollectorsOperations.delete(
    "ayagrawRG",
    "app18700project",
    "test-697cecollector",
  );
}

async function main() {
  await hypervCollectorsOperationsDelete();
}

main().catch(console.error);
