// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { PaloAltoNetworksCloudngfw } = require("@azure/arm-paloaltonetworksngfw");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to delete the AI Gateway log settings for a firewall. SYNC — returns 200 on success or 204 when nothing is configured.
 *
 * @summary delete the AI Gateway log settings for a firewall. SYNC — returns 200 on success or 204 when nothing is configured.
 * x-ms-original-file: 2026-11-27-preview/AiGatewayLogSettingsResources_Delete.json
 */
async function aiGatewayLogSettingsResourcesDelete() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000001";
  const client = new PaloAltoNetworksCloudngfw(credential, subscriptionId);
  await client.aiGatewayLogSettingsResources.delete("example-rg", "firewall1");
}

async function main() {
  await aiGatewayLogSettingsResourcesDelete();
}

main().catch(console.error);
