// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { AzureMapsManagementClient } = require("@azure/arm-maps");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to create or update the state of specified private endpoint connection associated with the Maps account.
 *
 * @summary create or update the state of specified private endpoint connection associated with the Maps account.
 * x-ms-original-file: 2026-12-01/PrivateEndpointConnections_Update.json
 */
async function privateEndpointConnectionsCreate() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new AzureMapsManagementClient(credential, subscriptionId);
  const result = await client.privateEndpointConnections.create(
    "myResourceGroup",
    "myMapsAccount",
    "privateEndpointConnectionName",
    { privateLinkServiceConnectionState: { description: "Auto-Approved", status: "Approved" } },
  );
  console.log(result);
}

async function main() {
  await privateEndpointConnectionsCreate();
}

main().catch(console.error);
