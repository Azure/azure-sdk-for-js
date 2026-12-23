// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migratesqlassessments";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to create a SqlAssessmentV3
 *
 * @summary create a SqlAssessmentV3
 * x-ms-original-file: 2024-03-03-preview/SqlAssessmentV3Operations_Create_MaximumSet_Gen.json
 */
async function sqlAssessmentV3OperationsCreateMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "C9266982-8528-4ED9-B481-C264A7164AB9";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.sqlAssessmentV3Operations.create(
    "rgsqlAssessments",
    "contosoProject",
    "assessmentName",
    {
      properties: {
        scope: {
          scopeType: "ServerGroupId",
          serverGroupId: "ppxcjyrxfmpm",
          azureResourceGraphQuery: "ddqs",
        },
        settings: {
          azureLocation: "vtpazagckatiezkiwol",
          currency: "Unknown",
          scalingFactor: 27,
          discountPercentage: 8,
          sizingCriterion: "PerformanceBased",
          performanceData: {
            percentile: "Unknown",
            timeRange: "Day",
            perfDataStartTime: new Date("2025-02-21T05:15:28.133Z"),
            perfDataEndTime: new Date("2025-02-21T05:15:28.133Z"),
          },
          savingsSettings: { savingsOptions: "None", azureOfferCode: "Unknown" },
          billingSettings: { licensingProgram: "Retail", subscriptionId: "sp" },
          environmentType: "Production",
          osLicense: "Unknown",
          entityUptime: { daysPerMonth: 2, hoursPerDay: 28 },
          preferredTargets: ["Unknown"],
          azureSqlManagedInstanceSettings: {
            azureSqlServiceTier: "SqlService_Unknown",
            azureSqlInstanceType: "Unknown",
          },
          azureSqlDatabaseSettings: {
            azureSqlServiceTier: "SqlService_Unknown",
            azureSqlDataBaseType: "Unknown",
            azureSqlComputeTier: "Unknown",
            azureSqlPurchaseModel: "Unknown",
          },
          azureSqlVmSettings: { instanceSeries: ["Unknown"] },
          multiSubnetIntent: "None",
          asyncCommitModeIntent: "None",
          isInternetAccessAvailable: true,
          disasterRecoveryLocation: "Unknown",
          enableHadrAssessment: true,
          azureSecurityOfferingType: "NO",
          sqlServerLicense: "Unknown",
        },
        details: {},
        fallbackMachineAssessmentArmId: "jfwkifsuigza",
      },
    },
  );
  console.log(result);
}

async function main(): Promise<void> {
  await sqlAssessmentV3OperationsCreateMaximumSet();
}

main().catch(console.error);
