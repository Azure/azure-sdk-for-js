// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { FoundryLocalClient } = require("@azure/arm-foundrylocal");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to list ModelsService resources by subscription ID
 *
 * @summary list ModelsService resources by subscription ID
 * x-ms-original-file: 2026-12-01-preview/ModelsServices_ListBySubscription.json
 */
async function listModelsServicesBySubscription() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new FoundryLocalClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.modelsServices.listBySubscription()) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main() {
  await listModelsServicesBySubscription();
}

main().catch(console.error);
