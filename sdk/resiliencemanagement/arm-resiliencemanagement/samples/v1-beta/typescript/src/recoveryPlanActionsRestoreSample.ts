// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { AzureResilienceManagementClient } from "@azure/arm-resiliencemanagement";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to starts a restore job for the selected included recovery resources. Omitted request content selects all included resources using policy defaults. Recovery point selections and policy overrides apply only to this request and do not modify saved profiles.
 *
 * @summary starts a restore job for the selected included recovery resources. Omitted request content selects all included resources using policy defaults. Recovery point selections and policy overrides apply only to this request and do not modify saved profiles.
 * x-ms-original-file: 2026-12-31-preview/RecoveryPlanActions_Restore_MaximumSet.json
 */
async function restoreSelectedRecoveryResourcesWithRecoveryGroupAndOperationPolicies(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const client = new AzureResilienceManagementClient(credential);
  await client.recoveryPlanActions.restore(
    "sampleServiceGroupName",
    "d02c569b-7362-4815-a215-f92a17865f33",
    "samplePlanName",
    {
      body: {
        resourceFilter: {
          filterType: "Include",
          recoveryResources: [
            {
              recoveryResourceId: "12345678-9012-3456-7890-123456789012",
              recoveryPointId: "recovery-point-001",
            },
            {
              recoveryResourceId: "23456789-0123-4567-8901-234567890123",
              pointInTime: new Date("2026-12-29T08:30:00Z"),
            },
          ],
          workloadTypes: ["AzureVm"],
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
        },
        recoveryPointPolicy: {
          type: "Latest",
          backupType: ["Snapshot"],
          recoveryPointHealthStatus: "All",
        },
      },
    },
  );
}

/**
 * This sample demonstrates how to starts a restore job for the selected included recovery resources. Omitted request content selects all included resources using policy defaults. Recovery point selections and policy overrides apply only to this request and do not modify saved profiles.
 *
 * @summary starts a restore job for the selected included recovery resources. Omitted request content selects all included resources using policy defaults. Recovery point selections and policy overrides apply only to this request and do not modify saved profiles.
 * x-ms-original-file: 2026-12-31-preview/RecoveryPlanActions_Restore_MinimumSet.json
 */
async function restoreAllIncludedRecoveryResourcesUsingPolicyDefaults(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const client = new AzureResilienceManagementClient(credential);
  await client.recoveryPlanActions.restore(
    "sampleServiceGroupName",
    "d02c569b-7362-4815-a215-f92a17865f33",
    "samplePlanName",
  );
}

async function main(): Promise<void> {
  await restoreSelectedRecoveryResourcesWithRecoveryGroupAndOperationPolicies();
  await restoreAllIncludedRecoveryResourcesUsingPolicyDefaults();
}

main().catch(console.error);
