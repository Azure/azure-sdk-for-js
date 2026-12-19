// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { PaloAltoNetworksCloudngfw } from "./paloAltoNetworksCloudngfw.js";
import {
  _$deleteDeserialize,
  _createOrUpdateDeserialize,
} from "./api/prefixListLocalRulestack/operations.js";
import {
  _$deleteDeserialize as _$deleteDeserializeLocalRules,
  _createOrUpdateDeserialize as _createOrUpdateDeserializeLocalRules,
} from "./api/localRules/operations.js";
import {
  _$deleteDeserialize as _$deleteDeserializeFqdnListLocalRulestack,
  _createOrUpdateDeserialize as _createOrUpdateDeserializeFqdnListLocalRulestack,
} from "./api/fqdnListLocalRulestack/operations.js";
import {
  _$deleteDeserialize as _$deleteDeserializeCertificateObjectLocalRulestack,
  _createOrUpdateDeserialize as _createOrUpdateDeserializeCertificateObjectLocalRulestack,
} from "./api/certificateObjectLocalRulestack/operations.js";
import {
  _$deleteDeserialize as _$deleteDeserializeMetricsObjectFirewall,
  _createOrUpdateDeserialize as _createOrUpdateDeserializeMetricsObjectFirewall,
} from "./api/metricsObjectFirewall/operations.js";
import {
  _commitDeserialize,
  _$deleteDeserialize as _$deleteDeserializeLocalRulestacks,
  _createOrUpdateDeserialize as _createOrUpdateDeserializeLocalRulestacks,
} from "./api/localRulestacks/operations.js";
import {
  _$deleteDeserialize as _$deleteDeserializeFirewalls,
  _createOrUpdateDeserialize as _createOrUpdateDeserializeFirewalls,
} from "./api/firewalls/operations.js";
import {
  _$deleteDeserialize as _$deleteDeserializePreRules,
  _createOrUpdateDeserialize as _createOrUpdateDeserializePreRules,
} from "./api/preRules/operations.js";
import {
  _$deleteDeserialize as _$deleteDeserializePrefixListGlobalRulestack,
  _createOrUpdateDeserialize as _createOrUpdateDeserializePrefixListGlobalRulestack,
} from "./api/prefixListGlobalRulestack/operations.js";
import {
  _$deleteDeserialize as _$deleteDeserializePostRules,
  _createOrUpdateDeserialize as _createOrUpdateDeserializePostRules,
} from "./api/postRules/operations.js";
import {
  _$deleteDeserialize as _$deleteDeserializeFqdnListGlobalRulestack,
  _createOrUpdateDeserialize as _createOrUpdateDeserializeFqdnListGlobalRulestack,
} from "./api/fqdnListGlobalRulestack/operations.js";
import {
  _$deleteDeserialize as _$deleteDeserializeCertificateObjectGlobalRulestack,
  _createOrUpdateDeserialize as _createOrUpdateDeserializeCertificateObjectGlobalRulestack,
} from "./api/certificateObjectGlobalRulestack/operations.js";
import {
  _commitDeserialize as _commitDeserializeGlobalRulestack,
  _$deleteDeserialize as _$deleteDeserializeGlobalRulestack,
  _createOrUpdateDeserialize as _createOrUpdateDeserializeGlobalRulestack,
} from "./api/globalRulestack/operations.js";
import { getLongRunningPoller } from "./static-helpers/pollingHelpers.js";
import type { OperationOptions, PathUncheckedResponse } from "@azure-rest/core-client";
import type { AbortSignalLike } from "@azure/abort-controller";
import type { PollerLike, OperationState, ResourceLocationConfig } from "@azure/core-lro";
import { deserializeState } from "@azure/core-lro";

/** Options for restoring a long-running operation poller. */
export interface RestorePollerOptions<
  TResult,
  TResponse extends PathUncheckedResponse = PathUncheckedResponse,
> extends OperationOptions {
  /** Delay to wait until next poll, in milliseconds. */
  updateIntervalInMs?: number;
  /**
   * The signal which can be used to abort requests.
   */
  abortSignal?: AbortSignalLike;
  /** Deserialization function for raw response body */
  processResponseBody?: (result: TResponse) => Promise<TResult>;
}

/**
 * Creates a poller from the serialized state of another poller. This can be
 * useful when you want to create pollers on a different host or a poller
 * needs to be constructed after the original one is not in scope.
 */
