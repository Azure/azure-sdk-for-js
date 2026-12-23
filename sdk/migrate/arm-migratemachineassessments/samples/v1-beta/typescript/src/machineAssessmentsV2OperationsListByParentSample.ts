// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migratemachineassessments";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to list MachineAssessmentV2 resources by AssessmentProject
 *
 * @summary list MachineAssessmentV2 resources by AssessmentProject
 * x-ms-original-file: 2024-03-03-preview/MachineAssessmentsV2Operations_ListByParent_MaximumSet_Gen.json
 */
async function machineAssessmentsV2OperationsListByParentMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "AEDD0824-BBE9-4E7C-8909-F46C68EA6BB9";
  const client = new MigrateClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.machineAssessmentsV2Operations.listByParent(
    "rgmachineAssessments",
    "contosoProject",
  )) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main(): Promise<void> {
  await machineAssessmentsV2OperationsListByParentMaximumSet();
}

main().catch(console.error);
