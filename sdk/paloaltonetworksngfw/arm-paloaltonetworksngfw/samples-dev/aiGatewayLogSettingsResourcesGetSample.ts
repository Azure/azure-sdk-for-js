// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { PaloAltoNetworksCloudngfw } from "@azure/arm-paloaltonetworksngfw";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to get the AI Gateway log settings for a firewall. Returns 200 OK when settings exist, or 404 when no settings exist.
 *
 * @summary get the AI Gateway log settings for a firewall. Returns 200 OK when settings exist, or 404 when no settings exist.
 * x-ms-original-file: 2026-11-27-preview/AiGatewayLogSettingsResources_Get.json
 */
async function aiGatewayLogSettingsResourcesGet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000001";
  const client = new PaloAltoNetworksCloudngfw(credential, subscriptionId);
  const result = await client.aiGatewayLogSettingsResources.get("example-rg", "firewall1");
  console.log(result);
}

async function main(): Promise<void> {
  await aiGatewayLogSettingsResourcesGet();
}

main().catch(console.error);