export function restorePoller<TResponse extends PathUncheckedResponse, TResult>(
  client: PaloAltoNetworksCloudngfw,
  serializedState: string,
  sourceOperation: (...args: any[]) => PollerLike<OperationState<TResult>, TResult>,
  options?: RestorePollerOptions<TResult>,
): PollerLike<OperationState<TResult>, TResult> {
  const pollerConfig = deserializeState(serializedState).config;
  const { initialRequestUrl, requestMethod, metadata } = pollerConfig;
  if (!initialRequestUrl || !requestMethod) {
    throw new Error(
      `Invalid serialized state: ${serializedState} for sourceOperation ${sourceOperation?.name}`,
    );
  }
  const resourceLocationConfig = metadata?.["resourceLocationConfig"] as
    ResourceLocationConfig | undefined;
  const { deserializer, expectedStatuses = [] } =
    getDeserializationHelper(initialRequestUrl, requestMethod) ?? {};
  const deserializeHelper = options?.processResponseBody ?? deserializer;
  if (!deserializeHelper) {
    throw new Error(
      `Please ensure the operation is in this client! We can't find its deserializeHelper for ${sourceOperation?.name}.`,
    );
  }
  const apiVersion = getApiVersionFromUrl(initialRequestUrl);
  return getLongRunningPoller(
    (client as any)["_client"] ?? client,
    deserializeHelper as (result: TResponse) => Promise<TResult>,
    expectedStatuses,
    {
      updateIntervalInMs: options?.updateIntervalInMs,
      abortSignal: options?.abortSignal,
      resourceLocationConfig,
      restoreFrom: serializedState,
      initialRequestUrl,
      apiVersion,
    },
  );
}

interface DeserializationHelper {
  deserializer: (result: PathUncheckedResponse) => Promise<any>;
  expectedStatuses: string[];
}

const deserializeMap: Record<string, DeserializationHelper> = {
  "DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/localRulestacks/{localRulestackName}/prefixlists/{name}":
    { deserializer: _$deleteDeserialize, expectedStatuses: ["200", "202", "204"] },
  "PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/localRulestacks/{localRulestackName}/prefixlists/{name}":
    { deserializer: _createOrUpdateDeserialize, expectedStatuses: ["200", "201", "202"] },
  "DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/localRulestacks/{localRulestackName}/localRules/{priority}":
    { deserializer: _$deleteDeserializeLocalRules, expectedStatuses: ["200", "202", "204"] },
  "PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/localRulestacks/{localRulestackName}/localRules/{priority}":
    { deserializer: _createOrUpdateDeserializeLocalRules, expectedStatuses: ["200", "201", "202"] },
  "DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/localRulestacks/{localRulestackName}/fqdnlists/{name}":
    {
      deserializer: _$deleteDeserializeFqdnListLocalRulestack,
      expectedStatuses: ["200", "202", "204"],
    },
  "PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/localRulestacks/{localRulestackName}/fqdnlists/{name}":
    {
      deserializer: _createOrUpdateDeserializeFqdnListLocalRulestack,
      expectedStatuses: ["200", "201", "202"],
    },
  "DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/localRulestacks/{localRulestackName}/certificates/{name}":
    {
      deserializer: _$deleteDeserializeCertificateObjectLocalRulestack,
      expectedStatuses: ["200", "202", "204"],
    },
  "PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/localRulestacks/{localRulestackName}/certificates/{name}":
    {
      deserializer: _createOrUpdateDeserializeCertificateObjectLocalRulestack,
      expectedStatuses: ["200", "201", "202"],
    },
  "DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/firewalls/{firewallName}/metrics/default":
    {
      deserializer: _$deleteDeserializeMetricsObjectFirewall,
      expectedStatuses: ["202", "204", "200"],
    },
  "PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/firewalls/{firewallName}/metrics/default":
    {
      deserializer: _createOrUpdateDeserializeMetricsObjectFirewall,
      expectedStatuses: ["200", "201", "202"],
    },
  "POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/localRulestacks/{localRulestackName}/commit":
    { deserializer: _commitDeserialize, expectedStatuses: ["202", "200", "201"] },
  "DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/localRulestacks/{localRulestackName}":
    { deserializer: _$deleteDeserializeLocalRulestacks, expectedStatuses: ["200", "202", "204"] },
  "PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/localRulestacks/{localRulestackName}":
    {
      deserializer: _createOrUpdateDeserializeLocalRulestacks,
      expectedStatuses: ["200", "201", "202"],
    },
  "DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/firewalls/{firewallName}":
    { deserializer: _$deleteDeserializeFirewalls, expectedStatuses: ["200", "202", "204"] },
  "PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/firewalls/{firewallName}":
    { deserializer: _createOrUpdateDeserializeFirewalls, expectedStatuses: ["200", "201", "202"] },
  "DELETE /providers/PaloAltoNetworks.Cloudngfw/globalRulestacks/{globalRulestackName}/preRules/{priority}":
    { deserializer: _$deleteDeserializePreRules, expectedStatuses: ["200", "202", "204"] },
  "PUT /providers/PaloAltoNetworks.Cloudngfw/globalRulestacks/{globalRulestackName}/preRules/{priority}":
    { deserializer: _createOrUpdateDeserializePreRules, expectedStatuses: ["200", "201", "202"] },
  "DELETE /providers/PaloAltoNetworks.Cloudngfw/globalRulestacks/{globalRulestackName}/prefixlists/{name}":
    {
      deserializer: _$deleteDeserializePrefixListGlobalRulestack,
      expectedStatuses: ["200", "202", "204"],
    },
  "PUT /providers/PaloAltoNetworks.Cloudngfw/globalRulestacks/{globalRulestackName}/prefixlists/{name}":
    {
      deserializer: _createOrUpdateDeserializePrefixListGlobalRulestack,
      expectedStatuses: ["200", "201", "202"],
    },
  "DELETE /providers/PaloAltoNetworks.Cloudngfw/globalRulestacks/{globalRulestackName}/postRules/{priority}":
    { deserializer: _$deleteDeserializePostRules, expectedStatuses: ["200", "202", "204"] },
  "PUT /providers/PaloAltoNetworks.Cloudngfw/globalRulestacks/{globalRulestackName}/postRules/{priority}":
    { deserializer: _createOrUpdateDeserializePostRules, expectedStatuses: ["200", "201", "202"] },
  "DELETE /providers/PaloAltoNetworks.Cloudngfw/globalRulestacks/{globalRulestackName}/fqdnlists/{name}":
    {
      deserializer: _$deleteDeserializeFqdnListGlobalRulestack,
      expectedStatuses: ["200", "202", "204"],
    },
  "PUT /providers/PaloAltoNetworks.Cloudngfw/globalRulestacks/{globalRulestackName}/fqdnlists/{name}":
    {
      deserializer: _createOrUpdateDeserializeFqdnListGlobalRulestack,
      expectedStatuses: ["200", "201", "202"],
    },
  "DELETE /providers/PaloAltoNetworks.Cloudngfw/globalRulestacks/{globalRulestackName}/certificates/{name}":
    {
      deserializer: _$deleteDeserializeCertificateObjectGlobalRulestack,
      expectedStatuses: ["200", "202", "204"],
    },
  "PUT /providers/PaloAltoNetworks.Cloudngfw/globalRulestacks/{globalRulestackName}/certificates/{name}":
    {
      deserializer: _createOrUpdateDeserializeCertificateObjectGlobalRulestack,
      expectedStatuses: ["200", "201", "202"],
    },
  "POST /providers/PaloAltoNetworks.Cloudngfw/globalRulestacks/{globalRulestackName}/commit": {
    deserializer: _commitDeserializeGlobalRulestack,
    expectedStatuses: ["202", "200", "201"],
  },
  "DELETE /providers/PaloAltoNetworks.Cloudngfw/globalRulestacks/{globalRulestackName}": {
    deserializer: _$deleteDeserializeGlobalRulestack,
    expectedStatuses: ["200", "202", "204"],
  },
  "PUT /providers/PaloAltoNetworks.Cloudngfw/globalRulestacks/{globalRulestackName}": {
    deserializer: _createOrUpdateDeserializeGlobalRulestack,
    expectedStatuses: ["200", "201", "202"],
  },
};

