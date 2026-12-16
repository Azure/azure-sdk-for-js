// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { DataPlaneContext as Client } from "../index.js";
import type { QueryEchoResult } from "../../models/models.js";
import {
  queryEchoResultDeserializer,
  entityDiagnosticDefaultErrorDeserializer,
} from "../../models/models.js";
import { expandUrlTemplate } from "../../static-helpers/urlTemplate.js";
import type { ModelStatusOptionalParams } from "./options.js";
import type { StreamableMethod, PathUncheckedResponse } from "@azure-rest/core-client";
import { createRestError, operationOptionsToRequestParameters } from "@azure-rest/core-client";

export function _statusSend(
  context: Client,
  options: ModelStatusOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/api{?api%2Dversion}",
    {
      "api%2Dversion": context.apiVersion ?? "2026-10-01-preview",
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

export async function _statusDeserialize(result: PathUncheckedResponse): Promise<QueryEchoResult> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = entityDiagnosticDefaultErrorDeserializer(result.body);
    }

    throw error;
  }

  return queryEchoResultDeserializer(result.body);
}

/** Return whether the health model exists and its current health state. */
export async function status(
  context: Client,
  options: ModelStatusOptionalParams = { requestOptions: {} },
): Promise<QueryEchoResult> {
  const result = await _statusSend(context, options);
  return _statusDeserialize(result);
}
