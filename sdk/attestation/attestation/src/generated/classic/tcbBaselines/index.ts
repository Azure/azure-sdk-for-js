// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { AttestationServiceContext } from "../../api/attestationServiceContext.js";
import { get } from "../../api/tcbBaselines/operations.js";
import { TcbBaselinesGetOptionalParams } from "../../api/tcbBaselines/options.js";
import { TcbBaselineResult, AttestationType } from "../../models/models.js";

/** Interface representing a TcbBaselines operations. */
export interface TcbBaselinesOperations {
  /**
   * Retrieves a list of all Azure supported baseline details for the a TEE type
   * along with an indication of which one is in enforced for the attestation
   * provider.
   */
  get: (
    attestationType: AttestationType,
    options?: TcbBaselinesGetOptionalParams,
  ) => Promise<TcbBaselineResult>;
}

function _getTcbBaselines(context: AttestationServiceContext) {
  return {
    get: (attestationType: AttestationType, options?: TcbBaselinesGetOptionalParams) =>
      get(context, attestationType, options),
  };
}

export function _getTcbBaselinesOperations(
  context: AttestationServiceContext,
): TcbBaselinesOperations {
  return {
    ..._getTcbBaselines(context),
  };
}