function getDeserializationHelper(
  urlStr: string,
  method: string,
): DeserializationHelper | undefined {
  const path = new URL(urlStr).pathname;
  const pathParts = path.split("/");

  // Traverse list to match the longest candidate
  // matchedLen: the length of candidate path
  // matchedValue: the matched status code array
  let matchedLen = -1,
    matchedValue: DeserializationHelper | undefined;

  // Iterate the responseMap to find a match
  for (const [key, value] of Object.entries(deserializeMap)) {
    // Extracting the path from the map key which is in format
    // GET /path/foo
    if (!key.startsWith(method)) {
      continue;
    }
    const candidatePath = getPathFromMapKey(key);
    // Get each part of the url path
    const candidateParts = candidatePath.split("/");

    // track if we have found a match to return the values found.
    let found = true;
    for (let i = candidateParts.length - 1, j = pathParts.length - 1; i >= 1 && j >= 1; i--, j--) {
      if (candidateParts[i]?.startsWith("{") && candidateParts[i]?.indexOf("}") !== -1) {
        const start = candidateParts[i]!.indexOf("}") + 1,
          end = candidateParts[i]?.length;
        // If the current part of the candidate is a "template" part
        // Try to use the suffix of pattern to match the path
        // {guid} ==> $
        // {guid}:export ==> :export$
        const isMatched = new RegExp(`${candidateParts[i]?.slice(start, end)}`).test(
          pathParts[j] || "",
        );

        if (!isMatched) {
          found = false;
          break;
        }
        continue;
      }

      // If the candidate part is not a template and
      // the parts don't match mark the candidate as not found
      // to move on with the next candidate path.
      if (candidateParts[i] !== pathParts[j]) {
        found = false;
        break;
      }
    }

    // We finished evaluating the current candidate parts
    // Update the matched value if and only if we found the longer pattern
    if (found && candidatePath.length > matchedLen) {
      matchedLen = candidatePath.length;
      matchedValue = value;
    }
  }

  return matchedValue;
}

function getPathFromMapKey(mapKey: string): string {
  const pathStart = mapKey.indexOf("/");
  return mapKey.slice(pathStart);
}

function getApiVersionFromUrl(urlStr: string): string | undefined {
  const url = new URL(urlStr);
  return url.searchParams.get("api-version") ?? undefined;
}
