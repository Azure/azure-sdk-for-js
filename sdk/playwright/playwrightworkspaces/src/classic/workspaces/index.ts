// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { PlaywrightContext } from "../../api/playwrightContext.js";
import { getBrowsers, get } from "../../api/workspaces/operations.js";
import {
  WorkspacesGetBrowsersOptionalParams,
  WorkspacesGetOptionalParams,
} from "../../api/workspaces/options.js";
import { Workspace, OS } from "../../models/models.js";

/** Interface representing a Workspaces operations. */
export interface WorkspacesOperations {
  /** Gets remote browsers for the specified workspace ID and redirects the client to execute Playwright scripts. Requires Bearer JWT access token provided by Entra ID or Playwright Service. */
  getBrowsers: (
    workspaceId: string,
    os: OS,
    options?: WorkspacesGetBrowsersOptionalParams,
  ) => Promise<void>;
  /** Get details of the Azure resource mapped to a workspace for the given workspace id. Authorization required is Bearer JWT Access token provided by EntraID. */
  get: (workspaceId: string, options?: WorkspacesGetOptionalParams) => Promise<Workspace>;
}

function _getWorkspaces(context: PlaywrightContext) {
  return {
    getBrowsers: (workspaceId: string, os: OS, options?: WorkspacesGetBrowsersOptionalParams) =>
      getBrowsers(context, workspaceId, os, options),
    get: (workspaceId: string, options?: WorkspacesGetOptionalParams) =>
      get(context, workspaceId, options),
  };
}

export function _getWorkspacesOperations(context: PlaywrightContext): WorkspacesOperations {
  return {
    ..._getWorkspaces(context),
  };
}
