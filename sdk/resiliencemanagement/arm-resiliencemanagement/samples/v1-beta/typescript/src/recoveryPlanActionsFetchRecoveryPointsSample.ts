// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { AzureResilienceManagementClient } from "@azure/arm-resiliencemanagement";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to fetches the recovery point selected for each selected recovery resource using the effective recovery point policy. Request policy overrides apply only to this request and do not modify saved profiles. The final result of the long-running operation contains the selected recovery points.
 *
 * @summary fetches the recovery point selected for each selected recovery resource using the effective recovery point policy. Request policy overrides apply only to this request and do not modify saved profiles. The final result of the long-running operation contains the selected recovery points.
 * x-ms-original-file: 2026-12-31-preview/RecoveryPlanActions_FetchRecoveryPoints_MaximumSet.json
 */
async function fetchRecoveryPointsWithPlanRecoveryGroupAndRecoveryResourcePolicyOverrides(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const client = new AzureResilienceManagementClient(credential);
  await client.recoveryPlanActions.fetchRecoveryPoints(
    "sampleServiceGroupName",
    "d02c569b-7362-4815-a215-f92a17865f33",
    "samplePlanName",
    {
      body: {
        recoveryPointPolicy: {
          type: "Latest",
          backupType: ["Snapshot"],
          recoveryPointHealthStatus: "HealthyAndUnknown",
        },
        recoveryGroups: [
          {
            recoveryGroupId: "82647166-048a-4914-9b48-90514eb8de4e",
            recoveryPointPolicy: {
              type: "Random",
              lookbackDuration: "P7D",
              backupType: ["Snapshot"],
              recoveryPointHealthStatus: "HealthyOnly",
            },
          },
        ],
        recoveryResources: [
          {
            recoveryResourceIds: ["23456789-0123-4567-8901-234567890123"],
            recoveryPointPolicy: { type: "Latest", backupType: ["FullDifferential"] },
          },
        ],
      },
    },
  );
}

/**
 * This sample demonstrates how to fetches the recovery point selected for each selected recovery resource using the effective recovery point policy. Request policy overrides apply only to this request and do not modify saved profiles. The final result of the long-running operation contains the selected recovery points.
 *
 * @summary fetches the recovery point selected for each selected recovery resource using the effective recovery point policy. Request policy overrides apply only to this request and do not modify saved profiles. The final result of the long-running operation contains the selected recovery points.
 * x-ms-original-file: 2026-12-31-preview/RecoveryPlanActions_FetchRecoveryPoints_MinimumSet.json
 */
async function fetchRecoveryPointsForAllIncludedRecoveryResourcesUsingPolicyDefaults(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const client = new AzureResilienceManagementClient(credential);
  await client.recoveryPlanActions.fetchRecoveryPoints(
    "sampleServiceGroupName",
    "d02c569b-7362-4815-a215-f92a17865f33",
    "samplePlanName",
  );
}

async function main(): Promise<void> {
  await fetchRecoveryPointsWithPlanRecoveryGroupAndRecoveryResourcePolicyOverrides();
  await fetchRecoveryPointsForAllIncludedRecoveryResourcesUsingPolicyDefaults();
}

main().catch(console.error);
