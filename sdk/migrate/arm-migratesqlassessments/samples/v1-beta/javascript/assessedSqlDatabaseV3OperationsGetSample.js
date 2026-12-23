// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { MigrateClient } = require("@azure/arm-migratesqlassessments");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to get a AssessedSqlDatabaseV3
 *
 * @summary get a AssessedSqlDatabaseV3
 * x-ms-original-file: 2024-03-03-preview/AssessedSqlDatabaseV3Operations_Get_MaximumSet_Gen.json
 */
async function assessedSqlDatabaseV3OperationsGet() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "C9266982-8528-4ED9-B481-C264A7164AB9";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.assessedSqlDatabaseV3Operations.get(
    "rgsqlAssessments",
    "contosoProject",
    "assessmentName",
    "db1",
  );
  console.log(result);
}

async function main() {
  await assessedSqlDatabaseV3OperationsGet();
}

main().catch(console.error);
