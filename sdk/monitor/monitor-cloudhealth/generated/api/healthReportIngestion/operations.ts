// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { DataPlaneContext as Client } from "../index.js";
import type { HealthReportPayload, IngestHealthReportResult } from "../../models/models.js";
import {
  entityDiagnosticDefaultErrorDeserializer,
  healthReportPayloadSerializer,
  ingestHealthReportResultDeserializer,
  payloadTooLargeErrorDeserializer,
  unsupportedMediaTypeErrorDeserializer,
  tooManyRequestsErrorDeserializer,
  serviceUnavailableErrorDeserializer,
} from "../../models/models.js";
import { expandUrlTemplate } from "../../static-helpers/urlTemplate.js";
import type { HealthReportIngestionIngestHealthReportOptionalParams } from "./options.js";
import type { StreamableMethod, PathUncheckedResponse } from "@azure-rest/core-client";
import { createRestError, operationOptionsToRequestParameters } from "@azure-rest/core-client";

export function _ingestHealthReportSend(
  context: Client,
  entityName: string,
  body: HealthReportPayload,
  options: HealthReportIngestionIngestHealthReportOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/api/entities/{entityName}/healthReports{?api%2Dversion}",
    {
      entityName: entityName,
      "api%2Dversion": context.apiVersion ?? "2026-10-01-preview",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).post({
    ...operationOptionsToRequestParameters(options),
    contentType: "application/json",
    headers: {
      ...(options?.repeatabilityRequestId !== undefined
        ? { "repeatability-request-id": options?.repeatabilityRequestId }
        : {}),
      ...(options?.repeatabilityFirstSent !== undefined
        ? {
            "repeatability-first-sent": !options?.repeatabilityFirstSent
              ? options?.repeatabilityFirstSent
              : options?.repeatabilityFirstSent.toUTCString(),
          }
        : {}),
      accept: "application/json",
      ...options.requestOptions?.headers,
    },
    body: healthReportPayloadSerializer(body),
  });
}

export async function _ingestHealthReportDeserialize(
  result: PathUncheckedResponse,
): Promise<IngestHealthReportResult> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    const statusCode = Number.parseInt(result.status);
    if (statusCode === 413) {
      if (result.body) {
        error.details = payloadTooLargeErrorDeserializer(result.body);
      }
    } else if (statusCode === 415) {
      if (result.body) {
        error.details = unsupportedMediaTypeErrorDeserializer(result.body);
      }
    } else if (statusCode === 429) {
      if (result.body) {
        error.details = tooManyRequestsErrorDeserializer(result.body);
      }
    } else if (statusCode === 503) {
      if (result.body) {
        error.details = serviceUnavailableErrorDeserializer(result.body);
      }
    } else {
      if (result.body) {
        error.details = entityDiagnosticDefaultErrorDeserializer(result.body);
      }
    }
    throw error;
  }

  return ingestHealthReportResultDeserializer(result.body);
}

/**
 * Durably accept a health report for asynchronous processing.
 * A successful response confirms that the report is safely queued, not that downstream health evaluation has completed.
 * Use the signal history and entity diagnostic operations to observe the resulting health state.
 * A later report for the same signal replaces its current observation while previous values and health states remain available in signal history.
 * Retrying the same logical submission with the same repeatability headers does not ingest the report twice.
 */
export async function ingestHealthReport(
  context: Client,
  entityName: string,
  body: HealthReportPayload,
  options: HealthReportIngestionIngestHealthReportOptionalParams = { requestOptions: {} },
): Promise<IngestHealthReportResult> {
  const result = await _ingestHealthReportSend(context, entityName, body, options);
  return _ingestHealthReportDeserialize(result);
}
