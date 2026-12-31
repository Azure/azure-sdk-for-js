// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FoundryLocalClient } from "@azure/arm-foundrylocal";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to list ModelsService resources by resource group
 *
 * @summary list ModelsService resources by resource group
 * x-ms-original-file: 2026-12-01-preview/ModelsServices_ListByResourceGroup.json
 */
async function listModelsServicesByResourceGroup(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new FoundryLocalClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.modelsServices.listByResourceGroup("rg1")) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main(): Promise<void> {
  await listModelsServicesByResourceGroup();
}

main().catch(console.error);
