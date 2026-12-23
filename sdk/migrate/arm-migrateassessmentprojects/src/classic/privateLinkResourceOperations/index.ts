// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { MigrateContext } from "../../api/migrateContext.js";
import { listByParent, get } from "../../api/privateLinkResourceOperations/operations.js";
import type {
  PrivateLinkResourceOperationsListByParentOptionalParams,
  PrivateLinkResourceOperationsGetOptionalParams,
} from "../../api/privateLinkResourceOperations/options.js";
import type { PrivateLinkResource } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a PrivateLinkResourceOperations operations. */
export interface PrivateLinkResourceOperationsOperations {
  /** List PrivateLinkResource resources by AssessmentProject */
  listByParent: (
    resourceGroupName: string,
    projectName: string,
    options?: PrivateLinkResourceOperationsListByParentOptionalParams,
  ) => PagedAsyncIterableIterator<PrivateLinkResource>;
  /** Get a PrivateLinkResource */
  get: (
    resourceGroupName: string,
    projectName: string,
    privateLinkResourceName: string,
    options?: PrivateLinkResourceOperationsGetOptionalParams,
  ) => Promise<PrivateLinkResource>;
}

function _getPrivateLinkResourceOperations(context: MigrateContext) {
  return {
    listByParent: (
      resourceGroupName: string,
      projectName: string,
      options?: PrivateLinkResourceOperationsListByParentOptionalParams,
    ) => listByParent(context, resourceGroupName, projectName, options),
    get: (
      resourceGroupName: string,
      projectName: string,
      privateLinkResourceName: string,
      options?: PrivateLinkResourceOperationsGetOptionalParams,
    ) => get(context, resourceGroupName, projectName, privateLinkResourceName, options),
  };
}

export function _getPrivateLinkResourceOperationsOperations(
  context: MigrateContext,
): PrivateLinkResourceOperationsOperations {
  return {
    ..._getPrivateLinkResourceOperations(context),
  };
}
