// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { MigrateContext } from "../../api/migrateContext.js";
import { listByParent, get } from "../../api/aksClusterOperations/operations.js";
import type {
  AKSClusterOperationsListByParentOptionalParams,
  AKSClusterOperationsGetOptionalParams,
} from "../../api/aksClusterOperations/options.js";
import type { AKSCluster } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a AKSClusterOperations operations. */
export interface AKSClusterOperationsOperations {
  /** List AKSCluster resources by AKSAssessment */
  listByParent: (
    resourceGroupName: string,
    projectName: string,
    assessmentName: string,
    options?: AKSClusterOperationsListByParentOptionalParams,
  ) => PagedAsyncIterableIterator<AKSCluster>;
  /** Get a AKSCluster */
  get: (
    resourceGroupName: string,
    projectName: string,
    assessmentName: string,
    clusterName: string,
    options?: AKSClusterOperationsGetOptionalParams,
  ) => Promise<AKSCluster>;
}

function _getAKSClusterOperations(context: MigrateContext) {
  return {
    listByParent: (
      resourceGroupName: string,
      projectName: string,
      assessmentName: string,
      options?: AKSClusterOperationsListByParentOptionalParams,
    ) => listByParent(context, resourceGroupName, projectName, assessmentName, options),
    get: (
      resourceGroupName: string,
      projectName: string,
      assessmentName: string,
      clusterName: string,
      options?: AKSClusterOperationsGetOptionalParams,
    ) => get(context, resourceGroupName, projectName, assessmentName, clusterName, options),
  };
}

export function _getAKSClusterOperationsOperations(
  context: MigrateContext,
): AKSClusterOperationsOperations {
  return {
    ..._getAKSClusterOperations(context),
  };
}
