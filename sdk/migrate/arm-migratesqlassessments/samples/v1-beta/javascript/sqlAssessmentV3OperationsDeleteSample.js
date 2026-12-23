// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { MigrateClient } = require("@azure/arm-migratesqlassessments");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to delete a SqlAssessmentV3
 *
 * @summary delete a SqlAssessmentV3
 * x-ms-original-file: 2024-03-03-preview/SqlAssessmentV3Operations_Delete_MaximumSet_Gen.json
 */
async function sqlAssessmentV3OperationsDeleteMaximumSet() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "C9266982-8528-4ED9-B481-C264A7164AB9";
  const client = new MigrateClient(credential, subscriptionId);
  await client.sqlAssessmentV3Operations.delete(
    "rgsqlAssessments",
    "contosoProject",
    "assessmentName",
  );
}

async function main() {
  await sqlAssessmentV3OperationsDeleteMaximumSet();
}

main().catch(console.error);
