// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { PaloAltoNetworksCloudngfw } from "@azure/arm-paloaltonetworksngfw";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to get a single Marketplace offer and the plans visible to the subscription.
 *
 * @summary get a single Marketplace offer and the plans visible to the subscription.
 * x-ms-original-file: 2026-09-25-preview/MarketplaceOffers_Get_MaximumSet_Gen.json
 */
async function marketplaceOffersGetMaximumSetGen(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-1111-2222-3333-444444444444";
  const client = new PaloAltoNetworksCloudngfw(credential, subscriptionId);
  const result = await client.marketplaceOffers.get("pan_swfw_cloud_ngfw");
  console.log(result);
}

/**
 * This sample demonstrates how to get a single Marketplace offer and the plans visible to the subscription.
 *
 * @summary get a single Marketplace offer and the plans visible to the subscription.
 * x-ms-original-file: 2026-09-25-preview/MarketplaceOffers_Get_MinimumSet_Gen.json
 */
async function marketplaceOffersGetMinimumSetGen(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-1111-2222-3333-444444444444";
  const client = new PaloAltoNetworksCloudngfw(credential, subscriptionId);
  const result = await client.marketplaceOffers.get("pan_swfw_cloud_ngfw");
  console.log(result);
}

async function main(): Promise<void> {
  await marketplaceOffersGetMaximumSetGen();
  await marketplaceOffersGetMinimumSetGen();
}

main().catch(console.error);
