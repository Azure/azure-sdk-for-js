// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { MigrateClient } = require("@azure/arm-migratecollectors");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to get a ImportSqlCollector
 *
 * @summary get a ImportSqlCollector
 * x-ms-original-file: 2024-03-03-preview/ImportSqlCollectorOperations_Get_MaximumSet_Gen.json
 */
async function importSqlCollectorOperationsGetMaximumSet() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "C1DB66AE-BCF9-42FD-ADC2-390E0721C351";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.importSqlCollectorOperations.get(
    "rgsqlAssessments",
    "contosoProject",
    "importCollector",
  );
  console.log(result);
}

async function main() {
  await importSqlCollectorOperationsGetMaximumSet();
}

main().catch(console.error);
