// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { DataPlaneContext } from "../../api/dataPlaneContext.js";
import { list } from "../../api/signalHistory/operations.js";
import type { SignalHistoryListOptionalParams } from "../../api/signalHistory/options.js";
import type { SignalHistoryDataPoint } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a SignalHistory operations. */
export interface SignalHistoryOperations {
  /** Return the data points recorded for an entity's signal, newest first. */
  list: (
    entityName: string,
    signalName: string,
    options?: SignalHistoryListOptionalParams,
  ) => PagedAsyncIterableIterator<SignalHistoryDataPoint>;
}

function _getSignalHistory(context: DataPlaneContext) {
  return {
    list: (entityName: string, signalName: string, options?: SignalHistoryListOptionalParams) =>
      list(context, entityName, signalName, options),
  };
}

export function _getSignalHistoryOperations(context: DataPlaneContext): SignalHistoryOperations {
  return {
    ..._getSignalHistory(context),
  };
}
