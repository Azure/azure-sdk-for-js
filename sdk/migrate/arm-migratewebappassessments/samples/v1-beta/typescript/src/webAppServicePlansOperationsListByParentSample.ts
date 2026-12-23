// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migratewebappassessments";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to list WebAppServicePlanV3 resources by WebAppAssessmentV3
 *
 * @summary list WebAppServicePlanV3 resources by WebAppAssessmentV3
 * x-ms-original-file: 2024-03-03-preview/WebAppServicePlansOperations_ListByParent_MaximumSet_Gen.json
 */
async function webAppServicePlansOperationsListByParentMaximumSet(): Promise<void> {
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

async function main(): Promise<void> {
  await webAppServicePlansOperationsListByParentMaximumSet();
}

main().catch(console.error);
