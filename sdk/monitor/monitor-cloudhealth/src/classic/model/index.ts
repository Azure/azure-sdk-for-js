// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { DataPlaneContext } from "../../api/dataPlaneContext.js";
import { status } from "../../api/model/operations.js";
import type { ModelStatusOptionalParams } from "../../api/model/options.js";
import type { QueryEchoResult } from "../../models/models.js";

/** Interface representing a Model operations. */
export interface ModelOperations {
  /** Return whether the health model exists and its current health state. */
  status: (options?: ModelStatusOptionalParams) => Promise<QueryEchoResult>;
}

function _getModel(context: DataPlaneContext) {
  return {
    status: (options?: ModelStatusOptionalParams) => status(context, options),
  };
}

export function _getModelOperations(context: DataPlaneContext): ModelOperations {
  return {
    ..._getModel(context),
  };
}
