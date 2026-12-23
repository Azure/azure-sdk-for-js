// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migratewebappcompoundassessments";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to list CompoundAssessment resources by AssessmentProject
 *
 * @summary list CompoundAssessment resources by AssessmentProject
 * x-ms-original-file: 2024-03-03-preview/CompoundAssessmentOperations_ListByParent_MaximumSet_Gen.json
 */
async function compoundAssessmentOperationsListByParent(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "6898488D-BBF0-40FC-A5E3-3DF2C00C5F21";
  const client = new MigrateClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.compoundAssessmentOperations.listByParent(
    "rgwebAppCompoundAssessments",
    "contosoProject",
  )) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main(): Promise<void> {
  await compoundAssessmentOperationsListByParent();
}

main().catch(console.error);
