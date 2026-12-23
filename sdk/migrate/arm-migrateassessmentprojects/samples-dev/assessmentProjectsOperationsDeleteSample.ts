// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migrateassessmentprojects";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to delete a AssessmentProject
 *
 * @summary delete a AssessmentProject
 * x-ms-original-file: 2024-03-03-preview/AssessmentProjectsOperations_Delete_MaximumSet_Gen.json
 */
async function assessmentProjectsOperationsDelete(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "A926B99C-7F4C-4556-871E-20CB8C6ADB56";
  const client = new MigrateClient(credential, subscriptionId);
  await client.assessmentProjectsOperations.delete("rgmigrate", "zqrsyncwahgydqvwuchkfd");
}

async function main(): Promise<void> {
  await assessmentProjectsOperationsDelete();
}

main().catch(console.error);
