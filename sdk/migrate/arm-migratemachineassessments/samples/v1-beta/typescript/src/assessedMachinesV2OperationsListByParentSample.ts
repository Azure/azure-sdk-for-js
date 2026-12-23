// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migratemachineassessments";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to list AssessedMachineV2 resources by MachineAssessmentV2
 *
 * @summary list AssessedMachineV2 resources by MachineAssessmentV2
 * x-ms-original-file: 2024-03-03-preview/AssessedMachinesV2Operations_ListByParent_MaximumSet_Gen.json
 */
async function assessedMachinesV2OperationsListByParentMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "AEDD0824-BBE9-4E7C-8909-F46C68EA6BB9";
  const client = new MigrateClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.assessedMachinesV2Operations.listByParent(
    "rgmachineAssessments",
    "contosoProject",
    "assessmentName",
    {
      filter: "eabpcsewhenpdfcsjck",
      pageSize: 13,
      continuationToken: "lsuhpxtnundds",
      totalRecordCount: 28,
    },
  )) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main(): Promise<void> {
  await assessedMachinesV2OperationsListByParentMaximumSet();
}

main().catch(console.error);
