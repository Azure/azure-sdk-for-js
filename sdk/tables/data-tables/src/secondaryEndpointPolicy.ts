// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { TableOperationOptions } from "./models.js";
import type { PipelinePolicy } from "@azure/core-rest-pipeline";
import { getSecondaryUrlFromPrimary } from "#platform/getSecondaryUrlFromPrimary";
import type { OperationOptions as RestOperationOptions } from "@azure-rest/core-client";
import { toRestOperationOptions } from "./utils/operationOptionsAdapter.js";

/**
 * The programmatic identifier of the tablesSecondaryEndpointPolicy.
 */
export const tablesSecondaryEndpointPolicyName = "tablesSecondaryEndpointPolicy";
export const SecondaryLocationHeaderName = "tables-secondary-endpoint";

/**
 * Policy that would replace the Primary Endpoint with the secondary endpoint
 * when the `tables-secondary-endpoint` is set in the request
 */
export const tablesSecondaryEndpointPolicy: PipelinePolicy = {
  name: tablesSecondaryEndpointPolicyName,
  sendRequest: async (req, next) => {
    // Only replace the URL if the SecondaryLocationHeader is set
    if (req.headers.get(SecondaryLocationHeaderName)) {
      // Since the header is for internal use only, clean it up.
      req.headers.delete(SecondaryLocationHeaderName);
      // Calculate and update the secondary url
      req.url = getSecondaryUrlFromPrimary(req.url);
    }

    return next(req);
  },
};

/**
 * Utility function that injects the SecondaryEndpointHeader into an operation options
 * @internal
 */
export function injectSecondaryEndpointHeader(
  options: TableOperationOptions,
): RestOperationOptions {
  const restOptions = toRestOperationOptions(options);
  return {
    ...restOptions,
    requestOptions: {
      ...restOptions.requestOptions,
      headers: {
        ...restOptions.requestOptions?.headers,
        [SecondaryLocationHeaderName]: "true",
      },
    },
  };
}
