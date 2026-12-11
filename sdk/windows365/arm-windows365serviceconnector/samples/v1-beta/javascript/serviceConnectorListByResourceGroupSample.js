// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { Windows365Client } = require("@azure/arm-windows365serviceconnector");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to list service connector resources by resource group.
 *
 * @summary list service connector resources by resource group.
 * x-ms-original-file: 2026-11-01-preview/ServiceConnectors_ListByResourceGroup.json
 */
async function listServiceConnectorsByResourceGroup() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new Windows365Client(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.serviceConnector.listByResourceGroup("rg1")) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main() {
  await listServiceConnectorsByResourceGroup();
}

main().catch(console.error);
