// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { Windows365Client } from "@azure/arm-windows365serviceconnector";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to list service connector resources by resource group.
 *
 * @summary list service connector resources by resource group.
 * x-ms-original-file: 2026-11-01-preview/ServiceConnectors_ListByResourceGroup.json
 */
async function listServiceConnectorsByResourceGroup(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new Windows365Client(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.serviceConnector.listByResourceGroup("rg1")) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main(): Promise<void> {
  await listServiceConnectorsByResourceGroup();
}

main().catch(console.error);
