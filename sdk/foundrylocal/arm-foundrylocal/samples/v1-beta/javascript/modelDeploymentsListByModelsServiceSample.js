// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { FoundryLocalClient } = require("@azure/arm-foundrylocal");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to list ModelDeployment resources by ModelsService
 *
 * @summary list ModelDeployment resources by ModelsService
 * x-ms-original-file: 2026-12-01-preview/ModelDeployments_ListByModelsService.json
 */
async function listModelDeploymentsByModelsService() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new FoundryLocalClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.modelDeployments.listByModelsService("rg1", "edge")) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main() {
  await listModelDeploymentsByModelsService();
}

main().catch(console.error);
