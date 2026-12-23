// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { MigrateClient } = require("@azure/arm-migratecollectors");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to delete a WebAppCollector
 *
 * @summary delete a WebAppCollector
 * x-ms-original-file: 2024-03-03-preview/WebAppCollectorOperations_Delete_MaximumSet_Gen.json
 */
async function webAppCollectorOperationsDelete() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "6D59B561-47B6-4AB8-84B5-39CF2B808C26";
  const client = new MigrateClient(credential, subscriptionId);
  await client.webAppCollectorOperations.delete(
    "rgopenapi",
    "sumukk-ccy-bcs4557project",
    "collector1",
  );
}

async function main() {
  await webAppCollectorOperationsDelete();
}

main().catch(console.error);
