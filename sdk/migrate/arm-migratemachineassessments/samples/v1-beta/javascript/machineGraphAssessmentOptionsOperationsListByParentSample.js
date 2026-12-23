// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { MigrateClient } = require("@azure/arm-migratemachineassessments");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to list MachineGraphAssessmentOptions resources by AssessmentProject
 *
 * @summary list MachineGraphAssessmentOptions resources by AssessmentProject
 * x-ms-original-file: 2024-03-03-preview/MachineGraphAssessmentOptionsOperations_ListByParent_MaximumSet_Gen.json
 */
async function machineGraphAssessmentOptionsOperationsListByParentMaximumSet() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "AEDD0824-BBE9-4E7C-8909-F46C68EA6BB9";
  const client = new MigrateClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.machineGraphAssessmentOptionsOperations.listByParent(
    "rgmachineAssessments",
    "contosoProject",
  )) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main() {
  await machineGraphAssessmentOptionsOperationsListByParentMaximumSet();
}

main().catch(console.error);
