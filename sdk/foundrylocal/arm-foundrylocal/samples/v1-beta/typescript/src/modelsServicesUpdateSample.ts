// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FoundryLocalClient } from "@azure/arm-foundrylocal";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to update a ModelsService
 *
 * @summary update a ModelsService
 * x-ms-original-file: 2026-12-01-preview/ModelsServices_Update.json
 */
async function updateAModelsServiceDisplayName(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new FoundryLocalClient(credential, subscriptionId);
  const result = await client.modelsServices.update("rg1", "edge", {
    properties: { displayName: "Production models" },
  });
  console.log(result);
}

/**
 * This sample demonstrates how to update a ModelsService
 *
 * @summary update a ModelsService
 * x-ms-original-file: 2026-12-01-preview/ModelsServices_Update_Full.json
 */
async function updateModelsServiceTagsAndDisplayName(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new FoundryLocalClient(credential, subscriptionId);
  const result = await client.modelsServices.update("rg1", "edge", {
    tags: { environment: "production" },
    properties: { displayName: "Production models" },
  });
  console.log(result);
}

/**
 * This sample demonstrates how to update a ModelsService
 *
 * @summary update a ModelsService
 * x-ms-original-file: 2026-12-01-preview/ModelsServices_Update_Tags.json
 */
async function updateModelsServiceTags(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new FoundryLocalClient(credential, subscriptionId);
  const result = await client.modelsServices.update("rg1", "edge", {
    tags: { environment: "production" },
  });
  console.log(result);
}

async function main(): Promise<void> {
  await updateAModelsServiceDisplayName();
  await updateModelsServiceTagsAndDisplayName();
  await updateModelsServiceTags();
}

main().catch(console.error);
