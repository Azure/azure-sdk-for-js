// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { MigrateClient } = require("@azure/arm-migrateheterogenousassessments");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to get a HeterogeneousAssessment
 *
 * @summary get a HeterogeneousAssessment
 * x-ms-original-file: 2024-03-03-preview/HeterogeneousAssessmentOperations_Get_MaximumSet_Gen.json
 */
async function heterogeneousAssessmentOperationsGet() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "EC3B3DC9-A26C-468D-B5F2-9C775E8BBA5F";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.heterogeneousAssessmentOperations.get(
    "rgheterogeneousAssessments",
    "contosoProject",
    "assessmentName",
  );
  console.log(result);
}

async function main() {
  await heterogeneousAssessmentOperationsGet();
}

main().catch(console.error);
