// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { MissionClient } = require("@azure/arm-enclave");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to delete a ServiceCatalogResource
 *
 * @summary delete a ServiceCatalogResource
 * x-ms-original-file: 2026-11-01-preview/ServiceCatalog_Delete.json
 */
async function serviceCatalogDelete() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "c64f6eca-bdc5-4bc2-88d6-f8f1dc23f86c";
  const client = new MissionClient(credential, subscriptionId);
  await client.serviceCatalog.delete("rgopenapi", "TestMyServiceCatalog");
}

async function main() {
  await serviceCatalogDelete();
}

main().catch(console.error);
