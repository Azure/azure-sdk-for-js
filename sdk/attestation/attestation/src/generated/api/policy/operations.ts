// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { AttestationServiceContext as Client } from "../index.js";
import {
  PolicyResponse,
  policyResponseDeserializer,
  AttestationType,
} from "../../models/models.js";
import { expandUrlTemplate } from "../../static-helpers/urlTemplate.js";
import {
  PolicyResetOptionalParams,
  PolicySetOptionalParams,
  PolicyGetOptionalParams,
} from "./options.js";
import {
  StreamableMethod,
  PathUncheckedResponse,
  createRestError,
  operationOptionsToRequestParameters,
} from "@azure-rest/core-client";

export function _resetSend(
  context: Client,
  attestationType: AttestationType,
  policyJws: string,
  options: PolicyResetOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/policies/{attestationType}:reset{?api%2Dversion}",
    {
      attestationType: attestationType,
      "api%2Dversion": context.apiVersion ?? "2027-01-01-preview",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context
    .path(path)
    .post({
      ...operationOptionsToRequestParameters(options),
      contentType: "text/plain",
      headers: { accept: "application/json", ...options.requestOptions?.headers },
      body: policyJws,
    });
}

export async function _resetDeserialize(result: PathUncheckedResponse): Promise<PolicyResponse> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    throw createRestError(result);
  }

  return policyResponseDeserializer(result.body);
}

/**
 * Resets the attestation policy for the specified tenant and reverts to the
 * default policy.
 */
export async function reset(
  context: Client,
  attestationType: AttestationType,
  policyJws: string,
  options: PolicyResetOptionalParams = { requestOptions: {} },
): Promise<PolicyResponse> {
  const result = await _resetSend(context, attestationType, policyJws, options);
  return _resetDeserialize(result);
}

export function _setSend(
  context: Client,
  attestationType: AttestationType,
  newAttestationPolicy: string,
  options: PolicySetOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/policies/{attestationType}{?api%2Dversion}",
    {
      attestationType: attestationType,
      "api%2Dversion": context.apiVersion ?? "2027-01-01-preview",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context
    .path(path)
    .put({
      ...operationOptionsToRequestParameters(options),
      contentType: "text/plain",
      headers: { accept: "application/json", ...options.requestOptions?.headers },
      body: newAttestationPolicy,
    });
}

export async function _setDeserialize(result: PathUncheckedResponse): Promise<PolicyResponse> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    throw createRestError(result);
  }

  return policyResponseDeserializer(result.body);
}

/** Sets the policy for a given attestation type. */
export async function set(
  context: Client,
  attestationType: AttestationType,
  newAttestationPolicy: string,
  options: PolicySetOptionalParams = { requestOptions: {} },
): Promise<PolicyResponse> {
  const result = await _setSend(context, attestationType, newAttestationPolicy, options);
  return _setDeserialize(result);
}

export function _getSend(
  context: Client,
  attestationType: AttestationType,
  options: PolicyGetOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/policies/{attestationType}{?api%2Dversion}",
    {
      attestationType: attestationType,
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

export async function _getDeserialize(result: PathUncheckedResponse): Promise<PolicyResponse> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    throw createRestError(result);
  }

  return policyResponseDeserializer(result.body);
}

/** Retrieves the current policy for an attestation type. */
export async function get(
  context: Client,
  attestationType: AttestationType,
  options: PolicyGetOptionalParams = { requestOptions: {} },
): Promise<PolicyResponse> {
  const result = await _getSend(context, attestationType, options);
  return _getDeserialize(result);
}
