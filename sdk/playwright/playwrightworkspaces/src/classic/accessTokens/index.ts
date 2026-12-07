// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { PlaywrightContext } from "../../api/playwrightContext.js";
import {
  list,
  deleteAccessToken,
  get,
  createOrReplace,
} from "../../api/accessTokens/operations.js";
import {
  AccessTokensListOptionalParams,
  AccessTokensDeleteOptionalParams,
  AccessTokensGetOptionalParams,
  AccessTokensCreateOrReplaceOptionalParams,
} from "../../api/accessTokens/options.js";
import { AccessToken } from "../../models/models.js";
import { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a AccessTokens operations. */
export interface AccessTokensOperations {
  /** Lists access tokens for the specified workspace ID. Supports OData query parameters: $select, $filter, $orderby, $top, and $skip. Default page size is 10. Use nextLink in response to fetch additional results. Requires Bearer JWT access token provided by Entra ID. */
  list: (
    workspaceId: string,
    options?: AccessTokensListOptionalParams,
  ) => PagedAsyncIterableIterator<AccessToken>;
  /** Deletes an access token for the workspace with the specified access token ID. Requires Bearer JWT access token provided by Entra ID. */
  deleteAccessToken: (
    workspaceId: string,
    accessTokenId: string,
    options?: AccessTokensDeleteOptionalParams,
  ) => Promise<void>;
  /** Gets an access token for the workspace with the specified access token ID. Requires Bearer JWT access token provided by Entra ID. */
  get: (
    workspaceId: string,
    accessTokenId: string,
    options?: AccessTokensGetOptionalParams,
  ) => Promise<AccessToken>;
  /** Creates an access token for the workspace with the specified access token ID and name. The ID and name must be unique among active access tokens for the user within a Playwright workspace. Requires Bearer JWT access token provided by Entra ID. */
  createOrReplace: (
    workspaceId: string,
    accessTokenId: string,
    resource: AccessToken,
    options?: AccessTokensCreateOrReplaceOptionalParams,
  ) => Promise<AccessToken>;
}

function _getAccessTokens(context: PlaywrightContext) {
  return {
    list: (workspaceId: string, options?: AccessTokensListOptionalParams) =>
      list(context, workspaceId, options),
    deleteAccessToken: (
      workspaceId: string,
      accessTokenId: string,
      options?: AccessTokensDeleteOptionalParams,
    ) => deleteAccessToken(context, workspaceId, accessTokenId, options),
    get: (workspaceId: string, accessTokenId: string, options?: AccessTokensGetOptionalParams) =>
      get(context, workspaceId, accessTokenId, options),
    createOrReplace: (
      workspaceId: string,
      accessTokenId: string,
      resource: AccessToken,
      options?: AccessTokensCreateOrReplaceOptionalParams,
    ) => createOrReplace(context, workspaceId, accessTokenId, resource, options),
  };
}

export function _getAccessTokensOperations(context: PlaywrightContext): AccessTokensOperations {
  return {
    ..._getAccessTokens(context),
  };
}
