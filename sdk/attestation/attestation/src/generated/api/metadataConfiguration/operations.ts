// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { AttestationServiceContext as Client } from "../index.js";
import {
  OpenIDConfigurationResponse,
  openIDConfigurationResponseDeserializer,
} from "../../models/models.js";
import { expandUrlTemplate } from "../../static-helpers/urlTemplate.js";
import { MetadataConfigurationGetOptionalParams } from "./options.js";
import {
  StreamableMethod,
  PathUncheckedResponse,
  createRestError,
  operationOptionsToRequestParameters,
} from "@azure-rest/core-client";

export function _getSend(
  context: Client,
  options: MetadataConfigurationGetOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/.well-known/openid-configuration{?api%2Dversion}",
    {
      "api%2Dversion": context.apiVersion ?? "2027-01-01-preview",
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

export async function _getDeserialize(
  result: PathUncheckedResponse,
): Promise<OpenIDConfigurationResponse> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    throw createRestError(result);
  }

  return openIDConfigurationResponseDeserializer(result.body);
}

/**
 * Retrieves metadata about the attestation signing keys in use by the attestation
 * service
 */
export async function get(
  context: Client,
  options: MetadataConfigurationGetOptionalParams = { requestOptions: {} },
): Promise<OpenIDConfigurationResponse> {
  const result = await _getSend(context, options);
  return _getDeserialize(result);
}
