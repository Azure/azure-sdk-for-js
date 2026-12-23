// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { MigrateContext } from "../../api/migrateContext.js";
import { listByParent, get } from "../../api/webAppGraphAssessmentOptionsOperations/operations.js";
import type {
  WebAppGraphAssessmentOptionsOperationsListByParentOptionalParams,
  WebAppGraphAssessmentOptionsOperationsGetOptionalParams,
} from "../../api/webAppGraphAssessmentOptionsOperations/options.js";
import type { WepAppGraphAssessmentOptions } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a WebAppGraphAssessmentOptionsOperations operations. */
export interface WebAppGraphAssessmentOptionsOperationsOperations {
  /** List WepAppGraphAssessmentOptions resources by AssessmentProject */
  listByParent: (
    resourceGroupName: string,
    projectName: string,
    options?: WebAppGraphAssessmentOptionsOperationsListByParentOptionalParams,
  ) => PagedAsyncIterableIterator<WepAppGraphAssessmentOptions>;
  /** Get a WepAppGraphAssessmentOptions */
  get: (
    resourceGroupName: string,
    projectName: string,
    options?: WebAppGraphAssessmentOptionsOperationsGetOptionalParams,
  ) => Promise<WepAppGraphAssessmentOptions>;
}

function _getWebAppGraphAssessmentOptionsOperations(context: MigrateContext) {
  return {
    listByParent: (
      resourceGroupName: string,
      projectName: string,
      options?: WebAppGraphAssessmentOptionsOperationsListByParentOptionalParams,
    ) => listByParent(context, resourceGroupName, projectName, options),
    get: (
      resourceGroupName: string,
      projectName: string,
      options?: WebAppGraphAssessmentOptionsOperationsGetOptionalParams,
    ) => get(context, resourceGroupName, projectName, options),
  };
}

export function _getWebAppGraphAssessmentOptionsOperationsOperations(
  context: MigrateContext,
): WebAppGraphAssessmentOptionsOperationsOperations {
  return {
    ..._getWebAppGraphAssessmentOptionsOperations(context),
  };
}
