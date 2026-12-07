// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

/*
 * This file contains only generated model types and their (de)serializers.
 * Disable the following rules for internal models with '_' prefix and deserializers which require 'any' for raw JSON input.
 */
/* eslint-disable @typescript-eslint/naming-convention */
/* eslint-disable @typescript-eslint/explicit-module-boundary-types */
import { ErrorModel } from "@azure-rest/core-client";

/** Playwright workspace is the parent resource for most of the other service resources. */
export interface Workspace {
  /** The workspace ID in GUID format. */
  readonly id: string;
  /** The fully-qualified Azure resource id for the workspace. */
  readonly resourceId: string;
  /** The workspace name. */
  readonly name: string;
  /** The state of workspace - Active | Inactive */
  readonly state: WorkspaceState;
  /** The Azure subscription id in GUID format for the workspace. */
  readonly subscriptionId: string;
  /** The Azure subscription state - Registered | Unregistered | Warned | Suspended | Deleted */
  readonly subscriptionState: SubscriptionState;
  /** The Azure tenant id in GUID format for the workspace. */
  readonly tenantId: string;
  /** The workspace resource location in Azure, for eg. eastus, southeastasia. */
  readonly location: string;
  /** This property sets the connection region for Playwright client workers to cloud-hosted browsers. If enabled, workers connect to browsers in the closest Azure region, ensuring lower latency. If disabled, workers connect to browsers in the Azure region in which the workspace was initially created. */
  readonly regionalAffinity?: EnablementStatus;
  /** When enabled, this feature allows the workspace to use local auth (through service access token) for executing operations. */
  readonly localAuth?: EnablementStatus;
  /** When set on Playwright workspace resource, it provides the URI of the Azure storage account used to store workspace artifacts, test results, and reports. */
  readonly storageUri?: string;
  /** The browser proxy enablement status for the workspace. */
  readonly browserProxy?: EnablementStatus;
  /** The review status of the Microsoft signing key for the workspace. */
  readonly microsoftSigningKeyStatus?: MicrosoftSigningKeyStatus;
  /** Specifies whether session artifact recording is enabled for the workspace. */
  readonly sessionArtifacts?: EnablementStatus;
  /** The managed identity used to manage session artifacts in the storage account. */
  readonly storageIdentity?: ManagedIdentity;
  /** Specifies whether the browser profile is enabled for the workspace. */
  readonly browserProfile?: EnablementStatus;
}

export function workspaceDeserializer(item: any): Workspace {
  return {
    id: item["id"],
    resourceId: item["resourceId"],
    name: item["name"],
    state: item["state"],
    subscriptionId: item["subscriptionId"],
    subscriptionState: item["subscriptionState"],
    tenantId: item["tenantId"],
    location: item["location"],
    regionalAffinity: item["regionalAffinity"],
    localAuth: item["localAuth"],
    storageUri: item["storageUri"],
    browserProxy: item["browserProxy"],
    microsoftSigningKeyStatus: item["microsoftSigningKeyStatus"],
    sessionArtifacts: item["sessionArtifacts"],
    storageIdentity: !item["storageIdentity"]
      ? item["storageIdentity"]
      : managedIdentityDeserializer(item["storageIdentity"]),
    browserProfile: item["browserProfile"],
  };
}

/** The Playwright workspace state. */
export type WorkspaceState = "Active" | "Inactive";

/** The Azure subscription state. */
export type SubscriptionState = "Registered" | "Warned" | "Suspended" | "Deleted" | "Unregistered";

/** The enablement status of a feature. */
export type EnablementStatus = "Enabled" | "Disabled";

/** The review status of a Microsoft signing key. */
export type MicrosoftSigningKeyStatus = "Accepted" | "Rejected" | "InReview";

/** Managed identity properties for accessing Azure resources. */
export interface ManagedIdentity {
  /** The managed identity type. Defaults to SystemAssigned. */
  type?: IdentityType;
  /** The Azure Resource Manager resource ID of the user-assigned managed identity. Required when type is UserAssigned. Omit when type is SystemAssigned. */
  resourceId?: string;
}

export function managedIdentitySerializer(item: ManagedIdentity): any {
  return { type: item["type"], resourceId: item["resourceId"] };
}

export function managedIdentityDeserializer(item: any): ManagedIdentity {
  return {
    type: item["type"],
    resourceId: item["resourceId"],
  };
}

/** The type of managed identity used to access Azure resources. */
export type IdentityType = "SystemAssigned" | "UserAssigned";

