// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { MigrateContext } from "../../api/migrateContext.js";
import { listByParent, get } from "../../api/sqlGraphAssessmentOptionsOperations/operations.js";
import type {
  SqlGraphAssessmentOptionsOperationsListByParentOptionalParams,
  SqlGraphAssessmentOptionsOperationsGetOptionalParams,
} from "../../api/sqlGraphAssessmentOptionsOperations/options.js";
import type { SqlGraphAssessmentOptions } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a SqlGraphAssessmentOptionsOperations operations. */
export interface SqlGraphAssessmentOptionsOperationsOperations {
  /** List SqlGraphAssessmentOptions resources by AssessmentProject */
  listByParent: (
    resourceGroupName: string,
    projectName: string,
    options?: SqlGraphAssessmentOptionsOperationsListByParentOptionalParams,
  ) => PagedAsyncIterableIterator<SqlGraphAssessmentOptions>;
  /** Get a SqlGraphAssessmentOptions */
  get: (
    resourceGroupName: string,
    projectName: string,
    options?: SqlGraphAssessmentOptionsOperationsGetOptionalParams,
  ) => Promise<SqlGraphAssessmentOptions>;
}

function _getSqlGraphAssessmentOptionsOperations(context: MigrateContext) {
  return {
    listByParent: (
      resourceGroupName: string,
      projectName: string,
      options?: SqlGraphAssessmentOptionsOperationsListByParentOptionalParams,
    ) => listByParent(context, resourceGroupName, projectName, options),
    get: (
      resourceGroupName: string,
      projectName: string,
      options?: SqlGraphAssessmentOptionsOperationsGetOptionalParams,
    ) => get(context, resourceGroupName, projectName, options),
  };
}

export function _getSqlGraphAssessmentOptionsOperationsOperations(
  context: MigrateContext,
): SqlGraphAssessmentOptionsOperationsOperations {
  return {
    ..._getSqlGraphAssessmentOptionsOperations(context),
  };
}
