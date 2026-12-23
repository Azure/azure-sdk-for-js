// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migratebusinesscases";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to create a BusinessCase
 *
 * @summary create a BusinessCase
 * x-ms-original-file: 2024-03-03-preview/BusinessCaseOperations_Create_MaximumSet_Gen.json
 */
async function businessCaseOperationsCreateMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "ADC896AD-6A38-454E-9A62-AFC618F5F4BC";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.businessCaseOperations.create(
    "rgbusinessCases",
    "MyMigrateProject",
    "MyBusinessCase",
    {
      properties: {
        settings: {
          azureSettings: {
            targetLocation: "hpocokeckktxpzilk",
            discountPercentage: 48,
            currency: "Unknown",
            businessCaseType: "Unknown",
            workloadDiscoverySource: "Unknown",
            performanceDataStartTime: new Date("2024-11-14T10:27:58.436Z"),
            performanceDataEndTime: new Date("2024-11-14T10:27:58.436Z"),
            comfortFactor: 19,
            performanceUtilizationPercentile: 93,
            perYearMigrationCompletionPercentage: [{ name: "cthxvjhedpsnbddvyghswtgp", value: 13 }],
            infrastructureGrowthRate: 79,
            wacc: 43,
            networkCostPercentage: 81,
            iaasLaborCostPercentage: 51,
            paasLaborCostPercentage: 13,
            avsLaborCostPercentage: 2,
            savingsOption: "Unknown",
          },
          onPremiseSettings: {
            computeSettings: {
              hyperthreadCoreToMemoryRatio: 26,
              price: 8,
              sqlServerLicensing: [
                { version: "Unknown", licenseCost: 28, softwareAssuranceCost: 27 },
              ],
              windowsServerLicensing: {
                licenseCost: 2,
                softwareAssuranceCost: 6,
                licensesPerCore: 21,
              },
              rhelLinuxServerLicensing: { licenseCost: 7 },
              suseLinuxServerLicensing: { licenseCost: 7 },
              virtualizationSoftwareSettings: { vMwareCloudFoundationLicenseCost: 23 },
              computeHardwareMaintenanceCost: 1,
              vmOversubscriptionRatio: 10,
              cpuOversubscriptionRatio: 10,
            },
            storageSettings: {
              maintainanceCostPercentageToAcquisitionCost: 5,
              costPerGbPerYear: 12,
            },
            networkSettings: {
              maintenanceCostPercentage: 84,
              physicalServersPerCabinet: 18,
              averageCostPerCabinet: 27,
            },
            facilitySettings: { facilitiesCostPerKwh: 1, powerUtilizationEfficiency: 25 },
            laborSettings: {
              physicalServersPerAdmin: 16,
              virtualMachinesPerAdmin: 18,
              hourlyAdminCost: 22,
            },
            securitySettings: {
              serverSecurityCostPerServerPerYear: 6,
              sqlServerSecurityCostPerServerPerYear: 10,
            },
            managementSettings: {
              hypervVirtualizationManagementSettings: {
                numberOfPhysicalCoresPerLicense: 8,
                softwareAssuranceCost: 15,
                licenseAndSupportList: [{ licenseCost: 1, licenseType: "Unknown" }],
              },
              thirdPartyManagementSettings: { licenseCost: 1, supportCost: 13 },
              otherManagementCostsSettings: {
                monitoringCostPerServerPerYear: 2,
                patchingCostPerServerPerYear: 28,
                dataProtectionCostPerServerPerYear: 4,
              },
            },
          },
          azureArcSettings: {
            azureArcState: "Disabled",
            laborCostPercentage: 46,
            managementSettings: { monitoringSettings: { logsVolumeInGB: 17, alertRulesCount: 19 } },
          },
        },
      },
    },
  );
  console.log(result);
}

async function main(): Promise<void> {
  await businessCaseOperationsCreateMaximumSet();
}

main().catch(console.error);
