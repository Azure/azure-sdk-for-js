// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migratesqlassessments";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to get a SqlAssessmentV3Summary
 *
 * @summary get a SqlAssessmentV3Summary
 * x-ms-original-file: 2024-03-03-preview/SqlAssessmentV3SummaryOperations_Get_MaximumSet_Gen.json
 */
async function sqlAssessmentV3SummaryOperationsGetMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "C9266982-8528-4ED9-B481-C264A7164AB9";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.sqlAssessmentV3SummaryOperations.get(
    "rgsqlAssessments",
    "contosoProject",
    "assessmentName",
    "PaaSPreferred",
  );
  console.log(result);
}

async function main(): Promise<void> {
  await sqlAssessmentV3SummaryOperationsGetMaximumSet();
}

main().catch(console.error);
