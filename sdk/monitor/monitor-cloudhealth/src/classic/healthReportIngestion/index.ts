// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { DataPlaneContext } from "../../api/dataPlaneContext.js";
import { ingestHealthReport } from "../../api/healthReportIngestion/operations.js";
import type { HealthReportIngestionIngestHealthReportOptionalParams } from "../../api/healthReportIngestion/options.js";
import type { HealthReportPayload, IngestHealthReportResult } from "../../models/models.js";

/** Interface representing a HealthReportIngestion operations. */
export interface HealthReportIngestionOperations {
  /**
   * Durably accept a health report for asynchronous processing.
   * A successful response confirms that the report is safely queued, not that downstream health evaluation has completed.
   * Use the signal history and entity diagnostic operations to observe the resulting health state.
   * A later report for the same signal replaces its current observation while previous values and health states remain available in signal history.
   * Retrying the same logical submission with the same repeatability headers does not ingest the report twice.
   */
  ingestHealthReport: (
    entityName: string,
    body: HealthReportPayload,
    options?: HealthReportIngestionIngestHealthReportOptionalParams,
  ) => Promise<IngestHealthReportResult>;
}

function _getHealthReportIngestion(context: DataPlaneContext) {
  return {
    ingestHealthReport: (
      entityName: string,
      body: HealthReportPayload,
      options?: HealthReportIngestionIngestHealthReportOptionalParams,
    ) => ingestHealthReport(context, entityName, body, options),
  };
}

export function _getHealthReportIngestionOperations(
  context: DataPlaneContext,
): HealthReportIngestionOperations {
  return {
    ..._getHealthReportIngestion(context),
  };
}
