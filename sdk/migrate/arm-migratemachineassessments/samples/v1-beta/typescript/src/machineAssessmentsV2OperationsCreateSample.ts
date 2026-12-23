// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migratemachineassessments";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to create a MachineAssessmentV2
 *
 * @summary create a MachineAssessmentV2
 * x-ms-original-file: 2024-03-03-preview/MachineAssessmentsV2Operations_Create_MaximumSet_Gen.json
 */
async function machineAssessmentsV2OperationsCreateMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "AEDD0824-BBE9-4E7C-8909-F46C68EA6BB9";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.machineAssessmentsV2Operations.create(
    "rgmachineAssessments",
    "contosoProject",
    "assessmentName",
    {
      properties: {
        scope: {
          scopeType: "ServerGroupId",
          serverGroupId: "f",
          azureResourceGraphQuery: "hfhwuqalmenpcttboxvo",
        },
        settings: {
          azureLocation: "rsequlcso",
          currency: "Unknown",
          scalingFactor: 9,
          discountPercentage: 5,
          sizingCriterion: "PerformanceBased",
          performanceData: {
            percentile: "Unknown",
            timeRange: "Day",
            perfDataStartTime: new Date("2025-02-21T05:47:51.336Z"),
            perfDataEndTime: new Date("2025-02-21T05:47:51.336Z"),
          },
          savingsSettings: { savingsOptions: "None", azureOfferCode: "Unknown" },
          billingSettings: { licensingProgram: "Retail", subscriptionId: "lee" },
          environmentType: "Production",
          azureSecurityOfferingType: "NO",
          azureDiskTypes: ["Unknown"],
          azurePricingTier: "Standard",
          azureStorageRedundancy: "Unknown",
          azureHybridUseBenefit: "Unknown",
          linuxAzureHybridUseBenefit: "Unknown",
          azureVmFamilies: ["Unknown"],
          vmUptime: { daysPerMonth: 9, hoursPerDay: 10 },
          azureVmSecurityOptions: ["TVM"],
        },
        details: {},
      },
    },
  );
  console.log(result);
}

async function main(): Promise<void> {
  await machineAssessmentsV2OperationsCreateMaximumSet();
}

main().catch(console.error);
