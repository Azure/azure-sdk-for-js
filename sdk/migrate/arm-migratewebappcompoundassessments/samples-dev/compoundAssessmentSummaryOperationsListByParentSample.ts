// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migratewebappcompoundassessments";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to list WebAppCompoundAssessmentSummary resources by CompoundAssessment
 *
 * @summary list WebAppCompoundAssessmentSummary resources by CompoundAssessment
 * x-ms-original-file: 2024-03-03-preview/CompoundAssessmentSummaryOperations_ListByParent_MaximumSet_Gen.json
 */
async function compoundAssessmentSummaryOperationsListByParent(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "6898488D-BBF0-40FC-A5E3-3DF2C00C5F21";
  const client = new MigrateClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.compoundAssessmentSummaryOperations.listByParent(
    "rgwebAppCompoundAssessments",
    "contosoProject",
    "assessmentName",
  )) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main(): Promise<void> {
  await compoundAssessmentSummaryOperationsListByParent();
}

main().catch(console.error);
