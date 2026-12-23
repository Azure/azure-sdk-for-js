// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { MigrateClient } = require("@azure/arm-migratemachineassessments");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to delete a MachineAssessmentV2
 *
 * @summary delete a MachineAssessmentV2
 * x-ms-original-file: 2024-03-03-preview/MachineAssessmentsV2Operations_Delete_MaximumSet_Gen.json
 */
async function machineAssessmentsV2OperationsDeleteMaximumSet() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "AEDD0824-BBE9-4E7C-8909-F46C68EA6BB9";
  const client = new MigrateClient(credential, subscriptionId);
  await client.machineAssessmentsV2Operations.delete(
    "rgmachineAssessments",
    "contosoProject",
    "assessmentName",
  );
}

async function main() {
  await machineAssessmentsV2OperationsDeleteMaximumSet();
}

main().catch(console.error);
