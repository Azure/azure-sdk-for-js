// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { AttestationServiceContext } from "../../api/attestationServiceContext.js";
import { get } from "../../api/signingCertificates/operations.js";
import { SigningCertificatesGetOptionalParams } from "../../api/signingCertificates/options.js";
import { JsonWebKeySet } from "../../models/models.js";

/** Interface representing a SigningCertificates operations. */
export interface SigningCertificatesOperations {
  /** Retrieves metadata signing certificates in use by the attestation service */
  get: (options?: SigningCertificatesGetOptionalParams) => Promise<JsonWebKeySet>;
}

function _getSigningCertificates(context: AttestationServiceContext) {
  return {
    get: (options?: SigningCertificatesGetOptionalParams) => get(context, options),
  };
}

export function _getSigningCertificatesOperations(
  context: AttestationServiceContext,
): SigningCertificatesOperations {
  return {
    ..._getSigningCertificates(context),
  };
}
