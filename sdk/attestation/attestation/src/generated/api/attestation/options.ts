// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { RuntimeData, InitTimeData } from "../../models/models.js";
import { OperationOptions } from "@azure-rest/core-client";

/** Optional parameters. */
export interface AttestationAttestTdxVmOptionalParams extends OperationOptions {
  /** Quote of the TDX virtual machine to be attested */
  quote?: Uint8Array;
  /**
   * Runtime data provided by the enclave at the time of quote generation. The MAA
   * will verify that the first 32 bytes of the report_data field of the quote
   * contains the SHA256 hash of the decoded "data" field of the runtime data.
   */
  runtimeData?: RuntimeData;
  /**
   * Initialization data provided when the enclave is created. MAA will verify that
   * the init data was known to the enclave.
   */
  initTimeData?: InitTimeData;
  /** Nonce for incoming request - emitted in the generated attestation token */
  nonce?: string;
}

/** Optional parameters. */
export interface AttestationAttestSevSnpVmOptionalParams extends OperationOptions {
  /**
   * Hardware rooted report of the virtual machine being attested along with the
   * signing certificate chain and optionally, additional endorsements
   */
  report?: string;
  /**
   * Runtime data provided by the enclave at the time of report generation. The MAA
   * will verify that the run time data is known to the attestation target.
   */
  runtimeData?: RuntimeData;
  /**
   * Initialization data provided by the enclave at the time of report generation.
   * The MAA will verify that the init time data is known to the attestation target.
   */
  initTimeData?: InitTimeData;
  /**
   * Attest against the provided draft policy. Note that the resulting token cannot
   * be validated.
   */
  draftPolicyForAttestation?: string;
  /** Nonce for incoming request - emitted in the generated attestation token */
  nonce?: string;
}

/** Optional parameters. */
export interface AttestationAttestTpmOptionalParams extends OperationOptions {
  /** Protocol data containing artifacts for attestation. */
  data?: Uint8Array;
}

/** Optional parameters. */
export interface AttestationAttestAzureGuestOptionalParams extends OperationOptions {
  /**
   * Attestation client information containing all artifacts required for Guest
   * Attestation.
   */
  attestationInfo?: string;
}

/** Optional parameters. */
export interface AttestationAttestSgxEnclaveOptionalParams extends OperationOptions {
  /** Quote of the enclave to be attested */
  quote?: Uint8Array;
  /**
   * Runtime data provided by the enclave at the time of quote generation. The MAA
   * will verify that the first 32 bytes of the report_data field of the quote
   * contains the SHA256 hash of the decoded "data" field of the runtime data.
   */
  runtimeData?: RuntimeData;
  /**
   * Initialization data provided when the enclave is created. MAA will verify that
   * the init data was known to the enclave. Note that InitTimeData is invalid for
   * CoffeeLake processors.
   */
  initTimeData?: InitTimeData;
  /**
   * Attest against the provided draft policy. Note that the resulting token cannot
   * be validated.
   */
  draftPolicyForAttestation?: string;
  /** Nonce for incoming request - emitted in the generated attestation token */
  nonce?: string;
}

/** Optional parameters. */
export interface AttestationAttestOpenEnclaveOptionalParams extends OperationOptions {
  /** OpenEnclave report from the enclave to be attested */
  report?: Uint8Array;
  /**
   * Runtime data provided by the enclave at the time of report generation. The MAA
   * will verify that the first 32 bytes of the report_data field of the quote
   * contains the SHA256 hash of the decoded "data" field of the runtime data.
   */
  runtimeData?: RuntimeData;
  /**
   * Base64Url encoded "InitTime data". The MAA will verify that the init data was
   * known to the enclave. Note that InitTimeData is invalid for CoffeeLake
   * processors.
   */
  initTimeData?: InitTimeData;
  /**
   * Attest against the provided draft policy. Note that the resulting token cannot
   * be validated.
   */
  draftPolicyForAttestation?: string;
  /** Nonce for incoming request - emitted in the generated attestation token */
  nonce?: string;
}
