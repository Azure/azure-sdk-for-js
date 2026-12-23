// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migrateassessmentprojects";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to list AssessmentProject resources by subscription ID
 *
 * @summary list AssessmentProject resources by subscription ID
 * x-ms-original-file: 2024-03-03-preview/AssessmentProjectsOperations_ListBySubscription_MaximumSet_Gen.json
 */
async function assessmentProjectsOperationsListBySubscription(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "4bd2aa0f-2bd2-4d67-91a8-5a4533d58600";
  const client = new MigrateClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.assessmentProjectsOperations.listBySubscription()) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main(): Promise<void> {
  await assessmentProjectsOperationsListBySubscription();
}

main().catch(console.error);
