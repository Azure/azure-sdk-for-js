// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

export { AttestationServiceClient } from "./attestationServiceClient.js";
export type {
  PolicyResponse,
  PolicyCertificatesResponse,
  PolicyCertificatesModifyResponse,
  RuntimeData,
  DataType,
  InitTimeData,
  AttestationResponse,
  SealedAttestationResponse,
  TpmAttestationResponse,
  TcbBaselineResult,
  TcbBaseline,
  JsonWebKeySet,
  JsonWebKey,
  OpenIDConfigurationResponse,
  AttestationType,
  SigningCertificatesContentType,
} from "./models/index.js";
export { KnownDataType, KnownAttestationType, KnownVersions } from "./models/index.js";
export type { AttestationServiceClientOptionalParams } from "./api/index.js";
export type {
  AttestationAttestTdxVmOptionalParams,
  AttestationAttestSevSnpVmOptionalParams,
  AttestationAttestTpmOptionalParams,
  AttestationAttestAzureGuestOptionalParams,
  AttestationAttestSgxEnclaveOptionalParams,
  AttestationAttestOpenEnclaveOptionalParams,
} from "./api/attestation/index.js";
export type { MetadataConfigurationGetOptionalParams } from "./api/metadataConfiguration/index.js";
export type {
  PolicyResetOptionalParams,
  PolicySetOptionalParams,
  PolicyGetOptionalParams,
} from "./api/policy/index.js";
export type {
  PolicyCertificatesRemoveOptionalParams,
  PolicyCertificatesAddOptionalParams,
  PolicyCertificatesGetOptionalParams,
} from "./api/policyCertificates/index.js";
export type { SigningCertificatesGetOptionalParams } from "./api/signingCertificates/index.js";
export type { TcbBaselinesGetOptionalParams } from "./api/tcbBaselines/index.js";
export type {
  AttestationOperations,
  MetadataConfigurationOperations,
  PolicyOperations,
  PolicyCertificatesOperations,
  SigningCertificatesOperations,
  TcbBaselinesOperations,
} from "./classic/index.js";
export { RestError, isRestError } from "@azure/core-rest-pipeline";