/** Model of a browser session used for tracking purposes. */
export interface BrowserSession {
  /** The browser session ID in GUID format. */
  readonly id: string;
  /** The protocol for the browser session. */
  protocol: BrowserSessionProtocol;
  /** The browser session display name. */
  displayName: string;
  /** The browser session creator's ID. */
  readonly creatorId: string;
  /** The browser session creator's name. */
  readonly creatorName: string;
  /** The browser session status. */
  readonly status: BrowserSessionStatus;
  /** The browser session source details. */
  readonly source: BrowserSessionSource;
  /** The browser session browser type. */
  browserType: BrowserType;
  /** The browser session operating system. */
  operatingSystem: OS;
  /** The browser session start time in UTC. */
  readonly startTime?: Date;
  /** The browser session end time in UTC. */
  readonly endTime?: Date;
  /** The browser session duration in milliseconds. */
  readonly durationInMilliseconds?: number;
  /** The region where the provisioned browser container is located. */
  readonly browserRegion?: string;
  /** The websocket endpoint that can be used to connect to the browser session. */
  readonly browserEndpoint?: string;
  /** The URL to view the live browser session. */
  readonly liveViewUri?: string;
  /** The artifact configuration and finalized artifacts for the browser session. */
  sessionArtifacts?: BrowserSessionArtifacts;
  /** The saved proxy configuration selected at session creation. */
  proxyConfig?: ProxyConfigReference;
  /** The ID in GUID format of the secret store used by the browser session. */
  secretStoreId?: string;
  /** The browser profile configuration for the browser session. */
  browserProfile?: BrowserProfileBrowserSessionConfiguration;
}

export function browserSessionDeserializer(item: any): BrowserSession {
  return {
    id: item["id"],
    protocol: item["protocol"],
    displayName: item["displayName"],
    creatorId: item["creatorId"],
    creatorName: item["creatorName"],
    status: item["status"],
    source: browserSessionSourceDeserializer(item["source"]),
    browserType: item["browserType"],
    operatingSystem: item["operatingSystem"],
    startTime: !item["startTime"] ? item["startTime"] : new Date(item["startTime"]),
    endTime: !item["endTime"] ? item["endTime"] : new Date(item["endTime"]),
    durationInMilliseconds: item["durationInMilliseconds"],
    browserRegion: item["browserRegion"],
    browserEndpoint: item["browserEndpoint"],
    liveViewUri: item["liveViewUri"],
    sessionArtifacts: !item["sessionArtifacts"]
      ? item["sessionArtifacts"]
      : browserSessionArtifactsDeserializer(item["sessionArtifacts"]),
    proxyConfig: !item["proxyConfig"]
      ? item["proxyConfig"]
      : proxyConfigReferenceDeserializer(item["proxyConfig"]),
    secretStoreId: item["secretStoreId"],
    browserProfile: !item["browserProfile"]
      ? item["browserProfile"]
      : browserProfileBrowserSessionConfigurationDeserializer(item["browserProfile"]),
  };
}

/** The protocol for the browser session. */
export type BrowserSessionProtocol = "CDP" | "Playwright";

/** The browser session status. */
export type BrowserSessionStatus = "Created" | "Active" | "Completed" | "Failed";

/** The browser session source details. */
export interface BrowserSessionSource {
  /** The browser session source ID, would be same as runId for test-runs. */
  readonly id: string;
  /** The browser session source type. */
  readonly type: BrowserSessionSourceType;
}

export function browserSessionSourceDeserializer(item: any): BrowserSessionSource {
  return {
    id: item["id"],
    type: item["type"],
  };
}

/** The browser session source type. */
export type BrowserSessionSourceType =
  "PlaywrightWorkspacesTestRun" | "BrowserAutomationTool" | "Mcp" | "Others";

/** The browser type to configure for remote script execution. */
export type BrowserType = "Chromium" | "Firefox" | "Webkit";

/** The operating system to configure for remote script execution. */
export type OS = "Linux" | "Windows";

/** The artifact configuration and finalized artifacts for a browser session. */
export interface BrowserSessionArtifacts {
  /** The artifact collection enablement status for the browser session. This setting can only disable artifact collection for an individual session; it cannot enable it when artifact collection is disabled at the workspace level. */
  enabled: EnablementStatus;
  /** The status of artifact collection for the browser session. */
  readonly status?: BrowserSessionArtifactsStatus;
  /** The URI used to view the browser session recording. */
  readonly webUri?: string;
  /** The error that occurred while collecting artifacts for the browser session. */
  readonly error?: ErrorModel;
  /** The finalized artifacts uploaded for the browser session. */
  readonly artifacts?: BrowserSessionArtifact[];
}

export function browserSessionArtifactsSerializer(item: BrowserSessionArtifacts): any {
  return { enabled: item["enabled"] };
}

