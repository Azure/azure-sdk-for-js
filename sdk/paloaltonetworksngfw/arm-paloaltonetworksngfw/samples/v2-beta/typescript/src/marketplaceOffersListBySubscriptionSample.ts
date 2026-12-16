// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { PaloAltoNetworksCloudngfw } from "@azure/arm-paloaltonetworksngfw";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to list the Marketplace offers, and the plans within each offer, that are available to the
 * subscription, each plan annotated with the firewall mode it provisions.
 *
 * @summary list the Marketplace offers, and the plans within each offer, that are available to the
 * subscription, each plan annotated with the firewall mode it provisions.
 * x-ms-original-file: 2026-09-25-preview/MarketplaceOffers_ListBySubscription_MaximumSet_Gen.json
 */
async function marketplaceOffersListBySubscriptionMaximumSetGen(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-1111-2222-3333-444444444444";
  const client = new PaloAltoNetworksCloudngfw(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.marketplaceOffers.listBySubscription()) {
    resArray.push(item);
  }

  console.log(resArray);
}

/**
 * This sample demonstrates how to list the Marketplace offers, and the plans within each offer, that are available to the
 * subscription, each plan annotated with the firewall mode it provisions.
 *
 * @summary list the Marketplace offers, and the plans within each offer, that are available to the
 * subscription, each plan annotated with the firewall mode it provisions.
 * x-ms-original-file: 2026-09-25-preview/MarketplaceOffers_ListBySubscription_MinimumSet_Gen.json
 */
async function marketplaceOffersListBySubscriptionMinimumSetGen(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-1111-2222-3333-444444444444";
  const client = new PaloAltoNetworksCloudngfw(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.marketplaceOffers.listBySubscription()) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main(): Promise<void> {
  await marketplaceOffersListBySubscriptionMaximumSetGen();
  await marketplaceOffersListBySubscriptionMinimumSetGen();
}

main().catch(console.error);
