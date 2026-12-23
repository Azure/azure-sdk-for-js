// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migratesqlassessments";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to get a SqlGraphAssessmentOptions
 *
 * @summary get a SqlGraphAssessmentOptions
 * x-ms-original-file: 2024-03-03-preview/SqlGraphAssessmentOptionsOperations_Get_MaximumSet_Gen.json
 */
async function sqlGraphAssessmentOptionsOperationsGetMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "C9266982-8528-4ED9-B481-C264A7164AB9";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.sqlGraphAssessmentOptionsOperations.get(
    "rgsqlAssessments",
    "contosoProject",
  );
  console.log(result);
}

async function main(): Promise<void> {
  await sqlGraphAssessmentOptionsOperationsGetMaximumSet();
}

main().catch(console.error);
