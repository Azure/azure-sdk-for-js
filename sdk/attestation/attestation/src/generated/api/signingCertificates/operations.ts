// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { AttestationServiceContext as Client } from "../index.js";
import { JsonWebKeySet, jsonWebKeySetDeserializer } from "../../models/models.js";
import { expandUrlTemplate } from "../../static-helpers/urlTemplate.js";
import { SigningCertificatesGetOptionalParams } from "./options.js";
import {
  StreamableMethod,
  PathUncheckedResponse,
  createRestError,
  operationOptionsToRequestParameters,
} from "@azure-rest/core-client";

export function _getSend(
  context: Client,
  options: SigningCertificatesGetOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/certs{?api%2Dversion}",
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
      headers: {
        accept: "application/jwk+json, application/json",
        ...options.requestOptions?.headers,
      },
    });
}

export async function _getDeserialize(result: PathUncheckedResponse): Promise<JsonWebKeySet> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    throw createRestError(result);
  }

  return jsonWebKeySetDeserializer(result.body);
}

/** Retrieves metadata signing certificates in use by the attestation service */
export async function get(
  context: Client,
  options: SigningCertificatesGetOptionalParams = { requestOptions: {} },
): Promise<JsonWebKeySet> {
  const result = await _getSend(context, options);
  return _getDeserialize(result);
}
