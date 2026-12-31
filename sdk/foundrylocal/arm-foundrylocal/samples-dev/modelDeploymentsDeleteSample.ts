// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FoundryLocalClient } from "@azure/arm-foundrylocal";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to delete a ModelDeployment
 *
 * @summary delete a ModelDeployment
 * x-ms-original-file: 2026-12-01-preview/ModelDeployments_Delete.json
 */
async function deleteAModelDeployment(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new FoundryLocalClient(credential, subscriptionId);
  await client.modelDeployments.delete("rg1", "edge", "phi-4-deployment");
}

async function main(): Promise<void> {
  await deleteAModelDeployment();
}

main().catch(console.error);
