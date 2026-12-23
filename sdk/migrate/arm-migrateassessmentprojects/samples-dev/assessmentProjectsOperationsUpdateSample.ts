// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migrateassessmentprojects";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to update a AssessmentProject
 *
 * @summary update a AssessmentProject
 * x-ms-original-file: 2024-03-03-preview/AssessmentProjectsOperations_Update_MaximumSet_Gen.json
 */
async function assessmentProjectsOperationsUpdate(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "4bd2aa0f-2bd2-4d67-91a8-5a4533d58600";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.assessmentProjectsOperations.update(
    "sakanwar",
    "sakanwar1204project",
    {
      tags: { "Migrate Project": "sakanwar-PE-SEA" },
      properties: {
        assessmentSolutionId:
          "/subscriptions/4bd2aa0f-2bd2-4d67-91a8-5a4533d58600/resourceGroups/sakanwar/providers/Microsoft.Storage/storageAccounts/sakanwar1204usa",
        projectStatus: "Active",
        publicNetworkAccess: "Disabled",
        customerStorageAccountArmId:
          "/subscriptions/4bd2aa0f-2bd2-4d67-91a8-5a4533d58600/resourceGroups/sakanwar/providers/Microsoft.Storage/storageAccounts/sakanwar1204usa",
      },
    },
  );
  console.log(result);
}

async function main(): Promise<void> {
  await assessmentProjectsOperationsUpdate();
}

main().catch(console.error);
