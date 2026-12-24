// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FoundryLocalClient } from "@azure/arm-foundrylocal";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to update a ModelDeployment
 *
 * @summary update a ModelDeployment
 * x-ms-original-file: 2026-12-01-preview/ModelDeployments_Update.json
 */
async function updateAModelDeployment(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new FoundryLocalClient(credential, subscriptionId);
  const result = await client.modelDeployments.update("rg1", "edge", "phi-4-deployment", {
    tags: { environment: "production" },
    properties: { replicas: 3 },
  });
  console.log(result);
}

async function main(): Promise<void> {
  await updateAModelDeployment();
}

main().catch(console.error);
