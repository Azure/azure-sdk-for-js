// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { AzureResilienceManagementClient } = require("@azure/arm-resiliencemanagement");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to get a RecoveryJob
 *
 * @summary get a RecoveryJob
 * x-ms-original-file: 2026-12-31-preview/RecoveryJobs_Get_MaximumSet_Gen.json
 */
async function recoveryJobsGetMaximumSet() {
  const credential = new DefaultAzureCredential();
  const client = new AzureResilienceManagementClient(credential);
  const result = await client.recoveryJobs.get(
    "sampleServiceGroupName",
    "samplePlanName",
    "c56888ef-9ced-4001-a6d4-7145a0309bdb",
  );
  console.log(result);
}

/**
 * This sample demonstrates how to get a RecoveryJob
 *
 * @summary get a RecoveryJob
 * x-ms-original-file: 2026-12-31-preview/RecoveryJobs_Get_RestoreReadinessFailures.json
 */
async function getRestoreValidationJobAndTaskFailuresWithNestedBackendErrors() {
  const credential = new DefaultAzureCredential();
  const client = new AzureResilienceManagementClient(credential);
  const result = await client.recoveryJobs.get(
    "sampleServiceGroupName",
    "samplePlanName",
    "c56888ef-9ced-4001-a6d4-7145a0309bdb",
  );
  console.log(result);
}

async function main() {
  await recoveryJobsGetMaximumSet();
  await getRestoreValidationJobAndTaskFailuresWithNestedBackendErrors();
}

main().catch(console.error);
