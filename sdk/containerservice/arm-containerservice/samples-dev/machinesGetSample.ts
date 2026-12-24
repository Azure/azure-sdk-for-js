// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { ContainerServiceClient } from "@azure/arm-containerservice";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to get a specific machine in the specified agent pool.
 *
 * @summary get a specific machine in the specified agent pool.
 * x-ms-original-file: 2026-10-02-preview/MachineGet.json
 */
async function getAMachineInAnAgentPoolsByManagedCluster(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new ContainerServiceClient(credential, subscriptionId);
  const result = await client.machines.get(
    "rg1",
    "clustername1",
    "agentpool1",
    "aks-nodepool1-42263519-vmss00000t",
  );
  console.log(result);
}

/**
 * This sample demonstrates how to get a specific machine in the specified agent pool.
 *
 * @summary get a specific machine in the specified agent pool.
 * x-ms-original-file: 2026-10-02-preview/MachineGet_FlexNode.json
 */
async function getAFlexNodeMachine(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new ContainerServiceClient(credential, subscriptionId);
  const result = await client.machines.get("rg1", "clustername1", "flexnode1", "flexnode-machine1");
  console.log(result);
}

async function main(): Promise<void> {
  await getAMachineInAnAgentPoolsByManagedCluster();
  await getAFlexNodeMachine();
}

main().catch(console.error);
