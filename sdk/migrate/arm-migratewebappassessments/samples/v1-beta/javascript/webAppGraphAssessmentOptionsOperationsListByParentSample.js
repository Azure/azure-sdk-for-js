// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { MigrateClient } = require("@azure/arm-migratewebappassessments");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to list WepAppGraphAssessmentOptions resources by AssessmentProject
 *
 * @summary list WepAppGraphAssessmentOptions resources by AssessmentProject
 * x-ms-original-file: 2024-03-03-preview/WebAppGraphAssessmentOptionsOperations_ListByParent_MaximumSet_Gen.json
 */
async function webAppGraphAssessmentOptionsOperationsListByParentMaximumSet() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "6FFBFE40-C0E1-4FEB-A649-3AC225AB98F0";
  const client = new MigrateClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.webAppGraphAssessmentOptionsOperations.listByParent(
    "rgwebAppAssessments",
    "contosoProject",
  )) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main() {
  await webAppGraphAssessmentOptionsOperationsListByParentMaximumSet();
}

main().catch(console.error);
