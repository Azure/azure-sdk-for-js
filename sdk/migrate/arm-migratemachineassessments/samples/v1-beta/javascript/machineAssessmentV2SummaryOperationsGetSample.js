// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { MigrateClient } = require("@azure/arm-migratemachineassessments");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to get a MachineAssessmentV2Summary
 *
 * @summary get a MachineAssessmentV2Summary
 * x-ms-original-file: 2024-03-03-preview/MachineAssessmentV2SummaryOperations_Get_MaximumSet_Gen.json
 */
async function machineAssessmentV2SummaryOperationsGetMaximumSet() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "AEDD0824-BBE9-4E7C-8909-F46C68EA6BB9";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.machineAssessmentV2SummaryOperations.get(
    "rgmachineAssessments",
    "contosoProject",
    "assessmentName",
    "PaaSPreferred",
  );
  console.log(result);
}

async function main() {
  await machineAssessmentV2SummaryOperationsGetMaximumSet();
}

main().catch(console.error);
