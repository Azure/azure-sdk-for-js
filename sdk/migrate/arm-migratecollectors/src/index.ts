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
  HypervCollector,
  CollectorPropertiesBaseWithAgent,
  ProvisioningState,
  CollectorAgentPropertiesBase,
  CollectorAgentSpnPropertiesBase,
  ProxyResource,
  Resource,
  SystemData,
  CreatedByType,
  ErrorResponse,
  ErrorDetail,
  ErrorAdditionalInfo,
  VmwareCollector,
  ServerCollector,
  ImportCollector,
  CollectorPropertiesBase,
  SqlCollector,
  ImportSqlCollector,
  ImportSqlCollectorProperties,
  WebAppCollector,
} from "./models/index.js";
export {
  KnownProvisioningState,
  KnownCreatedByType,
  KnownCollectorApiVersions,
} from "./models/index.js";
export type { MigrateClientOptionalParams } from "./api/index.js";
export type {
  HypervCollectorsOperationsDeleteOptionalParams,
  HypervCollectorsOperationsCreateOptionalParams,
  HypervCollectorsOperationsListByParentOptionalParams,
  HypervCollectorsOperationsGetOptionalParams,
} from "./api/hypervCollectorsOperations/index.js";
export type {
  ImportCollectorsOperationsDeleteOptionalParams,
  ImportCollectorsOperationsCreateOptionalParams,
  ImportCollectorsOperationsListByParentOptionalParams,
  ImportCollectorsOperationsGetOptionalParams,
} from "./api/importCollectorsOperations/index.js";
export type {
  ImportSqlCollectorOperationsDeleteOptionalParams,
  ImportSqlCollectorOperationsCreateOptionalParams,
  ImportSqlCollectorOperationsListByParentOptionalParams,
  ImportSqlCollectorOperationsGetOptionalParams,
} from "./api/importSqlCollectorOperations/index.js";
export type {
  ServerCollectorsOperationsDeleteOptionalParams,
  ServerCollectorsOperationsCreateOptionalParams,
  ServerCollectorsOperationsListByParentOptionalParams,
  ServerCollectorsOperationsGetOptionalParams,
} from "./api/serverCollectorsOperations/index.js";
export type {
  SqlCollectorOperationsDeleteOptionalParams,
  SqlCollectorOperationsCreateOptionalParams,
  SqlCollectorOperationsListByParentOptionalParams,
  SqlCollectorOperationsGetOptionalParams,
} from "./api/sqlCollectorOperations/index.js";
export type {
  VmwareCollectorsOperationsDeleteOptionalParams,
  VmwareCollectorsOperationsCreateOptionalParams,
  VmwareCollectorsOperationsListByParentOptionalParams,
  VmwareCollectorsOperationsGetOptionalParams,
} from "./api/vmwareCollectorsOperations/index.js";
export type {
  WebAppCollectorOperationsDeleteOptionalParams,
  WebAppCollectorOperationsCreateOptionalParams,
  WebAppCollectorOperationsListByParentOptionalParams,
  WebAppCollectorOperationsGetOptionalParams,
} from "./api/webAppCollectorOperations/index.js";
export type {
  HypervCollectorsOperationsOperations,
  ImportCollectorsOperationsOperations,
  ImportSqlCollectorOperationsOperations,
  ServerCollectorsOperationsOperations,
  SqlCollectorOperationsOperations,
  VmwareCollectorsOperationsOperations,
  WebAppCollectorOperationsOperations,
} from "./classic/index.js";
export type { PageSettings, ContinuablePage, PagedAsyncIterableIterator };
export { AzureClouds };
export type { AzureSupportedClouds };
export { RestError, isRestError } from "@azure/core-rest-pipeline";
