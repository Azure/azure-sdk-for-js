// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { AttestationServiceContext as Client } from "../index.js";
import {
  runtimeDataSerializer,
  initTimeDataSerializer,
  AttestationResponse,
  attestationResponseDeserializer,
  SealedAttestationResponse,
  sealedAttestationResponseDeserializer,
  TpmAttestationResponse,
  tpmAttestationResponseDeserializer,
} from "../../models/models.js";
import { expandUrlTemplate } from "../../static-helpers/urlTemplate.js";
import {
  AttestationAttestTdxVmOptionalParams,
  AttestationAttestSevSnpVmOptionalParams,
  AttestationAttestTpmOptionalParams,
  AttestationAttestAzureGuestOptionalParams,
  AttestationAttestSgxEnclaveOptionalParams,
  AttestationAttestOpenEnclaveOptionalParams,
} from "./options.js";
import {
  StreamableMethod,
  PathUncheckedResponse,
  createRestError,
  operationOptionsToRequestParameters,
} from "@azure-rest/core-client";
import { uint8ArrayToString } from "@azure/core-util";

export function _attestTdxVmSend(
  context: Client,
  options: AttestationAttestTdxVmOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/attest/TdxVm{?api%2Dversion}",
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
      body: {
        quote: !options?.quote ? options?.quote : uint8ArrayToString(options?.quote, "base64url"),
        runtimeData: !options?.runtimeData
          ? options?.runtimeData
          : runtimeDataSerializer(options?.runtimeData),
        initTimeData: !options?.initTimeData
          ? options?.initTimeData
          : initTimeDataSerializer(options?.initTimeData),
        nonce: options?.nonce,
      },
    });
}

export async function _attestTdxVmDeserialize(
  result: PathUncheckedResponse,
): Promise<AttestationResponse> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    throw createRestError(result);
  }

  return attestationResponseDeserializer(result.body);
}

/**
 * Processes an TDX quote, producing an artifact. The type of artifact produced is
 * dependent upon attestation policy.
 */
export async function attestTdxVm(
  context: Client,
  options: AttestationAttestTdxVmOptionalParams = { requestOptions: {} },
): Promise<AttestationResponse> {
  const result = await _attestTdxVmSend(context, options);
  return _attestTdxVmDeserialize(result);
}

export function _attestSevSnpVmSend(
  context: Client,
  options: AttestationAttestSevSnpVmOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/attest/SevSnpVm{?api%2Dversion}",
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
      body: {
        report: options?.report,
        runtimeData: !options?.runtimeData
          ? options?.runtimeData
          : runtimeDataSerializer(options?.runtimeData),
        initTimeData: !options?.initTimeData
          ? options?.initTimeData
          : initTimeDataSerializer(options?.initTimeData),
        draftPolicyForAttestation: options?.draftPolicyForAttestation,
        nonce: options?.nonce,
      },
    });
}

export async function _attestSevSnpVmDeserialize(
  result: PathUncheckedResponse,
): Promise<AttestationResponse> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    throw createRestError(result);
  }

  return attestationResponseDeserializer(result.body);
}

/**
 * Processes a SEV SNP Boot chain. The type of artifact produced is dependent upon
 * attestation policy.
 */
export async function attestSevSnpVm(
  context: Client,
  options: AttestationAttestSevSnpVmOptionalParams = { requestOptions: {} },
): Promise<AttestationResponse> {
  const result = await _attestSevSnpVmSend(context, options);
  return _attestSevSnpVmDeserialize(result);
}

export function _attestTpmSend(
  context: Client,
  options: AttestationAttestTpmOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/attest/Tpm{?api%2Dversion}",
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
      body: {
        data: !options?.data ? options?.data : uint8ArrayToString(options?.data, "base64url"),
      },
    });
}

export async function _attestTpmDeserialize(
  result: PathUncheckedResponse,
): Promise<TpmAttestationResponse> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    throw createRestError(result);
  }

  return tpmAttestationResponseDeserializer(result.body);
}

