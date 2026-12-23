// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migratemachineassessments";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to delete a MachineAssessmentV2
 *
 * @summary delete a MachineAssessmentV2
 * x-ms-original-file: 2024-03-03-preview/MachineAssessmentsV2Operations_Delete_MaximumSet_Gen.json
 */
async function machineAssessmentsV2OperationsDeleteMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "AEDD0824-BBE9-4E7C-8909-F46C68EA6BB9";
  const client = new MigrateClient(credential, subscriptionId);
  await client.machineAssessmentsV2Operations.delete(
    "rgmachineAssessments",
    "contosoProject",
    "assessmentName",
  );
}

async function main(): Promise<void> {
  await machineAssessmentsV2OperationsDeleteMaximumSet();
}

main().catch(console.error);
