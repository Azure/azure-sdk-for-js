// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { PaloAltoNetworksCloudngfw } = require("@azure/arm-paloaltonetworksngfw");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to list the AI Gateway log settings under a firewall. The resource is a singleton (name is fixed to 'default'), so the response contains at most one entry.
 *
 * @summary list the AI Gateway log settings under a firewall. The resource is a singleton (name is fixed to 'default'), so the response contains at most one entry.
 * x-ms-original-file: 2026-11-27-preview/AiGatewayLogSettingsResources_ListByFirewall.json
 */
async function aiGatewayLogSettingsResourcesListByFirewall() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000001";
  const client = new PaloAltoNetworksCloudngfw(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.aiGatewayLogSettingsResources.listByFirewall(
    "example-rg",
    "firewall1",
  )) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main() {
  await aiGatewayLogSettingsResourcesListByFirewall();
}

main().catch(console.error);
