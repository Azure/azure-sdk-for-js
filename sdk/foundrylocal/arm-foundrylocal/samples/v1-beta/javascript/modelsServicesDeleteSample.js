// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { FoundryLocalClient } = require("@azure/arm-foundrylocal");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to delete a ModelsService
 *
 * @summary delete a ModelsService
 * x-ms-original-file: 2026-12-01-preview/ModelsServices_Delete.json
 */
async function deleteAModelsServiceAndItsARMManagedDeployments() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new FoundryLocalClient(credential, subscriptionId);
  await client.modelsServices.delete("rg1", "edge");
}

async function main() {
  await deleteAModelsServiceAndItsARMManagedDeployments();
}

main().catch(console.error);
