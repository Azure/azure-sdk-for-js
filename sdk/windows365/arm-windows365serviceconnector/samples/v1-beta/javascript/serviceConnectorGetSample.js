// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { Windows365Client } = require("@azure/arm-windows365serviceconnector");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to get a service connector resource.
 *
 * @summary get a service connector resource.
 * x-ms-original-file: 2026-11-01-preview/ServiceConnectors_Get.json
 */
async function getAServiceConnector() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new Windows365Client(credential, subscriptionId);
  const result = await client.serviceConnector.get("rg1", "connector1");
  console.log(result);
}

async function main() {
  await getAServiceConnector();
}

main().catch(console.error);
