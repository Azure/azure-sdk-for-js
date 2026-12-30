// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MissionClient } from "@azure/arm-enclave";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to list ServiceCatalogResource resources by resource group
 *
 * @summary list ServiceCatalogResource resources by resource group
 * x-ms-original-file: 2026-11-01-preview/ServiceCatalog_ListByResourceGroup.json
 */
async function serviceCatalogListByResourceGroup(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "c64f6eca-bdc5-4bc2-88d6-f8f1dc23f86c";
  const client = new MissionClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.serviceCatalog.listByResourceGroup("rgopenapi")) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main(): Promise<void> {
  await serviceCatalogListByResourceGroup();
}

main().catch(console.error);
