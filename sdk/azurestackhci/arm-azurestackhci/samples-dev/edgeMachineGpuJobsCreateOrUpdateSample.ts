// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { AzureStackHCIClient } from "@azure/arm-azurestackhci";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to create or update a GPU Job on an Edge Machine GPU.
 *
 * @summary create or update a GPU Job on an Edge Machine GPU.
 * x-ms-original-file: 2027-01-01/EdgeMachineGpuJobs_CreateOrUpdate_CreatePartition.json
 */
async function edgeMachineGpuJobsCreateOrUpdateCreatePartition(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "fd3c3665-1729-4b7b-9a38-238e83b0f98b";
  const client = new AzureStackHCIClient(credential, subscriptionId);
  const result = await client.edgeMachineGpuJobs.createOrUpdate(
    "ArcInstance-rg",
    "machine1",
    "default",
    "CreatePartition",
    { properties: { jobType: "CreatePartition", deploymentMode: "Validate", partitionCount: 4 } },
  );
  console.log(result);
}

async function main(): Promise<void> {
  await edgeMachineGpuJobsCreateOrUpdateCreatePartition();
}

main().catch(console.error);
