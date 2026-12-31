// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { AzureSupportedClouds } from "./static-helpers/cloudSettingHelpers.js";
import { AzureClouds } from "./static-helpers/cloudSettingHelpers.js";
import type {
  PageSettings,
  ContinuablePage,
  PagedAsyncIterableIterator,
} from "./static-helpers/pagingHelpers.js";

export { MongoClusterManagementClient } from "./mongoClusterManagementClient.js";
export type { RestorePollerOptions } from "./restorePollerHelpers.js";
export { restorePoller } from "./restorePollerHelpers.js";
export type {
  Operation,
  OperationDisplay,
  Origin,
  ActionType,
  ErrorResponse,
  ErrorDetail,
  ErrorAdditionalInfo,
  MongoCluster,
  MongoClusterProperties,
  CreateMode,
  MongoClusterRestoreParameters,
  MongoClusterReplicaParameters,
  AdministratorProperties,
  ProvisioningState,
  MongoClusterStatus,
  PublicNetworkAccess,
  HighAvailabilityProperties,
  HighAvailabilityMode,
  StorageProperties,
  StorageType,
  ShardingProperties,
  ComputeProperties,
  BackupProperties,
  DataApiProperties,
  DataApiMode,
  PrivateEndpointConnection,
  PrivateEndpointConnectionProperties,
  PrivateEndpoint,
  PrivateLinkServiceConnectionState,
  PrivateEndpointServiceConnectionStatus,
  PrivateEndpointConnectionProvisioningState,
  PreviewFeature,
  ReplicationProperties,
  ReplicationRole,
  ReplicationState,
  AuthConfigProperties,
  AuthenticationMode,
  EncryptionProperties,
  CustomerManagedKeyEncryptionProperties,
  KeyEncryptionKeyIdentity,
  KeyEncryptionKeyIdentityType,
  NetworkBypassMode,
  ServiceManagedFailoverProperties,
  ServiceManagedFailoverMode,
  ManagedServiceIdentity,
  ManagedServiceIdentityType,
  UserAssignedIdentity,
  Resource,
  SystemData,
  CreatedByType,
  TrackedResource,
  MongoClusterUpdate,
  MongoClusterUpdateProperties,
  ListConnectionStringsResult,
  ConnectionString,
  CheckNameAvailabilityRequest,
  CheckNameAvailabilityResponse,
  CheckNameAvailabilityReason,
  PromoteReplicaRequest,
  PromoteOption,
  PromoteMode,
  FirewallRule,
  FirewallRuleProperties,
  ProxyResource,
  PrivateEndpointConnectionResource,
  PrivateLinkResource,
  PrivateLinkResourceProperties,
  Replica,
  User,
  UserProperties,
  IdentityProvider,
  IdentityProviderUnion,
  IdentityProviderType,
  EntraIdentityProvider,
  EntraIdentityProviderProperties,
  EntraPrincipalType,
  DatabaseRole,
  UserRole,
} from "./models/index.js";
export {
  KnownOrigin,
  KnownActionType,
  KnownCreateMode,
  KnownProvisioningState,
  KnownMongoClusterStatus,
  KnownPublicNetworkAccess,
  KnownHighAvailabilityMode,
  KnownStorageType,
  KnownDataApiMode,
  KnownPrivateEndpointServiceConnectionStatus,
  KnownPrivateEndpointConnectionProvisioningState,
  KnownPreviewFeature,
  KnownReplicationRole,
  KnownReplicationState,
  KnownAuthenticationMode,
  KnownKeyEncryptionKeyIdentityType,
  KnownNetworkBypassMode,
  KnownServiceManagedFailoverMode,
  KnownManagedServiceIdentityType,
  KnownCreatedByType,
  KnownCheckNameAvailabilityReason,
  KnownPromoteOption,
  KnownPromoteMode,
  KnownIdentityProviderType,
  KnownEntraPrincipalType,
  KnownUserRole,
  KnownVersions,
} from "./models/index.js";
export type { MongoClusterManagementClientOptionalParams } from "./api/index.js";
export type {
  FirewallRulesListByMongoClusterOptionalParams,
  FirewallRulesDeleteOptionalParams,
  FirewallRulesCreateOrUpdateOptionalParams,
  FirewallRulesGetOptionalParams,
} from "./api/firewallRules/index.js";
export type {
  MongoClustersPromoteOptionalParams,
  MongoClustersCheckNameAvailabilityOptionalParams,
  MongoClustersListConnectionStringsOptionalParams,
  MongoClustersListOptionalParams,
  MongoClustersListByResourceGroupOptionalParams,
  MongoClustersDeleteOptionalParams,
  MongoClustersUpdateOptionalParams,
  MongoClustersCreateOrUpdateOptionalParams,
  MongoClustersGetOptionalParams,
} from "./api/mongoClusters/index.js";
export type { OperationsListOptionalParams } from "./api/operations/index.js";
export type {
  PrivateEndpointConnectionsDeleteOptionalParams,
  PrivateEndpointConnectionsCreateOptionalParams,
  PrivateEndpointConnectionsGetOptionalParams,
  PrivateEndpointConnectionsListByMongoClusterOptionalParams,
} from "./api/privateEndpointConnections/index.js";
export type { PrivateLinksListByMongoClusterOptionalParams } from "./api/privateLinks/index.js";
export type { ReplicasListByParentOptionalParams } from "./api/replicas/index.js";
export type {
  UsersListByMongoClusterOptionalParams,
  UsersDeleteOptionalParams,
  UsersCreateOrUpdateOptionalParams,
  UsersGetOptionalParams,
} from "./api/users/index.js";
export type {
  FirewallRulesOperations,
  MongoClustersOperations,
  OperationsOperations,
  PrivateEndpointConnectionsOperations,
  PrivateLinksOperations,
  ReplicasOperations,
  UsersOperations,
} from "./classic/index.js";
export type { PageSettings, ContinuablePage, PagedAsyncIterableIterator };
export { AzureClouds };
export type { AzureSupportedClouds };
export { RestError, isRestError } from "@azure/core-rest-pipeline";
