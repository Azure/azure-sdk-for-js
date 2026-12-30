// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { MissionClient } = require("@azure/arm-enclave");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to gets a service that can be added to a service catalog.
 *
 * @summary gets a service that can be added to a service catalog.
 * x-ms-original-file: 2026-11-01-preview/CatalogServices_Get.json
 */
async function catalogServicesGet() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "c64f6eca-bdc5-4bc2-88d6-f8f1dc23f86c";
  const client = new MissionClient(credential, subscriptionId);
  const result = await client.catalogServices.get("keyVaultV2");
  console.log(result);
}

async function main() {
  await catalogServicesGet();
}

main().catch(console.error);
