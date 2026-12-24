// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { FoundryLocalClient } = require("@azure/arm-foundrylocal");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to get a ModelDeployment
 *
 * @summary get a ModelDeployment
 * x-ms-original-file: 2026-12-01-preview/ModelDeployments_Get.json
 */
async function getAModelDeployment() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new FoundryLocalClient(credential, subscriptionId);
  const result = await client.modelDeployments.get("rg1", "edge", "phi-4-deployment");
  console.log(result);
}

async function main() {
  await getAModelDeployment();
}

main().catch(console.error);
