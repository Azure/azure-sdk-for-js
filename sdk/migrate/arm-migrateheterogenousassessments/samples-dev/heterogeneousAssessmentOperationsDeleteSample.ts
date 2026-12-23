// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migrateheterogenousassessments";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to delete a HeterogeneousAssessment
 *
 * @summary delete a HeterogeneousAssessment
 * x-ms-original-file: 2024-03-03-preview/HeterogeneousAssessmentOperations_Delete_MaximumSet_Gen.json
 */
async function heterogeneousAssessmentOperationsDelete(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "EC3B3DC9-A26C-468D-B5F2-9C775E8BBA5F";
  const client = new MigrateClient(credential, subscriptionId);
  await client.heterogeneousAssessmentOperations.delete(
    "rgheterogeneousAssessments",
    "contosoProject",
    "assessmentName",
  );
}

async function main(): Promise<void> {
  await heterogeneousAssessmentOperationsDelete();
}

main().catch(console.error);
