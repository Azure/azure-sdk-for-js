// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { AttestationServiceContext as Client } from "../index.js";
import {
  TcbBaselineResult,
  tcbBaselineResultDeserializer,
  AttestationType,
} from "../../models/models.js";
import { expandUrlTemplate } from "../../static-helpers/urlTemplate.js";
import { TcbBaselinesGetOptionalParams } from "./options.js";
import {
  StreamableMethod,
  PathUncheckedResponse,
  createRestError,
  operationOptionsToRequestParameters,
} from "@azure-rest/core-client";

export function _getSend(
  context: Client,
  attestationType: AttestationType,
  options: TcbBaselinesGetOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/tcbbaselines/{attestationType}{?api%2Dversion,baselineVersion}",
    {
      attestationType: attestationType,
      "api%2Dversion": context.apiVersion ?? "2027-01-01-preview",
      baselineVersion: options?.baselineVersion,
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context
    .path(path)
    .get({
      ...operationOptionsToRequestParameters(options),
      headers: { accept: "application/json", ...options.requestOptions?.headers },
    });
}

export async function _getDeserialize(result: PathUncheckedResponse): Promise<TcbBaselineResult> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    throw createRestError(result);
  }

  return tcbBaselineResultDeserializer(result.body);
}

/**
 * Retrieves a list of all Azure supported baseline details for the a TEE type
 * along with an indication of which one is in enforced for the attestation
 * provider.
 */
export async function get(
  context: Client,
  attestationType: AttestationType,
  options: TcbBaselinesGetOptionalParams = { requestOptions: {} },
): Promise<TcbBaselineResult> {
  const result = await _getSend(context, attestationType, options);
  return _getDeserialize(result);
}
