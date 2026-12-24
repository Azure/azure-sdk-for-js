// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { FoundryLocalClient } = require("@azure/arm-foundrylocal");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to get a ModelsService
 *
 * @summary get a ModelsService
 * x-ms-original-file: 2026-12-01-preview/ModelsServices_Get.json
 */
async function getAModelsService() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new FoundryLocalClient(credential, subscriptionId);
  const result = await client.modelsServices.get("rg1", "edge");
  console.log(result);
}

async function main() {
  await getAModelsService();
}

main().catch(console.error);
