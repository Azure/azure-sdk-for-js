// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { Windows365Client } = require("@azure/arm-windows365serviceconnector");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to delete a service connector resource.
 *
 * @summary delete a service connector resource.
 * x-ms-original-file: 2026-11-01-preview/ServiceConnectors_Delete.json
 */
async function deleteAServiceConnector() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new Windows365Client(credential, subscriptionId);
  await client.serviceConnector.delete("rg1", "connector1");
}

async function main() {
  await deleteAServiceConnector();
}

main().catch(console.error);
