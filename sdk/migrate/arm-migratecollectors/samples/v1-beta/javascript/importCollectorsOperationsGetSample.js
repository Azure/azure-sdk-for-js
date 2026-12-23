// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { MigrateClient } = require("@azure/arm-migratecollectors");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to get a ImportCollector
 *
 * @summary get a ImportCollector
 * x-ms-original-file: 2024-03-03-preview/ImportCollectorsOperations_Get_MaximumSet_Gen.json
 */
async function importCollectorsOperationsGet() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "4bd2aa0f-2bd2-4d67-91a8-5a4533d58600";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.importCollectorsOperations.get(
    "ayagrawRG",
    "app18700project",
    "importCollectore7d5",
  );
  console.log(result);
}

async function main() {
  await importCollectorsOperationsGet();
}

main().catch(console.error);
