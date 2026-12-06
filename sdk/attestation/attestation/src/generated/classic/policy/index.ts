// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { AttestationServiceContext } from "../../api/attestationServiceContext.js";
import { reset, set, get } from "../../api/policy/operations.js";
import {
  PolicyResetOptionalParams,
  PolicySetOptionalParams,
  PolicyGetOptionalParams,
} from "../../api/policy/options.js";
import { PolicyResponse, AttestationType } from "../../models/models.js";

/** Interface representing a Policy operations. */
export interface PolicyOperations {
  /**
   * Resets the attestation policy for the specified tenant and reverts to the
   * default policy.
   */
  reset: (
    attestationType: AttestationType,
    policyJws: string,
    options?: PolicyResetOptionalParams,
  ) => Promise<PolicyResponse>;
  /** Sets the policy for a given attestation type. */
  set: (
    attestationType: AttestationType,
    newAttestationPolicy: string,
    options?: PolicySetOptionalParams,
  ) => Promise<PolicyResponse>;
  /** Retrieves the current policy for an attestation type. */
  get: (
    attestationType: AttestationType,
    options?: PolicyGetOptionalParams,
  ) => Promise<PolicyResponse>;
}

function _getPolicy(context: AttestationServiceContext) {
  return {
    reset: (
      attestationType: AttestationType,
      policyJws: string,
      options?: PolicyResetOptionalParams,
    ) => reset(context, attestationType, policyJws, options),
    set: (
      attestationType: AttestationType,
      newAttestationPolicy: string,
      options?: PolicySetOptionalParams,
    ) => set(context, attestationType, newAttestationPolicy, options),
    get: (attestationType: AttestationType, options?: PolicyGetOptionalParams) =>
      get(context, attestationType, options),
  };
}

export function _getPolicyOperations(context: AttestationServiceContext): PolicyOperations {
  return {
    ..._getPolicy(context),
  };
}
