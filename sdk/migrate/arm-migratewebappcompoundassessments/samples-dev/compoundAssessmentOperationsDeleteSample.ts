// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migratewebappcompoundassessments";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to delete a CompoundAssessment
 *
 * @summary delete a CompoundAssessment
 * x-ms-original-file: 2024-03-03-preview/CompoundAssessmentOperations_Delete_MaximumSet_Gen.json
 */
async function compoundAssessmentOperationsDelete(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "6898488D-BBF0-40FC-A5E3-3DF2C00C5F21";
  const client = new MigrateClient(credential, subscriptionId);
  await client.compoundAssessmentOperations.delete(
    "rgwebAppCompoundAssessments",
    "contosoProject",
    "assessmentName",
  );
}

async function main(): Promise<void> {
  await compoundAssessmentOperationsDelete();
}

main().catch(console.error);
