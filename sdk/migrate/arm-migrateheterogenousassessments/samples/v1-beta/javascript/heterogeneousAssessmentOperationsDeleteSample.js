// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { MigrateClient } = require("@azure/arm-migrateheterogenousassessments");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to delete a HeterogeneousAssessment
 *
 * @summary delete a HeterogeneousAssessment
 * x-ms-original-file: 2024-03-03-preview/HeterogeneousAssessmentOperations_Delete_MaximumSet_Gen.json
 */
async function heterogeneousAssessmentOperationsDelete() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "EC3B3DC9-A26C-468D-B5F2-9C775E8BBA5F";
  const client = new MigrateClient(credential, subscriptionId);
  await client.heterogeneousAssessmentOperations.delete(
    "rgheterogeneousAssessments",
    "contosoProject",
    "assessmentName",
  );
}

async function main() {
  await heterogeneousAssessmentOperationsDelete();
}

main().catch(console.error);
