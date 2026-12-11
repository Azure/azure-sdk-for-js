// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { DataPlaneContext } from "../../api/dataPlaneContext.js";
import { getHealthAnalysis } from "../../api/entityHealthAnalysis/operations.js";
import type { EntityHealthAnalysisGetHealthAnalysisOptionalParams } from "../../api/entityHealthAnalysis/options.js";
import type { EntityHealthAnalysisQueryResult } from "../../models/models.js";

/** Interface representing a EntityHealthAnalysis operations. */
export interface EntityHealthAnalysisOperations {
  /** Calculate health-state durations and evaluate the entity's configured Health Objective over one or more lookback windows. */
  getHealthAnalysis: (
    entityName: string,
    lookbacks: string[],
    options?: EntityHealthAnalysisGetHealthAnalysisOptionalParams,
  ) => Promise<EntityHealthAnalysisQueryResult>;
}

function _getEntityHealthAnalysis(context: DataPlaneContext) {
  return {
    getHealthAnalysis: (
      entityName: string,
      lookbacks: string[],
      options?: EntityHealthAnalysisGetHealthAnalysisOptionalParams,
    ) => getHealthAnalysis(context, entityName, lookbacks, options),
  };
}

export function _getEntityHealthAnalysisOperations(
  context: DataPlaneContext,
): EntityHealthAnalysisOperations {
  return {
    ..._getEntityHealthAnalysis(context),
  };
}
