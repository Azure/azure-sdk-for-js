// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migratemachineassessments";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to list MachineAssessmentV2Summary resources by MachineAssessmentV2
 *
 * @summary list MachineAssessmentV2Summary resources by MachineAssessmentV2
 * x-ms-original-file: 2024-03-03-preview/MachineAssessmentV2SummaryOperations_ListByParent_MaximumSet_Gen.json
 */
async function machineAssessmentV2SummaryOperationsListByParentMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "AEDD0824-BBE9-4E7C-8909-F46C68EA6BB9";
  const client = new MigrateClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.machineAssessmentV2SummaryOperations.listByParent(
    "rgmachineAssessments",
    "contosoProject",
    "assessmentName",
  )) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main(): Promise<void> {
  await machineAssessmentV2SummaryOperationsListByParentMaximumSet();
}

main().catch(console.error);