export function browserSessionArtifactsDeserializer(item: any): BrowserSessionArtifacts {
  return {
    enabled: item["enabled"],
    status: item["status"],
    webUri: item["webUri"],
    error: !item["error"] ? item["error"] : item["error"],
    artifacts: !item["artifacts"]
      ? item["artifacts"]
      : browserSessionArtifactArrayDeserializer(item["artifacts"]),
  };
}

/** The runtime status of artifact collection for a browser session. */
export type BrowserSessionArtifactsStatus = "NotStarted" | "InProgress" | "Completed" | "Failed";

export function browserSessionArtifactArrayDeserializer(
  result: Array<BrowserSessionArtifact>,
): any[] {
  return result.map((item) => {
    return browserSessionArtifactDeserializer(item);
  });
}

/** An artifact uploaded for a browser session. */
export interface BrowserSessionArtifact {
  /** The URI of the individual artifact for the browser session. */
  readonly uri: string;
  /** The type of the uploaded artifact. */
  readonly type: BrowserSessionArtifactType;
}

export function browserSessionArtifactDeserializer(item: any): BrowserSessionArtifact {
  return {
    uri: item["uri"],
    type: item["type"],
  };
}

/** The type of an artifact uploaded for a browser session. */
export type BrowserSessionArtifactType = "Trace";

/** A reference to a saved proxy configuration in the session's workspace. */
export interface ProxyConfigReference {
  /** The saved proxy configuration ID in GUID form. Takes precedence over name. */
  id: string;
  /** The saved proxy configuration name, resolved ignoring case when id is omitted. */
  name: string;
}

export function proxyConfigReferenceSerializer(item: ProxyConfigReference): any {
  return { id: item["id"], name: item["name"] };
}

export function proxyConfigReferenceDeserializer(item: any): ProxyConfigReference {
  return {
    id: item["id"],
    name: item["name"],
  };
}

/** The browser profile configuration for a browser session. */
export interface BrowserProfileBrowserSessionConfiguration {
  /** The ID in GUID format of the browser profile used by the browser session. Cannot be changed after creation. */
  id?: string;
  /** Whether to save the changes in the browser profile done by the browser session. Can be changed after session creation. */
  saveChanges?: boolean;
}

export function browserProfileBrowserSessionConfigurationSerializer(
  item: BrowserProfileBrowserSessionConfiguration,
): any {
  return { id: item["id"], saveChanges: item["saveChanges"] };
}

export function browserProfileBrowserSessionConfigurationDeserializer(
  item: any,
): BrowserProfileBrowserSessionConfiguration {
  return {
    id: item["id"],
    saveChanges: item["saveChanges"],
  };
}

/** Paged collection of BrowserSession items */
export interface _PagedBrowserSession {
  /** The BrowserSession items on this page */
  value: BrowserSession[];
  /** The link to the next page of items */
  nextLink?: string;
}

