// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import {
  PlaywrightContext,
  PlaywrightClientOptionalParams,
  createPlaywright,
} from "./api/index.js";
import {
  AccessTokensOperations,
  _getAccessTokensOperations,
} from "./classic/accessTokens/index.js";
import {
  BrowserProfilesOperations,
  _getBrowserProfilesOperations,
} from "./classic/browserProfiles/index.js";
import {
  BrowserSessionsOperations,
  _getBrowserSessionsOperations,
} from "./classic/browserSessions/index.js";
import {
  ProxyConfigsOperations,
  _getProxyConfigsOperations,
} from "./classic/proxyConfigs/index.js";
import {
  SecretStoresOperations,
  _getSecretStoresOperations,
} from "./classic/secretStores/index.js";
import { TestRunsOperations, _getTestRunsOperations } from "./classic/testRuns/index.js";
import { WorkspacesOperations, _getWorkspacesOperations } from "./classic/workspaces/index.js";
import { TokenCredential } from "@azure/core-auth";
import { Pipeline } from "@azure/core-rest-pipeline";

export type { PlaywrightClientOptionalParams } from "./api/playwrightContext.js";

export class PlaywrightClient {
  private _client: PlaywrightContext;
  /** The pipeline used by this client to make requests */
  public readonly pipeline: Pipeline;

  constructor(
    endpointParam: string,
    credential: TokenCredential,
    options: PlaywrightClientOptionalParams = {},
  ) {
    this._client = createPlaywright(endpointParam, credential, options);
    this.pipeline = this._client.pipeline;
    this.browserProfiles = _getBrowserProfilesOperations(this._client);
    this.secretStores = _getSecretStoresOperations(this._client);
    this.proxyConfigs = _getProxyConfigsOperations(this._client);
    this.testRuns = _getTestRunsOperations(this._client);
    this.accessTokens = _getAccessTokensOperations(this._client);
    this.browserSessions = _getBrowserSessionsOperations(this._client);
    this.workspaces = _getWorkspacesOperations(this._client);
  }

  /** The operation groups for browserProfiles */
  public readonly browserProfiles: BrowserProfilesOperations;
  /** The operation groups for secretStores */
  public readonly secretStores: SecretStoresOperations;
  /** The operation groups for proxyConfigs */
  public readonly proxyConfigs: ProxyConfigsOperations;
  /** The operation groups for testRuns */
  public readonly testRuns: TestRunsOperations;
  /** The operation groups for accessTokens */
  public readonly accessTokens: AccessTokensOperations;
  /** The operation groups for browserSessions */
  public readonly browserSessions: BrowserSessionsOperations;
  /** The operation groups for workspaces */
  public readonly workspaces: WorkspacesOperations;
}
