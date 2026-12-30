// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MissionClient } from "@azure/arm-enclave";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to update a ServiceCatalogResource
 *
 * @summary update a ServiceCatalogResource
 * x-ms-original-file: 2026-11-01-preview/ServiceCatalog_Update.json
 */
async function serviceCatalogUpdate(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "c64f6eca-bdc5-4bc2-88d6-f8f1dc23f86c";
  const client = new MissionClient(credential, subscriptionId);
  const result = await client.serviceCatalog.update("rgopenapi", "TestMyServiceCatalog", {
    properties: {
      services: [{ serviceName: "keyVaultV2", version: "4.2" }, { serviceName: "aksV2" }],
    },
    tags: { environment: "production", updated: "true" },
  });
  console.log(result);
}

async function main(): Promise<void> {
  await serviceCatalogUpdate();
}

main().catch(console.error);
