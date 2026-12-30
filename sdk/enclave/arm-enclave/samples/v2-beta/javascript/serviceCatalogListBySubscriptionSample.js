// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { MissionClient } = require("@azure/arm-enclave");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to list ServiceCatalogResource resources by subscription ID
 *
 * @summary list ServiceCatalogResource resources by subscription ID
 * x-ms-original-file: 2026-11-01-preview/ServiceCatalog_ListBySubscription.json
 */
async function serviceCatalogListBySubscription() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "c64f6eca-bdc5-4bc2-88d6-f8f1dc23f86c";
  const client = new MissionClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.serviceCatalog.listBySubscription()) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main() {
  await serviceCatalogListBySubscription();
}

main().catch(console.error);
