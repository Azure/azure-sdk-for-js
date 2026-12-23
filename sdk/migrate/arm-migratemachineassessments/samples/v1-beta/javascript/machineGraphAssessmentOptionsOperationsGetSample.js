// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { MigrateClient } = require("@azure/arm-migratemachineassessments");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to get a MachineGraphAssessmentOptions
 *
 * @summary get a MachineGraphAssessmentOptions
 * x-ms-original-file: 2024-03-03-preview/MachineGraphAssessmentOptionsOperations_Get_MaximumSet_Gen.json
 */
async function machineGraphAssessmentOptionsOperationsGetMaximumSet() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "AEDD0824-BBE9-4E7C-8909-F46C68EA6BB9";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.machineGraphAssessmentOptionsOperations.get(
    "rgmachineAssessments",
    "contosoProject",
  );
  console.log(result);
}

async function main() {
  await machineGraphAssessmentOptionsOperationsGetMaximumSet();
}

main().catch(console.error);
