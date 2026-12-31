// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FoundryLocalClient } from "@azure/arm-foundrylocal";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to delete a ModelsService
 *
 * @summary delete a ModelsService
 * x-ms-original-file: 2026-12-01-preview/ModelsServices_Delete.json
 */
async function deleteAModelsServiceAndItsARMManagedDeployments(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new FoundryLocalClient(credential, subscriptionId);
  await client.modelsServices.delete("rg1", "edge");
}

async function main(): Promise<void> {
  await deleteAModelsServiceAndItsARMManagedDeployments();
}

main().catch(console.error);
