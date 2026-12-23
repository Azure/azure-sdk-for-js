// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { MigrateClient } = require("@azure/arm-migrateheterogenousassessments");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to list HeterogeneousAssessment resources by AssessmentProject
 *
 * @summary list HeterogeneousAssessment resources by AssessmentProject
 * x-ms-original-file: 2024-03-03-preview/HeterogeneousAssessmentOperations_ListByParent_MaximumSet_Gen.json
 */
async function heterogeneousAssessmentOperationsListByParent() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "EC3B3DC9-A26C-468D-B5F2-9C775E8BBA5F";
  const client = new MigrateClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.heterogeneousAssessmentOperations.listByParent(
    "rgheterogeneousAssessments",
    "contosoProject",
  )) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main() {
  await heterogeneousAssessmentOperationsListByParent();
}

main().catch(console.error);
