// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migratesqlassessments";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to list SqlAssessmentV3Summary resources by SqlAssessmentV3
 *
 * @summary list SqlAssessmentV3Summary resources by SqlAssessmentV3
 * x-ms-original-file: 2024-03-03-preview/SqlAssessmentV3SummaryOperations_ListByParent_MaximumSet_Gen.json
 */
async function sqlAssessmentV3SummaryOperationsListByParentMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "C9266982-8528-4ED9-B481-C264A7164AB9";
  const client = new MigrateClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.sqlAssessmentV3SummaryOperations.listByParent(
    "rgsqlAssessments",
    "contosoProject",
    "assessmentName",
  )) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main(): Promise<void> {
  await sqlAssessmentV3SummaryOperationsListByParentMaximumSet();
}

main().catch(console.error);
