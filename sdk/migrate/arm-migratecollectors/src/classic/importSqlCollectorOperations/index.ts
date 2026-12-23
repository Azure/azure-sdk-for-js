// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { MigrateContext } from "../../api/migrateContext.js";
import {
  $delete,
  create,
  listByParent,
  get,
} from "../../api/importSqlCollectorOperations/operations.js";
import type {
  ImportSqlCollectorOperationsDeleteOptionalParams,
  ImportSqlCollectorOperationsCreateOptionalParams,
  ImportSqlCollectorOperationsListByParentOptionalParams,
  ImportSqlCollectorOperationsGetOptionalParams,
} from "../../api/importSqlCollectorOperations/options.js";
import type { ImportSqlCollector } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import type { PollerLike, OperationState } from "@azure/core-lro";

/** Interface representing a ImportSqlCollectorOperations operations. */
export interface ImportSqlCollectorOperationsOperations {
  /** Delete a ImportSqlCollector */
  delete: (
    resourceGroupName: string,
    projectName: string,
    importSqlCollectorsName: string,
    options?: ImportSqlCollectorOperationsDeleteOptionalParams,
  ) => Promise<void>;
  /** Create a ImportSqlCollector */
  create: (
    resourceGroupName: string,
    projectName: string,
    importSqlCollectorsName: string,
    resource: ImportSqlCollector,
    options?: ImportSqlCollectorOperationsCreateOptionalParams,
  ) => PollerLike<OperationState<ImportSqlCollector>, ImportSqlCollector>;
  /** List ImportSqlCollector resources by AssessmentProject */
  listByParent: (
    resourceGroupName: string,
    projectName: string,
    options?: ImportSqlCollectorOperationsListByParentOptionalParams,
  ) => PagedAsyncIterableIterator<ImportSqlCollector>;
  /** Get a ImportSqlCollector */
  get: (
    resourceGroupName: string,
    projectName: string,
    importSqlCollectorsName: string,
    options?: ImportSqlCollectorOperationsGetOptionalParams,
  ) => Promise<ImportSqlCollector>;
}

function _getImportSqlCollectorOperations(context: MigrateContext) {
  return {
    delete: (
      resourceGroupName: string,
      projectName: string,
      importSqlCollectorsName: string,
      options?: ImportSqlCollectorOperationsDeleteOptionalParams,
    ) => $delete(context, resourceGroupName, projectName, importSqlCollectorsName, options),
    create: (
      resourceGroupName: string,
      projectName: string,
      importSqlCollectorsName: string,
      resource: ImportSqlCollector,
      options?: ImportSqlCollectorOperationsCreateOptionalParams,
    ) =>
      create(context, resourceGroupName, projectName, importSqlCollectorsName, resource, options),
    listByParent: (
      resourceGroupName: string,
      projectName: string,
      options?: ImportSqlCollectorOperationsListByParentOptionalParams,
    ) => listByParent(context, resourceGroupName, projectName, options),
    get: (
      resourceGroupName: string,
      projectName: string,
      importSqlCollectorsName: string,
      options?: ImportSqlCollectorOperationsGetOptionalParams,
    ) => get(context, resourceGroupName, projectName, importSqlCollectorsName, options),
  };
}

export function _getImportSqlCollectorOperationsOperations(
  context: MigrateContext,
): ImportSqlCollectorOperationsOperations {
  return {
    ..._getImportSqlCollectorOperations(context),
  };
}
