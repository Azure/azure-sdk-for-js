// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { AzureSupportedClouds } from "./static-helpers/cloudSettingHelpers.js";
import { AzureClouds } from "./static-helpers/cloudSettingHelpers.js";
import type {
  PageSettings,
  ContinuablePage,
  PagedAsyncIterableIterator,
} from "./static-helpers/pagingHelpers.js";

export { MigrateClient } from "./migrateClient.js";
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
  AssessmentProject,
  ProjectProperties,
  ProvisioningState,
  ProjectStatus,
  PrivateEndpointConnection,
  PrivateEndpointConnectionProperties,
  PrivateEndpoint,
  PrivateLinkServiceConnectionState,
  PrivateEndpointServiceConnectionStatus,
  PrivateEndpointConnectionProvisioningState,
  ProxyResource,
  Resource,
  SystemData,
  CreatedByType,
  TrackedResource,
  AssessmentProjectUpdate,
  ProjectUpdateProperties,
  AssessmentProjectSummary,
  AssessmentProjectSummaryProperties,
  ErrorSummary,
  PrivateLinkResource,
  PrivateLinkResourceProperties,
} from "./models/index.js";
export {
  KnownOrigin,
  KnownActionType,
  KnownProvisioningState,
  KnownProjectStatus,
  KnownPrivateEndpointServiceConnectionStatus,
  KnownPrivateEndpointConnectionProvisioningState,
  KnownCreatedByType,
  KnownAssessmentProjectApiVersions,
} from "./models/index.js";
export type { MigrateClientOptionalParams } from "./api/index.js";
export type {
  AssessmentProjectsOperationsListBySubscriptionOptionalParams,
  AssessmentProjectsOperationsListByParentOptionalParams,
  AssessmentProjectsOperationsDeleteOptionalParams,
  AssessmentProjectsOperationsUpdateOptionalParams,
  AssessmentProjectsOperationsCreateOptionalParams,
  AssessmentProjectsOperationsGetOptionalParams,
} from "./api/assessmentProjectsOperations/index.js";
export type {
  AssessmentProjectSummaryOperationsListByParentOptionalParams,
  AssessmentProjectSummaryOperationsGetOptionalParams,
} from "./api/assessmentProjectSummaryOperations/index.js";
export type { OperationsListOptionalParams } from "./api/operations/index.js";
export type {
  PrivateEndpointConnectionOperationsDeleteOptionalParams,
  PrivateEndpointConnectionOperationsUpdateOptionalParams,
  PrivateEndpointConnectionOperationsListByParentOptionalParams,
  PrivateEndpointConnectionOperationsGetOptionalParams,
} from "./api/privateEndpointConnectionOperations/index.js";
export type {
  PrivateLinkResourceOperationsListByParentOptionalParams,
  PrivateLinkResourceOperationsGetOptionalParams,
} from "./api/privateLinkResourceOperations/index.js";
export type {
  AssessmentProjectsOperationsOperations,
  AssessmentProjectSummaryOperationsOperations,
  OperationsOperations,
  PrivateEndpointConnectionOperationsOperations,
  PrivateLinkResourceOperationsOperations,
} from "./classic/index.js";
export type { PageSettings, ContinuablePage, PagedAsyncIterableIterator };
export { AzureClouds };
export type { AzureSupportedClouds };
export { RestError, isRestError } from "@azure/core-rest-pipeline";
