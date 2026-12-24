// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FoundryLocalClient } from "@azure/arm-foundrylocal";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to get a ModelsService
 *
 * @summary get a ModelsService
 * x-ms-original-file: 2026-12-01-preview/ModelsServices_Get.json
 */
async function getAModelsService(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new FoundryLocalClient(credential, subscriptionId);
  const result = await client.modelsServices.get("rg1", "edge");
  console.log(result);
}

async function main(): Promise<void> {
  await getAModelsService();
}

main().catch(console.error);
