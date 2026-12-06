// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { AttestationServiceContext } from "../../api/attestationServiceContext.js";
import {
  attestTdxVm,
  attestSevSnpVm,
  attestTpm,
  attestAzureGuest,
  attestSgxEnclave,
  attestOpenEnclave,
} from "../../api/attestation/operations.js";
import {
  AttestationAttestTdxVmOptionalParams,
  AttestationAttestSevSnpVmOptionalParams,
  AttestationAttestTpmOptionalParams,
  AttestationAttestAzureGuestOptionalParams,
  AttestationAttestSgxEnclaveOptionalParams,
  AttestationAttestOpenEnclaveOptionalParams,
} from "../../api/attestation/options.js";
import {
  AttestationResponse,
  SealedAttestationResponse,
  TpmAttestationResponse,
} from "../../models/models.js";

/** Interface representing a Attestation operations. */
export interface AttestationOperations {
  /**
   * Processes an TDX quote, producing an artifact. The type of artifact produced is
   * dependent upon attestation policy.
   */
  attestTdxVm: (options?: AttestationAttestTdxVmOptionalParams) => Promise<AttestationResponse>;
  /**
   * Processes a SEV SNP Boot chain. The type of artifact produced is dependent upon
   * attestation policy.
   */
  attestSevSnpVm: (
    options?: AttestationAttestSevSnpVmOptionalParams,
  ) => Promise<AttestationResponse>;
  /**
   * Processes attestation evidence from a VBS enclave, producing an attestation
   * result. The attestation result produced is dependent upon the attestation
   * policy.
   */
  attestTpm: (options?: AttestationAttestTpmOptionalParams) => Promise<TpmAttestationResponse>;
  /**
   * Processes an Azure Guest TCG Log, producing an artifact. The type of artifact
   * produced is dependent upon attestation policy.
   */
  attestAzureGuest: (
    options?: AttestationAttestAzureGuestOptionalParams,
  ) => Promise<SealedAttestationResponse>;
  /**
   * Processes an SGX enclave quote, producing an artifact. The type of artifact
   * produced is dependent upon attestation policy.
   */
  attestSgxEnclave: (
    options?: AttestationAttestSgxEnclaveOptionalParams,
  ) => Promise<AttestationResponse>;
  /**
   * Processes an OpenEnclave report , producing an artifact. The type of artifact
   * produced is dependent upon attestation policy.
   */
  attestOpenEnclave: (
    options?: AttestationAttestOpenEnclaveOptionalParams,
  ) => Promise<AttestationResponse>;
}

function _getAttestation(context: AttestationServiceContext) {
  return {
    attestTdxVm: (options?: AttestationAttestTdxVmOptionalParams) => attestTdxVm(context, options),
    attestSevSnpVm: (options?: AttestationAttestSevSnpVmOptionalParams) =>
      attestSevSnpVm(context, options),
    attestTpm: (options?: AttestationAttestTpmOptionalParams) => attestTpm(context, options),
    attestAzureGuest: (options?: AttestationAttestAzureGuestOptionalParams) =>
      attestAzureGuest(context, options),
    attestSgxEnclave: (options?: AttestationAttestSgxEnclaveOptionalParams) =>
      attestSgxEnclave(context, options),
    attestOpenEnclave: (options?: AttestationAttestOpenEnclaveOptionalParams) =>
      attestOpenEnclave(context, options),
  };
}

export function _getAttestationOperations(
  context: AttestationServiceContext,
): AttestationOperations {
  return {
    ..._getAttestation(context),
  };
}
