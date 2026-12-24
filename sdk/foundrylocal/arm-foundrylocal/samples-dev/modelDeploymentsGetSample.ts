// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { FoundryLocalClient } from "@azure/arm-foundrylocal";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to get a ModelDeployment
 *
 * @summary get a ModelDeployment
 * x-ms-original-file: 2026-12-01-preview/ModelDeployments_Get.json
 */
async function getAModelDeployment(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new FoundryLocalClient(credential, subscriptionId);
  const result = await client.modelDeployments.get("rg1", "edge", "phi-4-deployment");
  console.log(result);
}

async function main(): Promise<void> {
  await getAModelDeployment();
}

main().catch(console.error);
