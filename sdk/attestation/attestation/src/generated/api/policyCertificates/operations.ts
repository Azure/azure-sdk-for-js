// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { AttestationServiceContext as Client } from "../index.js";
import {
  PolicyCertificatesResponse,
  policyCertificatesResponseDeserializer,
  PolicyCertificatesModifyResponse,
  policyCertificatesModifyResponseDeserializer,
} from "../../models/models.js";
import { expandUrlTemplate } from "../../static-helpers/urlTemplate.js";
import {
  PolicyCertificatesRemoveOptionalParams,
  PolicyCertificatesAddOptionalParams,
  PolicyCertificatesGetOptionalParams,
} from "./options.js";
import {
  StreamableMethod,
  PathUncheckedResponse,
  createRestError,
  operationOptionsToRequestParameters,
} from "@azure-rest/core-client";

export function _removeSend(
  context: Client,
  policyCertificateToRemove: string,
  options: PolicyCertificatesRemoveOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/certificates:remove{?api%2Dversion}",
    {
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
      contentType: "application/json",
      headers: { accept: "application/json", ...options.requestOptions?.headers },
      body: { policyCertificateToRemove: policyCertificateToRemove },
    });
}

export async function _removeDeserialize(
  result: PathUncheckedResponse,
): Promise<PolicyCertificatesModifyResponse> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    throw createRestError(result);
  }

  return policyCertificatesModifyResponseDeserializer(result.body);
}

/**
 * Removes the specified policy management certificate. Note that the final policy
 * management certificate cannot be removed.
 */
export async function remove(
  context: Client,
  policyCertificateToRemove: string,
  options: PolicyCertificatesRemoveOptionalParams = { requestOptions: {} },
): Promise<PolicyCertificatesModifyResponse> {
  const result = await _removeSend(context, policyCertificateToRemove, options);
  return _removeDeserialize(result);
}

export function _addSend(
  context: Client,
  policyCertificateToAdd: string,
  options: PolicyCertificatesAddOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/certificates:add{?api%2Dversion}",
    {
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
      contentType: "application/json",
      headers: { accept: "application/json", ...options.requestOptions?.headers },
      body: { policyCertificateToAdd: policyCertificateToAdd },
    });
}

export async function _addDeserialize(
  result: PathUncheckedResponse,
): Promise<PolicyCertificatesModifyResponse> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    throw createRestError(result);
  }

  return policyCertificatesModifyResponseDeserializer(result.body);
}

/**
 * Adds a new attestation policy certificate to the set of policy management
 * certificates.
 */
export async function add(
  context: Client,
  policyCertificateToAdd: string,
  options: PolicyCertificatesAddOptionalParams = { requestOptions: {} },
): Promise<PolicyCertificatesModifyResponse> {
  const result = await _addSend(context, policyCertificateToAdd, options);
  return _addDeserialize(result);
}

export function _getSend(
  context: Client,
  options: PolicyCertificatesGetOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/certificates{?api%2Dversion}",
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
): Promise<PolicyCertificatesResponse> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    throw createRestError(result);
  }

  return policyCertificatesResponseDeserializer(result.body);
}

/** Retrieves the set of certificates used to express policy for the current tenant. */
export async function get(
  context: Client,
  options: PolicyCertificatesGetOptionalParams = { requestOptions: {} },
): Promise<PolicyCertificatesResponse> {
  const result = await _getSend(context, options);
  return _getDeserialize(result);
}
