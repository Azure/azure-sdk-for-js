// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { PaloAltoNetworksCloudngfwContext as Client } from "../index.js";
import type { OfferPlanGroup, _MarketplaceOffersResult } from "../../models/models.js";
import {
  errorResponseDeserializer,
  offerPlanGroupDeserializer,
  _marketplaceOffersResultDeserializer,
} from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import { buildPagedAsyncIterator } from "../../static-helpers/pagingHelpers.js";
import { expandUrlTemplate } from "../../static-helpers/urlTemplate.js";
import type {
  MarketplaceOffersListBySubscriptionOptionalParams,
  MarketplaceOffersGetOptionalParams,
} from "./options.js";
import type { StreamableMethod, PathUncheckedResponse } from "@azure-rest/core-client";
import { createRestError, operationOptionsToRequestParameters } from "@azure-rest/core-client";

export function _listBySubscriptionSend(
  context: Client,
  options: MarketplaceOffersListBySubscriptionOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/providers/PaloAltoNetworks.Cloudngfw/marketplaceOffers{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      "api%2Dversion": context.apiVersion ?? "2026-11-27-preview",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).get({
    ...operationOptionsToRequestParameters(options),
    headers: { accept: "application/json", ...options.requestOptions?.headers },
  });
}

export async function _listBySubscriptionDeserialize(
  result: PathUncheckedResponse,
): Promise<_MarketplaceOffersResult> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return _marketplaceOffersResultDeserializer(result.body);
}

/**
 * List the Marketplace offers, and the plans within each offer, that are available to the
 * subscription, each plan annotated with the firewall mode it provisions.
 */
export function listBySubscription(
  context: Client,
  options: MarketplaceOffersListBySubscriptionOptionalParams = { requestOptions: {} },
): PagedAsyncIterableIterator<OfferPlanGroup> {
  return buildPagedAsyncIterator(
    context,
    () => _listBySubscriptionSend(context, options),
    _listBySubscriptionDeserialize,
    ["200"],
    {
      itemName: "value",
      nextLinkName: "nextLink",
      apiVersion: context.apiVersion ?? "2026-11-27-preview",
    },
  );
}

export function _getSend(
  context: Client,
  offerName: string,
  options: MarketplaceOffersGetOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/providers/PaloAltoNetworks.Cloudngfw/marketplaceOffers/{offerName}{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      offerName: offerName,
      "api%2Dversion": context.apiVersion ?? "2026-11-27-preview",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).get({
    ...operationOptionsToRequestParameters(options),
    headers: { accept: "application/json", ...options.requestOptions?.headers },
  });
}

export async function _getDeserialize(result: PathUncheckedResponse): Promise<OfferPlanGroup> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return offerPlanGroupDeserializer(result.body);
}

/** Get a single Marketplace offer and the plans visible to the subscription. */
export async function get(
  context: Client,
  offerName: string,
  options: MarketplaceOffersGetOptionalParams = { requestOptions: {} },
): Promise<OfferPlanGroup> {
  const result = await _getSend(context, offerName, options);
  return _getDeserialize(result);
}
