// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { AzureStackHCIClient } = require("@azure/arm-azurestackhci");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to list EdgeMachineGpuJob resources by EdgeMachineGpu.
 *
 * @summary list EdgeMachineGpuJob resources by EdgeMachineGpu.
 * x-ms-original-file: 2027-01-01/EdgeMachineGpuJobs_List_MaximumSet_Gen.json
 */
async function edgeMachineGpuJobsListMaximumSetGen() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "fd3c3665-1729-4b7b-9a38-238e83b0f98b";
  const client = new AzureStackHCIClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.edgeMachineGpuJobs.list(
    "ArcInstance-rg",
    "machine1",
    "default",
  )) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main() {
  await edgeMachineGpuJobsListMaximumSetGen();
}

main().catch(console.error);
