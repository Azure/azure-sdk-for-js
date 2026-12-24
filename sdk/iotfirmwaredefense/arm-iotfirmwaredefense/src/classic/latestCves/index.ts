// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { IoTFirmwareDefenseContext } from "../../api/ioTFirmwareDefenseContext.js";
import { listByFirmware } from "../../api/latestCves/operations.js";
import type { LatestCvesListByFirmwareOptionalParams } from "../../api/latestCves/options.js";
import type { LatestCveResource } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a LatestCves operations. */
export interface LatestCvesOperations {
  /** Lists the latest CVE analysis results of a firmware, including how each CVE changed relative to the prior CVE analysis. */
  listByFirmware: (
    resourceGroupName: string,
    workspaceName: string,
    firmwareId: string,
    options?: LatestCvesListByFirmwareOptionalParams,
  ) => PagedAsyncIterableIterator<LatestCveResource>;
}

function _getLatestCves(context: IoTFirmwareDefenseContext) {
  return {
    listByFirmware: (
      resourceGroupName: string,
      workspaceName: string,
      firmwareId: string,
      options?: LatestCvesListByFirmwareOptionalParams,
    ) => listByFirmware(context, resourceGroupName, workspaceName, firmwareId, options),
  };
}

export function _getLatestCvesOperations(context: IoTFirmwareDefenseContext): LatestCvesOperations {
  return {
    ..._getLatestCves(context),
  };
}
