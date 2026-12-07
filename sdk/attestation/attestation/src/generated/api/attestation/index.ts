// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

export {
  attestTdxVm,
  attestSevSnpVm,
  attestTpm,
  attestAzureGuest,
  attestSgxEnclave,
  attestOpenEnclave,
} from "./operations.js";
export type {
  AttestationAttestTdxVmOptionalParams,
  AttestationAttestSevSnpVmOptionalParams,
  AttestationAttestTpmOptionalParams,
  AttestationAttestAzureGuestOptionalParams,
  AttestationAttestSgxEnclaveOptionalParams,
  AttestationAttestOpenEnclaveOptionalParams,
} from "./options.js";
