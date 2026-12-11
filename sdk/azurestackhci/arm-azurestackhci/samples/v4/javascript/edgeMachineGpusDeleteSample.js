// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { AzureStackHCIClient } = require("@azure/arm-azurestackhci");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to delete a EdgeMachineGpu
 *
 * @summary delete a EdgeMachineGpu
 * x-ms-original-file: 2027-01-01/EdgeMachineGpus_Delete_MaximumSet_Gen.json
 */
async function edgeMachineGpusDelete() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "fd3c3665-1729-4b7b-9a38-238e83b0f98b";
  const client = new AzureStackHCIClient(credential, subscriptionId);
  await client.edgeMachineGpus.delete("test-rg", "EdgeMachine01", "gpu-001");
}

async function main() {
  await edgeMachineGpusDelete();
}

main().catch(console.error);
