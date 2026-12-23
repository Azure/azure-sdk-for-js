// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { MigrateClient } = require("@azure/arm-migratewebappassessments");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to list WebAppServicePlanV3 resources by WebAppAssessmentV3
 *
 * @summary list WebAppServicePlanV3 resources by WebAppAssessmentV3
 * x-ms-original-file: 2024-03-03-preview/WebAppServicePlansOperations_ListByParent_MaximumSet_Gen.json
 */
async function webAppServicePlansOperationsListByParentMaximumSet() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "6FFBFE40-C0E1-4FEB-A649-3AC225AB98F0";
  const client = new MigrateClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.webAppServicePlansOperations.listByParent(
    "rgwebAppAssessments",
    "contosoProject",
    "assessmentName",
  )) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main() {
  await webAppServicePlansOperationsListByParentMaximumSet();
}

main().catch(console.error);
