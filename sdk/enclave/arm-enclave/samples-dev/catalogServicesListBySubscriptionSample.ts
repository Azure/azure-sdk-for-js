// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MissionClient } from "@azure/arm-enclave";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to lists the services that can be added to a service catalog. Returns the services offered in this cloud; the list doesn't depend on the calling subscription.
 *
 * @summary lists the services that can be added to a service catalog. Returns the services offered in this cloud; the list doesn't depend on the calling subscription.
 * x-ms-original-file: 2026-11-01-preview/CatalogServices_ListBySubscription.json
 */
async function catalogServicesListBySubscription(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "c64f6eca-bdc5-4bc2-88d6-f8f1dc23f86c";
  const client = new MissionClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.catalogServices.listBySubscription()) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main(): Promise<void> {
  await catalogServicesListBySubscription();
}

main().catch(console.error);
