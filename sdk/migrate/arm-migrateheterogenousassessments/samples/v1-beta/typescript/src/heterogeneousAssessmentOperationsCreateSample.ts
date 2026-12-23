// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migrateheterogenousassessments";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to create a HeterogeneousAssessment
 *
 * @summary create a HeterogeneousAssessment
 * x-ms-original-file: 2024-03-03-preview/HeterogeneousAssessmentOperations_Create_MaximumSet_Gen.json
 */
async function heterogeneousAssessmentOperationsCreate(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "EC3B3DC9-A26C-468D-B5F2-9C775E8BBA5F";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.heterogeneousAssessmentOperations.create(
    "rgheterogeneousAssessments",
    "contosoProject",
    "assessmentName",
    { properties: { assessmentArmIds: ["gartykxgfvqccfs"] } },
  );
  console.log(result);
}

async function main(): Promise<void> {
  await heterogeneousAssessmentOperationsCreate();
}

main().catch(console.error);
