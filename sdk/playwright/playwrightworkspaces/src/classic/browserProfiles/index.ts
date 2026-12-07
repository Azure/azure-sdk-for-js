// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { PlaywrightContext } from "../../api/playwrightContext.js";
import {
  deleteBrowserProfile,
  list,
  get,
  createOrUpdate,
} from "../../api/browserProfiles/operations.js";
import {
  BrowserProfilesDeleteOptionalParams,
  BrowserProfilesListOptionalParams,
  BrowserProfilesGetOptionalParams,
  BrowserProfilesCreateOrUpdateOptionalParams,
} from "../../api/browserProfiles/options.js";
import { BrowserProfile } from "../../models/models.js";
import { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a BrowserProfiles operations. */
export interface BrowserProfilesOperations {
  /** Deletes the browser profile with the specified ID. */
  deleteBrowserProfile: (
    browserProfileId: string,
    options?: BrowserProfilesDeleteOptionalParams,
  ) => Promise<void>;
  /** Lists browser profiles. Follow the nextLink URL in the response to retrieve the next page. */
  list: (options?: BrowserProfilesListOptionalParams) => PagedAsyncIterableIterator<BrowserProfile>;
  /** Gets the browser profile with the specified ID. */
  get: (
    browserProfileId: string,
    options?: BrowserProfilesGetOptionalParams,
  ) => Promise<BrowserProfile>;
  /** Creates or updates a browser profile with the specified ID. Omitted properties remain unchanged on update. */
  createOrUpdate: (
    browserProfileId: string,
    resource: BrowserProfile,
    options?: BrowserProfilesCreateOrUpdateOptionalParams,
  ) => Promise<BrowserProfile>;
}

function _getBrowserProfiles(context: PlaywrightContext) {
  return {
    deleteBrowserProfile: (
      browserProfileId: string,
      options?: BrowserProfilesDeleteOptionalParams,
    ) => deleteBrowserProfile(context, browserProfileId, options),
    list: (options?: BrowserProfilesListOptionalParams) => list(context, options),
    get: (browserProfileId: string, options?: BrowserProfilesGetOptionalParams) =>
      get(context, browserProfileId, options),
    createOrUpdate: (
      browserProfileId: string,
      resource: BrowserProfile,
      options?: BrowserProfilesCreateOrUpdateOptionalParams,
    ) => createOrUpdate(context, browserProfileId, resource, options),
  };
}

export function _getBrowserProfilesOperations(
  context: PlaywrightContext,
): BrowserProfilesOperations {
  return {
    ..._getBrowserProfiles(context),
  };
}