export function _pagedBrowserSessionDeserializer(item: any): _PagedBrowserSession {
  return {
    value: browserSessionArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function browserSessionArrayDeserializer(result: Array<BrowserSession>): any[] {
  return result.map((item) => {
    return browserSessionDeserializer(item);
  });
}

/** Model of a browser session used for tracking purposes. */
export interface PatchRequestBrowserSession {
  /** The browser session ID in GUID format. */
  readonly id: string;
  /** The protocol for the browser session. */
  protocol: BrowserSessionProtocol;
  /** The browser session display name. */
  displayName?: string;
  /** The browser session creator's ID. */
  readonly creatorId?: string;
  /** The browser session creator's name. */
  readonly creatorName?: string;
  /** The browser session status. */
  readonly status?: BrowserSessionStatus;
  /** The browser session source details. */
  readonly source?: BrowserSessionSource;
  /** The browser session browser type. */
  browserType?: BrowserType;
  /** The browser session operating system. */
  operatingSystem?: OS;
  /** The browser session start time in UTC. */
  readonly startTime?: Date;
  /** The browser session end time in UTC. */
  readonly endTime?: Date;
  /** The browser session duration in milliseconds. */
  readonly durationInMilliseconds?: number;
  /** The region where the provisioned browser container is located. */
  readonly browserRegion?: string;
  /** The websocket endpoint that can be used to connect to the browser session. */
  readonly browserEndpoint?: string;
  /** The URL to view the live browser session. */
  readonly liveViewUri?: string;
  /** The artifact configuration and finalized artifacts for the browser session. */
  sessionArtifacts?: BrowserSessionArtifacts;
  /** The saved proxy configuration selected at session creation. */
  proxyConfig?: ProxyConfigReference;
  /** The ID in GUID format of the secret store used by the browser session. */
  secretStoreId?: string;
  /** The browser profile configuration for the browser session. */
  browserProfile?: BrowserProfileBrowserSessionConfiguration;
}

export function patchRequestBrowserSessionSerializer(item: PatchRequestBrowserSession): any {
  return {
    protocol: item["protocol"],
    displayName: item["displayName"],
    browserType: item["browserType"],
    operatingSystem: item["operatingSystem"],
    sessionArtifacts: !item["sessionArtifacts"]
      ? item["sessionArtifacts"]
      : browserSessionArtifactsSerializer(item["sessionArtifacts"]),
    proxyConfig: !item["proxyConfig"]
      ? item["proxyConfig"]
      : proxyConfigReferenceSerializer(item["proxyConfig"]),
    secretStoreId: item["secretStoreId"],
    browserProfile: !item["browserProfile"]
      ? item["browserProfile"]
      : browserProfileBrowserSessionConfigurationSerializer(item["browserProfile"]),
  };
}

export function patchRequestBrowserSessionDeserializer(item: any): PatchRequestBrowserSession {
  return {
    id: item["id"],
    protocol: item["protocol"],
    displayName: item["displayName"],
    creatorId: item["creatorId"],
    creatorName: item["creatorName"],
    status: item["status"],
    source: !item["source"] ? item["source"] : browserSessionSourceDeserializer(item["source"]),
    browserType: item["browserType"],
    operatingSystem: item["operatingSystem"],
    startTime: !item["startTime"] ? item["startTime"] : new Date(item["startTime"]),
    endTime: !item["endTime"] ? item["endTime"] : new Date(item["endTime"]),
    durationInMilliseconds: item["durationInMilliseconds"],
    browserRegion: item["browserRegion"],
    browserEndpoint: item["browserEndpoint"],
    liveViewUri: item["liveViewUri"],
    sessionArtifacts: !item["sessionArtifacts"]
      ? item["sessionArtifacts"]
      : browserSessionArtifactsDeserializer(item["sessionArtifacts"]),
    proxyConfig: !item["proxyConfig"]
      ? item["proxyConfig"]
      : proxyConfigReferenceDeserializer(item["proxyConfig"]),
    secretStoreId: item["secretStoreId"],
    browserProfile: !item["browserProfile"]
      ? item["browserProfile"]
      : browserProfileBrowserSessionConfigurationDeserializer(item["browserProfile"]),
  };
}

/** Model of an access token linked to a workspace. */
export interface AccessToken {
  /** The access token ID in GUID format. */
  readonly id: string;
  /** The access token name. */
  name: string;
  /** The access token value in JWT format. */
  readonly jwtToken?: string;
  /** The access token creation timestamp in UTC. */
  readonly createdAt: Date;
  /** The access token expiration timestamp in UTC. */
  expiryAt: Date;
  /** The access token state. */
  readonly state: AccessTokenState;
}

export function accessTokenSerializer(item: AccessToken): any {
  return { name: item["name"], expiryAt: item["expiryAt"].toISOString() };
}

export function accessTokenDeserializer(item: any): AccessToken {
  return {
    id: item["id"],
    name: item["name"],
    jwtToken: item["jwtToken"],
    createdAt: new Date(item["createdAt"]),
    expiryAt: new Date(item["expiryAt"]),
    state: item["state"],
  };
}

/** The access token state. */
export type AccessTokenState = "Active" | "Expired";

/** Paged collection of AccessToken items */
export interface _PagedAccessToken {
  /** The AccessToken items on this page */
  value: AccessToken[];
  /** The link to the next page of items */
  nextLink?: string;
}

export function _pagedAccessTokenDeserializer(item: any): _PagedAccessToken {
  return {
    value: accessTokenArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function accessTokenArraySerializer(result: Array<AccessToken>): any[] {
  return result.map((item) => {
    return accessTokenSerializer(item);
  });
}

export function accessTokenArrayDeserializer(result: Array<AccessToken>): any[] {
  return result.map((item) => {
    return accessTokenDeserializer(item);
  });
}

/** Model of a test run used for tracking purposes. */
export interface TestRun {
  /** The test run ID in GUID format. */
  readonly id: string;
  /** The test run display name. */
  displayName: string;
  /** The test run creator's ID. */
  readonly creatorId: string;
  /** The test run creator's name. */
  readonly creatorName?: string;
  /** The test run configuration. */
  config?: RunConfig;
  /** The test run CI configuration. */
  ciConfig?: CiConfig;
  /** The test run summary. */
  readonly summary: RunSummary;
}

export function testRunSerializer(item: TestRun): any {
  return {
    displayName: item["displayName"],
    config: !item["config"] ? item["config"] : runConfigSerializer(item["config"]),
    ciConfig: !item["ciConfig"] ? item["ciConfig"] : ciConfigSerializer(item["ciConfig"]),
  };
}

export function testRunDeserializer(item: any): TestRun {
  return {
    id: item["id"],
    displayName: item["displayName"],
    creatorId: item["creatorId"],
    creatorName: item["creatorName"],
    config: !item["config"] ? item["config"] : runConfigDeserializer(item["config"]),
    ciConfig: !item["ciConfig"] ? item["ciConfig"] : ciConfigDeserializer(item["ciConfig"]),
    summary: runSummaryDeserializer(item["summary"]),
  };
}

/** The run configuration. */
export interface RunConfig {
  /** The framework used for the test run. */
  framework?: RunFramework;
  /** The SDK language used for the test run. */
  sdkLanguage?: SDKLanguage;
  /** The maximum number of workers required for the test run. */
  maxWorkers?: number;
}

export function runConfigSerializer(item: RunConfig): any {
  return {
    framework: !item["framework"] ? item["framework"] : runFrameworkSerializer(item["framework"]),
    sdkLanguage: item["sdkLanguage"],
    maxWorkers: item["maxWorkers"],
  };
}

export function runConfigDeserializer(item: any): RunConfig {
  return {
    framework: !item["framework"] ? item["framework"] : runFrameworkDeserializer(item["framework"]),
    sdkLanguage: item["sdkLanguage"],
    maxWorkers: item["maxWorkers"],
  };
}

/** The test run framework information. */
export interface RunFramework {
  /** The framework name. */
  name?: string;
  /** The framework version. */
  version?: string;
  /** The framework runner name. */
  runnerName?: string;
}

export function runFrameworkSerializer(item: RunFramework): any {
  return { name: item["name"], version: item["version"], runnerName: item["runnerName"] };
}

export function runFrameworkDeserializer(item: any): RunFramework {
  return {
    name: item["name"],
    version: item["version"],
    runnerName: item["runnerName"],
  };
}

/** The SDK language used for the test run. */
export type SDKLanguage = "JAVASCRIPT" | "TYPESCRIPT" | "CSHARP";

/** The test run CI configuration. */
export interface CiConfig {
  /** The CI provider name. */
  providerName?: string;
  /** The CI branch name. */
  branch?: string;
  /** The CI commit author. */
  author?: string;
  /** The CI commit ID. */
  commitId?: string;
  /** The CI revision URL. */
  revisionUrl?: string;
}

export function ciConfigSerializer(item: CiConfig): any {
  return {
    providerName: item["providerName"],
    branch: item["branch"],
    author: item["author"],
    commitId: item["commitId"],
    revisionUrl: item["revisionUrl"],
  };
}

export function ciConfigDeserializer(item: any): CiConfig {
  return {
    providerName: item["providerName"],
    branch: item["branch"],
    author: item["author"],
    commitId: item["commitId"],
    revisionUrl: item["revisionUrl"],
  };
}

/** The test run summary. */
export interface RunSummary {
  /** The test run status. */
  readonly status: RunStatus;
  /** The test run billable time in milliseconds. */
  readonly billableTime?: number;
  /** The total number of browser sessions allocated to the test run. */
  readonly numBrowserSessions?: number;
  /** The highest number of browser sessions that were running concurrently during the test run. */
  readonly maxConcurrentBrowserSessions?: number;
  /** The test run start time in UTC. */
  readonly startTime: Date;
  /** The test run end time in UTC. */
  readonly endTime?: Date;
  /** The test run duration in milliseconds. */
  readonly duration?: number;
  /** The list of error messages corresponding to the test run. */
  readonly errorMessages?: string[];
}

export function runSummaryDeserializer(item: any): RunSummary {
  return {
    status: item["status"],
    billableTime: item["billableTime"],
    numBrowserSessions: item["numBrowserSessions"],
    maxConcurrentBrowserSessions: item["maxConcurrentBrowserSessions"],
    startTime: new Date(item["startTime"]),
    endTime: !item["endTime"] ? item["endTime"] : new Date(item["endTime"]),
    duration: item["duration"],
    errorMessages: !item["errorMessages"]
      ? item["errorMessages"]
      : item["errorMessages"].map((p: any) => {
          return p;
        }),
  };
}

/** The test run status. */
export type RunStatus = "RUNNING" | "CLIENT_COMPLETE" | "SERVER_COMPLETE";

/** Paged collection of TestRun items */
export interface _PagedTestRun {
  /** The TestRun items on this page */
  value: TestRun[];
  /** The link to the next page of items */
  nextLink?: string;
}

export function _pagedTestRunDeserializer(item: any): _PagedTestRun {
  return {
    value: testRunArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function testRunArraySerializer(result: Array<TestRun>): any[] {
  return result.map((item) => {
    return testRunSerializer(item);
  });
}

export function testRunArrayDeserializer(result: Array<TestRun>): any[] {
  return result.map((item) => {
    return testRunDeserializer(item);
  });
}

/** A saved browser proxy configuration scoped to a Playwright workspace. */
export interface ProxyConfig {
  /** The proxy configuration ID in GUID format. */
  readonly id: string;
  /** The proxy configuration name. */
  name: string;
  /** The configuration description. Set this to null to delete the existing value. */
  description?: string;
  /** The managed identity used to retrieve Azure Key Vault secrets referenced by this proxy configuration. */
  keyVaultReferenceIdentity?: ManagedIdentity;
  /** The named proxy endpoints. At most 5 distinct proxy endpoints are allowed excluding the required 'default-proxy'. Set a 'proxy-endpoint-name':null to delete the existing record. */
  proxyPool: Record<string, ProxyEndpoint>;
  /** The hostname patterns that bypass the proxy and goes through internet directly. Set this to null to delete the existing value. */
  bypass?: string[];
  /** The read-only creation and modification metadata. */
  readonly systemData: SystemData;
}

export function proxyConfigSerializer(item: ProxyConfig): any {
  return {
    name: item["name"],
    description: item["description"],
    keyVaultReferenceIdentity: !item["keyVaultReferenceIdentity"]
      ? item["keyVaultReferenceIdentity"]
      : managedIdentitySerializer(item["keyVaultReferenceIdentity"]),
    proxyPool: proxyEndpointRecordSerializer(item["proxyPool"]),
    bypass: !item["bypass"]
      ? item["bypass"]
      : item["bypass"].map((p: any) => {
          return p;
        }),
  };
}

export function proxyConfigDeserializer(item: any): ProxyConfig {
  return {
    id: item["id"],
    name: item["name"],
    description: item["description"],
    keyVaultReferenceIdentity: !item["keyVaultReferenceIdentity"]
      ? item["keyVaultReferenceIdentity"]
      : managedIdentityDeserializer(item["keyVaultReferenceIdentity"]),
    proxyPool: proxyEndpointRecordDeserializer(item["proxyPool"]),
    bypass: !item["bypass"]
      ? item["bypass"]
      : item["bypass"].map((p: any) => {
          return p;
        }),
    systemData: systemDataDeserializer(item["systemData"]),
  };
}

export function proxyEndpointRecordSerializer(
  item: Record<string, ProxyEndpoint>,
): Record<string, any> {
  const result: Record<string, any> = {};
  Object.keys(item).map((key) => {
    result[key] = !item[key] ? item[key] : proxyEndpointSerializer(item[key]);
  });
  return result;
}

export function proxyEndpointRecordDeserializer(
  item: Record<string, any>,
): Record<string, ProxyEndpoint> {
  const result: Record<string, any> = {};
  Object.keys(item).map((key) => {
    result[key] = !item[key] ? item[key] : proxyEndpointDeserializer(item[key]);
  });
  return result;
}

/** A named endpoint in a browser proxy pool. Required 'default-proxy' named proxy endpoint without pattern and priority specified for requests that doesn't match any pattern in the given proxy endpoints. */
export interface ProxyEndpoint {
  /** The proxy origin URL using http, https, or socks4. Embedded credentials and private, loopback, or link-local IP literals are not allowed. */
  server: string;
  /** The hostname patterns routed through this proxy endpoint. */
  pattern?: string[];
  /** The routing priority. Lower values take precedence. */
  priority?: number;
  /** The credentials used to authenticate with this proxy endpoint. Set this to null to delete the existing value. */
  credentials?: Credentials;
}

export function proxyEndpointSerializer(item: ProxyEndpoint): any {
  return {
    server: item["server"],
    pattern: !item["pattern"]
      ? item["pattern"]
      : item["pattern"].map((p: any) => {
          return p;
        }),
    priority: item["priority"],
    credentials: !item["credentials"]
      ? item["credentials"]
      : credentialsSerializer(item["credentials"]),
  };
}

export function proxyEndpointDeserializer(item: any): ProxyEndpoint {
  return {
    server: item["server"],
    pattern: !item["pattern"]
      ? item["pattern"]
      : item["pattern"].map((p: any) => {
          return p;
        }),
    priority: item["priority"],
    credentials: !item["credentials"]
      ? item["credentials"]
      : credentialsDeserializer(item["credentials"]),
  };
}

/** Azure Key Vault secret references used for authentication. */
export interface Credentials {
  /** The Azure Key Vault secret URI for the authentication username. */
  usernameSecretUri: string;
  /** The Azure Key Vault secret URI for the authentication password. */
  passwordSecretUri: string;
}

export function credentialsSerializer(item: Credentials): any {
  return {
    usernameSecretUri: item["usernameSecretUri"],
    passwordSecretUri: item["passwordSecretUri"],
  };
}

export function credentialsDeserializer(item: any): Credentials {
  return {
    usernameSecretUri: item["usernameSecretUri"],
    passwordSecretUri: item["passwordSecretUri"],
  };
}

/** Read-only metadata identifying who created and last modified a resource, and when. */
export interface SystemData {
  /** The resource creation timestamp in UTC. Preserved on replacement and update. */
  readonly createdAt: Date;
  /** The Microsoft Entra caller's ID at creation. Preserved on replacement and update. */
  readonly createdBy: string;
  /** The display name of the Microsoft Entra caller who created the resource. */
  readonly createdByName?: string;
  /** The resource's last modification timestamp in UTC, including its initial creation. */
  readonly lastModifiedAt: Date;
  /** The Microsoft Entra caller's ID for the last modification, including initial creation. */
  readonly lastModifiedBy: string;
  /** The display name of the Microsoft Entra caller who last modified the resource. */
  readonly lastModifiedByName?: string;
}

export function systemDataDeserializer(item: any): SystemData {
  return {
    createdAt: new Date(item["createdAt"]),
    createdBy: item["createdBy"],
    createdByName: item["createdByName"],
    lastModifiedAt: new Date(item["lastModifiedAt"]),
    lastModifiedBy: item["lastModifiedBy"],
    lastModifiedByName: item["lastModifiedByName"],
  };
}

/** Paged collection of ProxyConfig items */
export interface _PagedProxyConfig {
  /** The ProxyConfig items on this page */
  value: ProxyConfig[];
  /** The link to the next page of items */
  nextLink?: string;
}

export function _pagedProxyConfigDeserializer(item: any): _PagedProxyConfig {
  return {
    value: proxyConfigArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function proxyConfigArraySerializer(result: Array<ProxyConfig>): any[] {
  return result.map((item) => {
    return proxyConfigSerializer(item);
  });
}

export function proxyConfigArrayDeserializer(result: Array<ProxyConfig>): any[] {
  return result.map((item) => {
    return proxyConfigDeserializer(item);
  });
}

/** A store of Key Vault secret references grouped by domain. */
export interface SecretStore {
  /** The secret store ID in GUID format. */
  readonly id: string;
  /** The secret store name. */
  name: string;
  /** A description of the purpose of the secret store. */
  description?: string;
  /** Secret configurations keyed by domain. */
  domainSecrets: Record<string, SecretConfiguration>;
  /** The managed identity used to access the Key Vault secrets referenced by this secret store. */
  keyVaultReferenceIdentity: ManagedIdentity;
  /** The read-only creation and modification metadata. */
  readonly systemData: SystemData;
}

export function secretStoreSerializer(item: SecretStore): any {
  return {
    name: item["name"],
    description: item["description"],
    domainSecrets: secretConfigurationRecordSerializer(item["domainSecrets"]),
    keyVaultReferenceIdentity: managedIdentitySerializer(item["keyVaultReferenceIdentity"]),
  };
}

export function secretStoreDeserializer(item: any): SecretStore {
  return {
    id: item["id"],
    name: item["name"],
    description: item["description"],
    domainSecrets: secretConfigurationRecordDeserializer(item["domainSecrets"]),
    keyVaultReferenceIdentity: managedIdentityDeserializer(item["keyVaultReferenceIdentity"]),
    systemData: systemDataDeserializer(item["systemData"]),
  };
}

export function secretConfigurationRecordSerializer(
  item: Record<string, SecretConfiguration>,
): Record<string, any> {
  const result: Record<string, any> = {};
  Object.keys(item).map((key) => {
    result[key] = !item[key] ? item[key] : secretConfigurationSerializer(item[key]);
  });
  return result;
}

export function secretConfigurationRecordDeserializer(
  item: Record<string, any>,
): Record<string, SecretConfiguration> {
  const result: Record<string, any> = {};
  Object.keys(item).map((key) => {
    result[key] = !item[key] ? item[key] : secretConfigurationDeserializer(item[key]);
  });
  return result;
}

/** Key Vault secret references for a domain. */
export interface SecretConfiguration {
  /** Secret aliases mapped to Key Vault secret URLs, not secret values. If version is not specified, the latest version is used. */
  secrets: Record<string, string>;
}

export function secretConfigurationSerializer(item: SecretConfiguration): any {
  return { secrets: item["secrets"] };
}

export function secretConfigurationDeserializer(item: any): SecretConfiguration {
  return {
    secrets: Object.fromEntries(
      Object.entries(item["secrets"]).map(([k, p]: [string, any]) => [k, p]),
    ),
  };
}

/** Paged collection of SecretStore items */
export interface _PagedSecretStore {
  /** The SecretStore items on this page */
  value: SecretStore[];
  /** The link to the next page of items */
  nextLink?: string;
}

export function _pagedSecretStoreDeserializer(item: any): _PagedSecretStore {
  return {
    value: secretStoreArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function secretStoreArraySerializer(result: Array<SecretStore>): any[] {
  return result.map((item) => {
    return secretStoreSerializer(item);
  });
}

export function secretStoreArrayDeserializer(result: Array<SecretStore>): any[] {
  return result.map((item) => {
    return secretStoreDeserializer(item);
  });
}

/** A reusable browser profile containing saved browser state. */
export interface BrowserProfile {
  /** The browser profile ID in GUID format. */
  readonly id: string;
  /** The name of the browser profile. */
  name: string;
  /** A description of the purpose of the browser profile. */
  description?: string;
  /** The browser type associated with the browser profile. Defaults to Chromium when omitted on creation. Cannot be changed after creation. */
  browserType?: BrowserType;
  /** The operating system associated with the browser profile. Defaults to Linux when omitted on creation. Cannot be changed after creation. */
  operatingSystem?: OS;
  /** The UTC date and time when the browser profile state was last saved. Absent until the profile state is first saved. */
  readonly lastSavedAt?: Date;
  /** The ID of the browser session that last saved the browser profile state. Absent until the profile state is first saved. */
  readonly lastSavedSessionId?: string;
  /** The URI for downloading the most recently saved browser profile archive. Absent until the profile state is first saved. */
  readonly archiveUri?: string;
  /** The SHA-256 hash of the browser profile archive. Absent until the profile state is first saved. */
  readonly archiveSha256?: string;
  /** The read-only creation and modification metadata. */
  readonly systemData: SystemData;
}

export function browserProfileSerializer(item: BrowserProfile): any {
  return {
    name: item["name"],
    description: item["description"],
    browserType: item["browserType"],
    operatingSystem: item["operatingSystem"],
  };
}

export function browserProfileDeserializer(item: any): BrowserProfile {
  return {
    id: item["id"],
    name: item["name"],
    description: item["description"],
    browserType: item["browserType"],
    operatingSystem: item["operatingSystem"],
    lastSavedAt: !item["lastSavedAt"] ? item["lastSavedAt"] : new Date(item["lastSavedAt"]),
    lastSavedSessionId: item["lastSavedSessionId"],
    archiveUri: item["archiveUri"],
    archiveSha256: item["archiveSha256"],
    systemData: systemDataDeserializer(item["systemData"]),
  };
}

/** Paged collection of BrowserProfile items */
export interface _PagedBrowserProfile {
  /** The BrowserProfile items on this page */
  value: BrowserProfile[];
  /** The link to the next page of items */
  nextLink?: string;
}

export function _pagedBrowserProfileDeserializer(item: any): _PagedBrowserProfile {
  return {
    value: browserProfileArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function browserProfileArraySerializer(result: Array<BrowserProfile>): any[] {
  return result.map((item) => {
    return browserProfileSerializer(item);
  });
}

export function browserProfileArrayDeserializer(result: Array<BrowserProfile>): any[] {
  return result.map((item) => {
    return browserProfileDeserializer(item);
  });
}

/** Available versions of the Playwright Service API. */
export enum KnownVersions {
  /** Preview version 2025-07-01-preview with experimental features. */
  V20250701Preview = "2025-07-01-preview",
  /** Stable version 2025-09-01 with general availability features. */
  V20250901 = "2025-09-01",
  /** Preview version 2026-01-01-preview with experimental features. */
  V20260101Preview = "2026-01-01-preview",
  /** Preview version 2026-04-01-preview with experimental features. */
  V20260401Preview = "2026-04-01-preview",
  /** Preview version 2026-06-01-preview with experimental features. */
  V20260601Preview = "2026-06-01-preview",
  /** Preview version 2026-10-01-preview with experimental features. */
  V20261001Preview = "2026-10-01-preview",
  /** Preview version 2026-11-01-preview with Browser Proxy support feature for Playwright workspaces. */
  V20261101Preview = "2026-11-01-preview",
  /** Preview version 2026-12-01-preview with experimental features. */
  V20261201Preview = "2026-12-01-preview",
}
