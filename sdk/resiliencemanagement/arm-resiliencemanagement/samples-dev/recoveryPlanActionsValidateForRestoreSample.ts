// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { AzureResilienceManagementClient } from "@azure/arm-resiliencemanagement";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to starts a job to validate restore readiness for the selected included recovery resources. Returns a job acknowledgement, not qualification results. Readiness failures are reported through the job, task, and job resource error details. Omitted request content selects all included resources using policy defaults; request overrides do not modify saved profiles.
 *
 * @summary starts a job to validate restore readiness for the selected included recovery resources. Returns a job acknowledgement, not qualification results. Readiness failures are reported through the job, task, and job resource error details. Omitted request content selects all included resources using policy defaults; request overrides do not modify saved profiles.
 * x-ms-original-file: 2026-12-30-preview/RecoveryPlanActions_ValidateForRestore_ExcludeResources.json
 */
async function validateRestoreReadinessExcludingSelectedResourcesAndRecoveryGroups(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const client = new AzureResilienceManagementClient(credential);
  await client.recoveryPlanActions.validateForRestore(
    "sampleServiceGroupName",
    "d02c569b-7362-4815-a215-f92a17865f33",
    "samplePlanName",
    {
      body: {
        resourceFilter: {
          filterType: "Exclude",
          recoveryResources: [{ recoveryResourceId: "12345678-9012-3456-7890-123456789012" }],
          workloadTypes: ["AzureFileShare"],
          recoveryGroups: [{ recoveryGroupId: "82647166-048a-4914-9b48-90514eb8de4e" }],
        },
      },
    },
  );
}

/**
 * This sample demonstrates how to starts a job to validate restore readiness for the selected included recovery resources. Returns a job acknowledgement, not qualification results. Readiness failures are reported through the job, task, and job resource error details. Omitted request content selects all included resources using policy defaults; request overrides do not modify saved profiles.
 *
 * @summary starts a job to validate restore readiness for the selected included recovery resources. Returns a job acknowledgement, not qualification results. Readiness failures are reported through the job, task, and job resource error details. Omitted request content selects all included resources using policy defaults; request overrides do not modify saved profiles.
 * x-ms-original-file: 2026-12-30-preview/RecoveryPlanActions_ValidateForRestore_MaximumSet.json
 */
async function validateRestoreReadinessWithResourceSelectionsAndRecoveryGroupPolicies(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const client = new AzureResilienceManagementClient(credential);
  await client.recoveryPlanActions.validateForRestore(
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
                type: "Latest",
                backupType: ["Snapshot"],
                recoveryPointHealthStatus: "HealthyAndUnknown",
              },
            },
          ],
        },
        recoveryPointPolicy: {
          type: "Random",
          startTime: new Date("2026-12-20T00:00:00Z"),
          endTime: new Date("2026-12-27T00:00:00Z"),
          backupType: ["Snapshot"],
          recoveryPointHealthStatus: "HealthyOnly",
        },
      },
    },
  );
}

/**
 * This sample demonstrates how to starts a job to validate restore readiness for the selected included recovery resources. Returns a job acknowledgement, not qualification results. Readiness failures are reported through the job, task, and job resource error details. Omitted request content selects all included resources using policy defaults; request overrides do not modify saved profiles.
 *
 * @summary starts a job to validate restore readiness for the selected included recovery resources. Returns a job acknowledgement, not qualification results. Readiness failures are reported through the job, task, and job resource error details. Omitted request content selects all included resources using policy defaults; request overrides do not modify saved profiles.
 * x-ms-original-file: 2026-12-30-preview/RecoveryPlanActions_ValidateForRestore_MinimumSet.json
 */
async function validateRestoreReadinessForAllIncludedRecoveryResources(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const client = new AzureResilienceManagementClient(credential);
  await client.recoveryPlanActions.validateForRestore(
    "sampleServiceGroupName",
    "d02c569b-7362-4815-a215-f92a17865f33",
    "samplePlanName",
  );
}

async function main(): Promise<void> {
  await validateRestoreReadinessExcludingSelectedResourcesAndRecoveryGroups();
  await validateRestoreReadinessWithResourceSelectionsAndRecoveryGroupPolicies();
  await validateRestoreReadinessForAllIncludedRecoveryResources();
}

main().catch(console.error);
