// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { PlaywrightContext } from "../../api/playwrightContext.js";
import { createOrUpdate, list, get } from "../../api/browserSessions/operations.js";
import {
  BrowserSessionsCreateOrUpdateOptionalParams,
  BrowserSessionsListOptionalParams,
  BrowserSessionsGetOptionalParams,
} from "../../api/browserSessions/options.js";
import { BrowserSession, PatchRequestBrowserSession } from "../../models/models.js";
import { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a BrowserSessions operations. */
export interface BrowserSessionsOperations {
  /** Creates or updates a browser session for the specified session and workspace ID. The sourceId and sourceType are supplied through request headers. Requires Bearer JWT access token provided by Entra ID. */
  createOrUpdate: (
    workspaceId: string,
    sessionId: string,
    resource: PatchRequestBrowserSession,
    options?: BrowserSessionsCreateOrUpdateOptionalParams,
  ) => Promise<PatchRequestBrowserSession>;
  /** Lists browser sessions for the specified workspace ID. Supports OData query parameters such as $filter and $top. Default page size is 10. Use nextLink in response to fetch additional results. Requires Bearer JWT access token provided by Entra ID. */
  list: (
    workspaceId: string,
    options?: BrowserSessionsListOptionalParams,
  ) => PagedAsyncIterableIterator<BrowserSession>;
  /** Get a browser session for the specified session and workspace ID. Requires Bearer JWT access token provided by Entra ID. */
  get: (
    workspaceId: string,
    sessionId: string,
    options?: BrowserSessionsGetOptionalParams,
  ) => Promise<BrowserSession>;
}

function _getBrowserSessions(context: PlaywrightContext) {
  return {
    createOrUpdate: (
      workspaceId: string,
      sessionId: string,
      resource: PatchRequestBrowserSession,
      options?: BrowserSessionsCreateOrUpdateOptionalParams,
    ) => createOrUpdate(context, workspaceId, sessionId, resource, options),
    list: (workspaceId: string, options?: BrowserSessionsListOptionalParams) =>
      list(context, workspaceId, options),
    get: (workspaceId: string, sessionId: string, options?: BrowserSessionsGetOptionalParams) =>
      get(context, workspaceId, sessionId, options),
  };
}

export function _getBrowserSessionsOperations(
  context: PlaywrightContext,
): BrowserSessionsOperations {
  return {
    ..._getBrowserSessions(context),
  };
}
