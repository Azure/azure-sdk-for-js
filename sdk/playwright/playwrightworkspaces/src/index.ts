// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import {
  PageSettings,
  ContinuablePage,
  PagedAsyncIterableIterator,
} from "./static-helpers/pagingHelpers.js";

export { PlaywrightClient } from "./playwrightClient.js";
export type {
  Workspace,
  WorkspaceState,
  SubscriptionState,
  EnablementStatus,
  MicrosoftSigningKeyStatus,
  ManagedIdentity,
  IdentityType,
  BrowserSession,
  BrowserSessionProtocol,
  BrowserSessionStatus,
  BrowserSessionSource,
  BrowserSessionSourceType,
  BrowserType,
  OS,
  BrowserSessionArtifacts,
  BrowserSessionArtifactsStatus,
  BrowserSessionArtifact,
  BrowserSessionArtifactType,
  ProxyConfigReference,
  BrowserProfileBrowserSessionConfiguration,
  PatchRequestBrowserSession,
  AccessToken,
  AccessTokenState,
  TestRun,
  RunConfig,
  RunFramework,
  SDKLanguage,
  CiConfig,
  RunSummary,
  RunStatus,
  ProxyConfig,
  ProxyEndpoint,
  Credentials,
  SystemData,
  SecretStore,
  SecretConfiguration,
  BrowserProfile,
} from "./models/index.js";
export { KnownVersions } from "./models/index.js";
export type { PlaywrightClientOptionalParams } from "./api/index.js";
export type {
  AccessTokensListOptionalParams,
  AccessTokensDeleteOptionalParams,
  AccessTokensGetOptionalParams,
  AccessTokensCreateOrReplaceOptionalParams,
} from "./api/accessTokens/index.js";
export type {
  BrowserProfilesDeleteOptionalParams,
  BrowserProfilesListOptionalParams,
  BrowserProfilesGetOptionalParams,
  BrowserProfilesCreateOrUpdateOptionalParams,
} from "./api/browserProfiles/index.js";
export type {
  BrowserSessionsCreateOrUpdateOptionalParams,
  BrowserSessionsListOptionalParams,
  BrowserSessionsGetOptionalParams,
} from "./api/browserSessions/index.js";
export type {
  ProxyConfigsListOptionalParams,
  ProxyConfigsDeleteOptionalParams,
  ProxyConfigsGetOptionalParams,
  ProxyConfigsUpdateOptionalParams,
  ProxyConfigsCreateOrReplaceOptionalParams,
} from "./api/proxyConfigs/index.js";
export type {
  SecretStoresDeleteOptionalParams,
  SecretStoresListOptionalParams,
  SecretStoresGetOptionalParams,
  SecretStoresCreateOrUpdateOptionalParams,
} from "./api/secretStores/index.js";
export type {
  TestRunsListOptionalParams,
  TestRunsGetOptionalParams,
  TestRunsCreateOrUpdateOptionalParams,
} from "./api/testRuns/index.js";
export type {
  WorkspacesGetBrowsersOptionalParams,
  WorkspacesGetOptionalParams,
} from "./api/workspaces/index.js";
export type {
  AccessTokensOperations,
  BrowserProfilesOperations,
  BrowserSessionsOperations,
  ProxyConfigsOperations,
  SecretStoresOperations,
  TestRunsOperations,
  WorkspacesOperations,
} from "./classic/index.js";
export type { PageSettings, ContinuablePage, PagedAsyncIterableIterator };
export { RestError, isRestError } from "@azure/core-rest-pipeline";
