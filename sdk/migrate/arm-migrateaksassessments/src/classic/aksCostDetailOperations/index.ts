// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { MigrateContext } from "../../api/migrateContext.js";
import { listByParent } from "../../api/aksCostDetailOperations/operations.js";
import type { AKSCostDetailOperationsListByParentOptionalParams } from "../../api/aksCostDetailOperations/options.js";
import type { AKSCostDetail } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a AKSCostDetailOperations operations. */
export interface AKSCostDetailOperationsOperations {
  /** List AKSCostDetail resources by AKSAssessment */
  listByParent: (
    resourceGroupName: string,
    projectName: string,
    assessmentName: string,
    options?: AKSCostDetailOperationsListByParentOptionalParams,
  ) => PagedAsyncIterableIterator<AKSCostDetail>;
}

function _getAKSCostDetailOperations(context: MigrateContext) {
  return {
    listByParent: (
      resourceGroupName: string,
      projectName: string,
      assessmentName: string,
      options?: AKSCostDetailOperationsListByParentOptionalParams,
    ) => listByParent(context, resourceGroupName, projectName, assessmentName, options),
  };
}

export function _getAKSCostDetailOperationsOperations(
  context: MigrateContext,
): AKSCostDetailOperationsOperations {
  return {
    ..._getAKSCostDetailOperations(context),
  };
}
