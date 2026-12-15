// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { PaloAltoNetworksCloudngfwContext as Client } from "../index.js";
import type { ScmLinkCodeRequest, StrataCloudManagerInstance } from "../../models/models.js";
import {
  errorResponseDeserializer,
  scmLinkCodeRequestSerializer,
  strataCloudManagerInstanceDeserializer,
} from "../../models/models.js";
import { expandUrlTemplate } from "../../static-helpers/urlTemplate.js";
import type { PaloAltoNetworksCloudngfwOperationsOperationGroupResolveStrataCloudManagerOptionalParams } from "./options.js";
import type { StreamableMethod, PathUncheckedResponse } from "@azure-rest/core-client";
import { createRestError, operationOptionsToRequestParameters } from "@azure-rest/core-client";

export function _resolveStrataCloudManagerSend(
  context: Client,
  body: ScmLinkCodeRequest,
  options: PaloAltoNetworksCloudngfwOperationsOperationGroupResolveStrataCloudManagerOptionalParams = {
    requestOptions: {},
  },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/providers/PaloAltoNetworks.Cloudngfw/resolveStrataCloudManager{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      "api%2Dversion": context.apiVersion ?? "2026-11-27-preview",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).post({
    ...operationOptionsToRequestParameters(options),
    contentType: "application/json",
    headers: { accept: "application/json", ...options.requestOptions?.headers },
    body: scmLinkCodeRequestSerializer(body),
  });
}

export async function _resolveStrataCloudManagerDeserialize(
  result: PathUncheckedResponse,
): Promise<StrataCloudManagerInstance> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return strataCloudManagerInstanceDeserializer(result.body);
}

/**
 * Resolve a Strata Cloud Manager link code into the Strata Cloud Manager instance it is bound to,
 * so the instance can be shown to the customer before it is committed onto a firewall.
 */
export async function resolveStrataCloudManager(
  context: Client,
  body: ScmLinkCodeRequest,
  options: PaloAltoNetworksCloudngfwOperationsOperationGroupResolveStrataCloudManagerOptionalParams = {
    requestOptions: {},
  },
): Promise<StrataCloudManagerInstance> {
  const result = await _resolveStrataCloudManagerSend(context, body, options);
  return _resolveStrataCloudManagerDeserialize(result);
}
