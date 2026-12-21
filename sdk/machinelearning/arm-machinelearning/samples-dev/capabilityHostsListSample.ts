// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { AzureMachineLearningServicesManagementClient } from "@azure/arm-machinelearning";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to lists the capability hosts associated with the specified workspace.
 *
 * @summary lists the capability hosts associated with the specified workspace.
 * x-ms-original-file: 2026-11-01/CapabilityHost/list.json
 */
async function listCapabilityHostsInTheWorkspace(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-1111-2222-3333-444444444444";
  const client = new AzureMachineLearningServicesManagementClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.capabilityHosts.list("test-rg", "my-aml-workspace")) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main(): Promise<void> {
  await listCapabilityHostsInTheWorkspace();
}

main().catch(console.error);
