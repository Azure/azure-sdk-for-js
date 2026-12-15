// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { PaloAltoNetworksCloudngfwContext } from "../../api/paloAltoNetworksCloudngfwContext.js";
import { listBySubscription, get } from "../../api/marketplaceOffers/operations.js";
import type {
  MarketplaceOffersListBySubscriptionOptionalParams,
  MarketplaceOffersGetOptionalParams,
} from "../../api/marketplaceOffers/options.js";
import type { OfferPlanGroup } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a MarketplaceOffers operations. */
export interface MarketplaceOffersOperations {
  /**
   * List the Marketplace offers, and the plans within each offer, that are available to the
   * subscription, each plan annotated with the firewall mode it provisions.
   */
  listBySubscription: (
    options?: MarketplaceOffersListBySubscriptionOptionalParams,
  ) => PagedAsyncIterableIterator<OfferPlanGroup>;
  /** Get a single Marketplace offer and the plans visible to the subscription. */
  get: (offerName: string, options?: MarketplaceOffersGetOptionalParams) => Promise<OfferPlanGroup>;
}

function _getMarketplaceOffers(context: PaloAltoNetworksCloudngfwContext) {
  return {
    listBySubscription: (options?: MarketplaceOffersListBySubscriptionOptionalParams) =>
      listBySubscription(context, options),
    get: (offerName: string, options?: MarketplaceOffersGetOptionalParams) =>
      get(context, offerName, options),
  };
}

export function _getMarketplaceOffersOperations(
  context: PaloAltoNetworksCloudngfwContext,
): MarketplaceOffersOperations {
  return {
    ..._getMarketplaceOffers(context),
  };
}
