// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { AttestationServiceContext } from "../../api/attestationServiceContext.js";
import { remove, add, get } from "../../api/policyCertificates/operations.js";
import {
  PolicyCertificatesRemoveOptionalParams,
  PolicyCertificatesAddOptionalParams,
  PolicyCertificatesGetOptionalParams,
} from "../../api/policyCertificates/options.js";
import {
  PolicyCertificatesResponse,
  PolicyCertificatesModifyResponse,
} from "../../models/models.js";

/** Interface representing a PolicyCertificates operations. */
export interface PolicyCertificatesOperations {
  /**
   * Removes the specified policy management certificate. Note that the final policy
   * management certificate cannot be removed.
   */
  remove: (
    policyCertificateToRemove: string,
    options?: PolicyCertificatesRemoveOptionalParams,
  ) => Promise<PolicyCertificatesModifyResponse>;
  /**
   * Adds a new attestation policy certificate to the set of policy management
   * certificates.
   */
  add: (
    policyCertificateToAdd: string,
    options?: PolicyCertificatesAddOptionalParams,
  ) => Promise<PolicyCertificatesModifyResponse>;
  /** Retrieves the set of certificates used to express policy for the current tenant. */
  get: (options?: PolicyCertificatesGetOptionalParams) => Promise<PolicyCertificatesResponse>;
}

function _getPolicyCertificates(context: AttestationServiceContext) {
  return {
    remove: (policyCertificateToRemove: string, options?: PolicyCertificatesRemoveOptionalParams) =>
      remove(context, policyCertificateToRemove, options),
    add: (policyCertificateToAdd: string, options?: PolicyCertificatesAddOptionalParams) =>
      add(context, policyCertificateToAdd, options),
    get: (options?: PolicyCertificatesGetOptionalParams) => get(context, options),
  };
}

export function _getPolicyCertificatesOperations(
  context: AttestationServiceContext,
): PolicyCertificatesOperations {
  return {
    ..._getPolicyCertificates(context),
  };
}