/**
 * Processes attestation evidence from a VBS enclave, producing an attestation
 * result. The attestation result produced is dependent upon the attestation
 * policy.
 */
export async function attestTpm(
  context: Client,
  options: AttestationAttestTpmOptionalParams = { requestOptions: {} },
): Promise<TpmAttestationResponse> {
  const result = await _attestTpmSend(context, options);
  return _attestTpmDeserialize(result);
}

export function _attestAzureGuestSend(
  context: Client,
  options: AttestationAttestAzureGuestOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/attest/AzureGuest{?api%2Dversion}",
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
      body: { attestationInfo: options?.attestationInfo },
    });
}

export async function _attestAzureGuestDeserialize(
  result: PathUncheckedResponse,
): Promise<SealedAttestationResponse> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    throw createRestError(result);
  }

  return sealedAttestationResponseDeserializer(result.body);
}

/**
 * Processes an Azure Guest TCG Log, producing an artifact. The type of artifact
 * produced is dependent upon attestation policy.
 */
export async function attestAzureGuest(
  context: Client,
  options: AttestationAttestAzureGuestOptionalParams = { requestOptions: {} },
): Promise<SealedAttestationResponse> {
  const result = await _attestAzureGuestSend(context, options);
  return _attestAzureGuestDeserialize(result);
}

export function _attestSgxEnclaveSend(
  context: Client,
  options: AttestationAttestSgxEnclaveOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/attest/SgxEnclave{?api%2Dversion}",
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
      body: {
        quote: !options?.quote ? options?.quote : uint8ArrayToString(options?.quote, "base64url"),
        runtimeData: !options?.runtimeData
          ? options?.runtimeData
          : runtimeDataSerializer(options?.runtimeData),
        initTimeData: !options?.initTimeData
          ? options?.initTimeData
          : initTimeDataSerializer(options?.initTimeData),
        draftPolicyForAttestation: options?.draftPolicyForAttestation,
        nonce: options?.nonce,
      },
    });
}

export async function _attestSgxEnclaveDeserialize(
  result: PathUncheckedResponse,
): Promise<AttestationResponse> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    throw createRestError(result);
  }

  return attestationResponseDeserializer(result.body);
}

/**
 * Processes an SGX enclave quote, producing an artifact. The type of artifact
 * produced is dependent upon attestation policy.
 */
export async function attestSgxEnclave(
  context: Client,
  options: AttestationAttestSgxEnclaveOptionalParams = { requestOptions: {} },
): Promise<AttestationResponse> {
  const result = await _attestSgxEnclaveSend(context, options);
  return _attestSgxEnclaveDeserialize(result);
}

export function _attestOpenEnclaveSend(
  context: Client,
  options: AttestationAttestOpenEnclaveOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/attest/OpenEnclave{?api%2Dversion}",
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
      body: {
        report: !options?.report
          ? options?.report
          : uint8ArrayToString(options?.report, "base64url"),
        runtimeData: !options?.runtimeData
          ? options?.runtimeData
          : runtimeDataSerializer(options?.runtimeData),
        initTimeData: !options?.initTimeData
          ? options?.initTimeData
          : initTimeDataSerializer(options?.initTimeData),
        draftPolicyForAttestation: options?.draftPolicyForAttestation,
        nonce: options?.nonce,
      },
    });
}

export async function _attestOpenEnclaveDeserialize(
  result: PathUncheckedResponse,
): Promise<AttestationResponse> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    throw createRestError(result);
  }

  return attestationResponseDeserializer(result.body);
}

/**
 * Processes an OpenEnclave report , producing an artifact. The type of artifact
 * produced is dependent upon attestation policy.
 */
export async function attestOpenEnclave(
  context: Client,
  options: AttestationAttestOpenEnclaveOptionalParams = { requestOptions: {} },
): Promise<AttestationResponse> {
  const result = await _attestOpenEnclaveSend(context, options);
  return _attestOpenEnclaveDeserialize(result);
}
