// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { AttestationServiceContext } from "../../api/attestationServiceContext.js";
import { get } from "../../api/metadataConfiguration/operations.js";
import { MetadataConfigurationGetOptionalParams } from "../../api/metadataConfiguration/options.js";
import { OpenIDConfigurationResponse } from "../../models/models.js";

/** Interface representing a MetadataConfiguration operations. */
export interface MetadataConfigurationOperations {
  /**
   * Retrieves metadata about the attestation signing keys in use by the attestation
   * service
   */
  get: (options?: MetadataConfigurationGetOptionalParams) => Promise<OpenIDConfigurationResponse>;
}

function _getMetadataConfiguration(context: AttestationServiceContext) {
  return {
    get: (options?: MetadataConfigurationGetOptionalParams) => get(context, options),
  };
}

export function _getMetadataConfigurationOperations(
  context: AttestationServiceContext,
): MetadataConfigurationOperations {
  return {
    ..._getMetadataConfiguration(context),
  };
}
