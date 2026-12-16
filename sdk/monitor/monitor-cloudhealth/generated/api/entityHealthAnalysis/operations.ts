// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { DataPlaneContext as Client } from "../index.js";
import type { EntityHealthAnalysisQueryResult } from "../../models/models.js";
import {
  entityDiagnosticDefaultErrorDeserializer,
  entityHealthAnalysisQueryResultDeserializer,
} from "../../models/models.js";
import { expandUrlTemplate } from "../../static-helpers/urlTemplate.js";
import type { EntityHealthAnalysisGetHealthAnalysisOptionalParams } from "./options.js";
import type { StreamableMethod, PathUncheckedResponse } from "@azure-rest/core-client";
import { createRestError, operationOptionsToRequestParameters } from "@azure-rest/core-client";

export function _getHealthAnalysisSend(
  context: Client,
  entityName: string,
  lookbacks: string[],
  options: EntityHealthAnalysisGetHealthAnalysisOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/api/entities/{entityName}/healthAnalysis{?api%2Dversion,endAt,lookbacks,timestamp}",
    {
      entityName: entityName,
      "api%2Dversion": context.apiVersion ?? "2026-10-01-preview",
      endAt: !options?.endAt ? options?.endAt : options?.endAt.toISOString(),
      lookbacks: lookbacks.map((p: any) => {
        return p;
      }),
      timestamp: !options?.timestamp ? options?.timestamp : options?.timestamp.toISOString(),
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).get({
    ...operationOptionsToRequestParameters(options),
    headers: { accept: "application/json", ...options.requestOptions?.headers },
  });
}

export async function _getHealthAnalysisDeserialize(
  result: PathUncheckedResponse,
): Promise<EntityHealthAnalysisQueryResult> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = entityDiagnosticDefaultErrorDeserializer(result.body);
    }

    throw error;
  }

  return entityHealthAnalysisQueryResultDeserializer(result.body);
}

/** Calculate health-state durations and evaluate the entity's configured Health Objective over one or more lookback windows. */
export async function getHealthAnalysis(
  context: Client,
  entityName: string,
  lookbacks: string[],
  options: EntityHealthAnalysisGetHealthAnalysisOptionalParams = { requestOptions: {} },
): Promise<EntityHealthAnalysisQueryResult> {
  const result = await _getHealthAnalysisSend(context, entityName, lookbacks, options);
  return _getHealthAnalysisDeserialize(result);
}
