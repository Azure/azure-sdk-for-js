// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { PaloAltoNetworksCloudngfwContext } from "../../api/paloAltoNetworksCloudngfwContext.js";
import { resolveStrataCloudManager } from "../../api/paloAltoNetworksCloudngfwOperationsOperationGroup/operations.js";
import type { PaloAltoNetworksCloudngfwOperationsOperationGroupResolveStrataCloudManagerOptionalParams } from "../../api/paloAltoNetworksCloudngfwOperationsOperationGroup/options.js";
import type { ScmLinkCodeRequest, StrataCloudManagerInstance } from "../../models/models.js";

/** Interface representing a PaloAltoNetworksCloudngfwOperationsOperationGroup operations. */
export interface PaloAltoNetworksCloudngfwOperationsOperationGroupOperations {
  /**
   * Resolve a Strata Cloud Manager link code into the Strata Cloud Manager instance it is bound to,
   * so the instance can be shown to the customer before it is committed onto a firewall.
   */
  resolveStrataCloudManager: (
    body: ScmLinkCodeRequest,
    options?: PaloAltoNetworksCloudngfwOperationsOperationGroupResolveStrataCloudManagerOptionalParams,
  ) => Promise<StrataCloudManagerInstance>;
}

function _getPaloAltoNetworksCloudngfwOperationsOperationGroup(
  context: PaloAltoNetworksCloudngfwContext,
) {
  return {
    resolveStrataCloudManager: (
      body: ScmLinkCodeRequest,
      options?: PaloAltoNetworksCloudngfwOperationsOperationGroupResolveStrataCloudManagerOptionalParams,
    ) => resolveStrataCloudManager(context, body, options),
  };
}

export function _getPaloAltoNetworksCloudngfwOperationsOperationGroupOperations(
  context: PaloAltoNetworksCloudngfwContext,
): PaloAltoNetworksCloudngfwOperationsOperationGroupOperations {
  return {
    ..._getPaloAltoNetworksCloudngfwOperationsOperationGroup(context),
  };
}
