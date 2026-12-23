// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { MigrateClient } = require("@azure/arm-migratesqlassessments");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to list SqlAssessmentV3 resources by AssessmentProject
 *
 * @summary list SqlAssessmentV3 resources by AssessmentProject
 * x-ms-original-file: 2024-03-03-preview/SqlAssessmentV3Operations_ListByParent_MaximumSet_Gen.json
 */
async function sqlAssessmentV3OperationsListByParentMaximumSet() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "C9266982-8528-4ED9-B481-C264A7164AB9";
  const client = new MigrateClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.sqlAssessmentV3Operations.listByParent(
    "rgsqlAssessments",
    "contosoProject",
  )) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main() {
  await sqlAssessmentV3OperationsListByParentMaximumSet();
}

main().catch(console.error);
