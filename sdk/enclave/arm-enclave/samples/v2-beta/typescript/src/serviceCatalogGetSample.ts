// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MissionClient } from "@azure/arm-enclave";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to get a ServiceCatalogResource
 *
 * @summary get a ServiceCatalogResource
 * x-ms-original-file: 2026-11-01-preview/ServiceCatalog_Get.json
 */
async function serviceCatalogGet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "c64f6eca-bdc5-4bc2-88d6-f8f1dc23f86c";
  const client = new MissionClient(credential, subscriptionId);
  const result = await client.serviceCatalog.get("rgopenapi", "TestMyServiceCatalog");
  console.log(result);
}

async function main(): Promise<void> {
  await serviceCatalogGet();
}

main().catch(console.error);
