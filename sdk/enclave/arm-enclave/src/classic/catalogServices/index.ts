// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { MissionContext } from "../../api/missionContext.js";
import { listBySubscription, get } from "../../api/catalogServices/operations.js";
import type {
  CatalogServicesListBySubscriptionOptionalParams,
  CatalogServicesGetOptionalParams,
} from "../../api/catalogServices/options.js";
import type { CatalogServiceResource } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a CatalogServices operations. */
export interface CatalogServicesOperations {
  /** Lists the services that can be added to a service catalog. Returns the services offered in this cloud; the list doesn't depend on the calling subscription. */
  listBySubscription: (
    options?: CatalogServicesListBySubscriptionOptionalParams,
  ) => PagedAsyncIterableIterator<CatalogServiceResource>;
  /** Gets a service that can be added to a service catalog. */
  get: (
    catalogServiceName: string,
    options?: CatalogServicesGetOptionalParams,
  ) => Promise<CatalogServiceResource>;
}

function _getCatalogServices(context: MissionContext) {
  return {
    listBySubscription: (options?: CatalogServicesListBySubscriptionOptionalParams) =>
      listBySubscription(context, options),
    get: (catalogServiceName: string, options?: CatalogServicesGetOptionalParams) =>
      get(context, catalogServiceName, options),
  };
}

export function _getCatalogServicesOperations(context: MissionContext): CatalogServicesOperations {
  return {
    ..._getCatalogServices(context),
  };
}
