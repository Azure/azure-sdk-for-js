// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { MigrateClient } = require("@azure/arm-migratesqlassessments");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to list SqlGraphAssessmentOptions resources by AssessmentProject
 *
 * @summary list SqlGraphAssessmentOptions resources by AssessmentProject
 * x-ms-original-file: 2024-03-03-preview/SqlGraphAssessmentOptionsOperations_ListByParent_MaximumSet_Gen.json
 */
async function sqlGraphAssessmentOptionsOperationsListByParentMaximumSet() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "C1DB66AE-BCF9-42FD-ADC2-390E0721C351";
  const client = new MigrateClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.sqlGraphAssessmentOptionsOperations.listByParent(
    "rgsqlAssessments",
    "contosoProject",
  )) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main() {
  await sqlGraphAssessmentOptionsOperationsListByParentMaximumSet();
}

main().catch(console.error);
