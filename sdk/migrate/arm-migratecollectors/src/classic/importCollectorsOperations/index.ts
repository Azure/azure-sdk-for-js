// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { MigrateContext } from "../../api/migrateContext.js";
import {
  $delete,
  create,
  listByParent,
  get,
} from "../../api/importCollectorsOperations/operations.js";
import type {
  ImportCollectorsOperationsDeleteOptionalParams,
  ImportCollectorsOperationsCreateOptionalParams,
  ImportCollectorsOperationsListByParentOptionalParams,
  ImportCollectorsOperationsGetOptionalParams,
} from "../../api/importCollectorsOperations/options.js";
import type { ImportCollector } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import type { PollerLike, OperationState } from "@azure/core-lro";

/** Interface representing a ImportCollectorsOperations operations. */
export interface ImportCollectorsOperationsOperations {
  /** Delete a ImportCollector */
  delete: (
    resourceGroupName: string,
    projectName: string,
    importCollectorName: string,
    options?: ImportCollectorsOperationsDeleteOptionalParams,
  ) => Promise<void>;
  /** Create a ImportCollector */
  create: (
    resourceGroupName: string,
    projectName: string,
    importCollectorName: string,
    resource: ImportCollector,
    options?: ImportCollectorsOperationsCreateOptionalParams,
  ) => PollerLike<OperationState<ImportCollector>, ImportCollector>;
  /** List ImportCollector resources by AssessmentProject */
  listByParent: (
    resourceGroupName: string,
    projectName: string,
    options?: ImportCollectorsOperationsListByParentOptionalParams,
  ) => PagedAsyncIterableIterator<ImportCollector>;
  /** Get a ImportCollector */
  get: (
    resourceGroupName: string,
    projectName: string,
    importCollectorName: string,
    options?: ImportCollectorsOperationsGetOptionalParams,
  ) => Promise<ImportCollector>;
}

function _getImportCollectorsOperations(context: MigrateContext) {
  return {
    delete: (
      resourceGroupName: string,
      projectName: string,
      importCollectorName: string,
      options?: ImportCollectorsOperationsDeleteOptionalParams,
    ) => $delete(context, resourceGroupName, projectName, importCollectorName, options),
    create: (
      resourceGroupName: string,
      projectName: string,
      importCollectorName: string,
      resource: ImportCollector,
      options?: ImportCollectorsOperationsCreateOptionalParams,
    ) => create(context, resourceGroupName, projectName, importCollectorName, resource, options),
    listByParent: (
      resourceGroupName: string,
      projectName: string,
      options?: ImportCollectorsOperationsListByParentOptionalParams,
    ) => listByParent(context, resourceGroupName, projectName, options),
    get: (
      resourceGroupName: string,
      projectName: string,
      importCollectorName: string,
      options?: ImportCollectorsOperationsGetOptionalParams,
    ) => get(context, resourceGroupName, projectName, importCollectorName, options),
  };
}

export function _getImportCollectorsOperationsOperations(
  context: MigrateContext,
): ImportCollectorsOperationsOperations {
  return {
    ..._getImportCollectorsOperations(context),
  };
}
