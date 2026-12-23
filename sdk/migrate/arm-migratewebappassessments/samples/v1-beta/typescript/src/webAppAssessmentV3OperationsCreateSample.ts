// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migratewebappassessments";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to create a WebAppAssessmentV3
 *
 * @summary create a WebAppAssessmentV3
 * x-ms-original-file: 2024-03-03-preview/WebAppAssessmentV3Operations_Create_MaximumSet_Gen.json
 */
async function webAppAssessmentV3OperationsCreateMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "6FFBFE40-C0E1-4FEB-A649-3AC225AB98F0";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.webAppAssessmentV3Operations.create(
    "rgwebAppAssessments",
    "contosoProject",
    "assessmentName",
    {
      properties: {
        scope: {
          scopeType: "ServerGroupId",
          serverGroupId: "sxwigkygd",
          azureResourceGraphQuery: "mjonozzzflcglhdb",
        },
        settings: {
          azureLocation: "khzvggbrcnpkzrqdtvvyytc",
          currency: "Unknown",
          scalingFactor: 6,
          discountPercentage: 12,
          sizingCriterion: "PerformanceBased",
          performanceData: {
            percentile: "Unknown",
            timeRange: "Day",
            perfDataStartTime: new Date("2025-02-21T06:18:34.789Z"),
            perfDataEndTime: new Date("2025-02-21T06:18:34.789Z"),
          },
          savingsSettings: { savingsOptions: "None", azureOfferCode: "Unknown" },
          billingSettings: { licensingProgram: "Retail", subscriptionId: "lakvxkjeqpajer" },
          environmentType: "Production",
          appSvcNativeSettings: { isolationRequired: true },
          appSvcContainerSettings: { isolationRequired: true },
          azureSecurityOfferingType: "NO",
        },
        details: {},
        fallbackMachineAssessmentArmId: "gfjcubgnh",
      },
    },
  );
  console.log(result);
}

async function main(): Promise<void> {
  await webAppAssessmentV3OperationsCreateMaximumSet();
}

main().catch(console.error);
