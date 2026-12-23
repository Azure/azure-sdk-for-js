// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migratewebappcompoundassessments";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to create a CompoundAssessment
 *
 * @summary create a CompoundAssessment
 * x-ms-original-file: 2024-03-03-preview/CompoundAssessmentOperations_Create_MaximumSet_Gen.json
 */
async function compoundAssessmentOperationsCreate(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "6898488D-BBF0-40FC-A5E3-3DF2C00C5F21";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.compoundAssessmentOperations.create(
    "rgwebAppCompoundAssessments",
    "contosoProject",
    "assessmentName",
    {
      properties: {
        targetAssessmentArmIds: {
          azureAppService:
            "/subscriptions/6898488D-BBF0-40FC-A5E3-3DF2C00C5F21/resourceGroups/rgwebAppCompoundAssessments/providers/Microsoft.Migrate/assessmentprojects/contosoProject/webAppAssessments/nameOfAssessment",
          azureAppServiceContainer:
            "/subscriptions/6898488D-BBF0-40FC-A5E3-3DF2C00C5F21/resourceGroups/rgwebAppCompoundAssessments/providers/Microsoft.Migrate/assessmentprojects/contosoProject/webAppAssessments/nameOfAssessment",
          aks: "/subscriptions/6898488D-BBF0-40FC-A5E3-3DF2C00C5F21/resourceGroups/rgwebAppCompoundAssessments/providers/Microsoft.Migrate/assessmentprojects/contosoProject/aksAssessments/nameOfAssessment",
        },
        fallbackMachineAssessmentArmId:
          "/subscriptions/6898488D-BBF0-40FC-A5E3-3DF2C00C5F21/resourceGroups/rgwebAppCompoundAssessments/providers/Microsoft.Migrate/assessmentprojects/contosoProject/assessments/nameOfAssessment",
      },
    },
  );
  console.log(result);
}

async function main(): Promise<void> {
  await compoundAssessmentOperationsCreate();
}

main().catch(console.error);
