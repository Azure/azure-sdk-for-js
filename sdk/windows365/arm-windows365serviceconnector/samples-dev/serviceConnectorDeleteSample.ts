// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { Windows365Client } from "@azure/arm-windows365serviceconnector";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to delete a service connector resource.
 *
 * @summary delete a service connector resource.
 * x-ms-original-file: 2026-11-01-preview/ServiceConnectors_Delete.json
 */
async function deleteAServiceConnector(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new Windows365Client(credential, subscriptionId);
  await client.serviceConnector.delete("rg1", "connector1");
}

async function main(): Promise<void> {
  await deleteAServiceConnector();
}

main().catch(console.error);
