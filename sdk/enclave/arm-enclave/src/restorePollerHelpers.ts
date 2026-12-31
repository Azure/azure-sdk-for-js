// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { MissionClient } from "./missionClient.js";
import {
  _notifyInitiatorDeserialize,
  _$deleteDeserialize,
  _updateDeserialize,
  _createOrUpdateDeserialize,
} from "./api/approval/operations.js";
import {
  _$deleteDeserialize as _$deleteDeserializeServiceCatalog,
  _updateDeserialize as _updateDeserializeServiceCatalog,
  _createOrUpdateDeserialize as _createOrUpdateDeserializeServiceCatalog,
} from "./api/serviceCatalog/operations.js";
import {
  _$deleteDeserialize as _$deleteDeserializeDedicatedHub,
  _updateDeserialize as _updateDeserializeDedicatedHub,
  _createOrUpdateDeserialize as _createOrUpdateDeserializeDedicatedHub,
} from "./api/dedicatedHub/operations.js";
import {
  _syncDeserialize,
  _handleApprovalDeletionDeserialize,
  _handleApprovalCreationDeserialize,
  _$deleteDeserialize as _$deleteDeserializeCommunityEndpoints,
  _updateDeserialize as _updateDeserializeCommunityEndpoints,
  _createOrUpdateDeserialize as _createOrUpdateDeserializeCommunityEndpoints,
} from "./api/communityEndpoints/operations.js";
import {
  _handleApprovalDeletionDeserialize as _handleApprovalDeletionDeserializeEnclaveEndpoints,
  _handleApprovalCreationDeserialize as _handleApprovalCreationDeserializeEnclaveEndpoints,
  _$deleteDeserialize as _$deleteDeserializeEnclaveEndpoints,
  _updateDeserialize as _updateDeserializeEnclaveEndpoints,
  _createOrUpdateDeserialize as _createOrUpdateDeserializeEnclaveEndpoints,
} from "./api/enclaveEndpoints/operations.js";
import {
  _handleApprovalDeletionDeserialize as _handleApprovalDeletionDeserializeEnclaveConnection,
  _handleApprovalCreationDeserialize as _handleApprovalCreationDeserializeEnclaveConnection,
  _$deleteDeserialize as _$deleteDeserializeEnclaveConnection,
  _updateDeserialize as _updateDeserializeEnclaveConnection,
  _createOrUpdateDeserialize as _createOrUpdateDeserializeEnclaveConnection,
} from "./api/enclaveConnection/operations.js";
import {
  _$deleteDeserialize as _$deleteDeserializeTransitHub,
  _updateDeserialize as _updateDeserializeTransitHub,
  _createOrUpdateDeserialize as _createOrUpdateDeserializeTransitHub,
} from "./api/transitHub/operations.js";
import {
  _$deleteDeserialize as _$deleteDeserializeCommunity,
  _updateDeserialize as _updateDeserializeCommunity,
  _createOrUpdateDeserialize as _createOrUpdateDeserializeCommunity,
} from "./api/community/operations.js";
import {
  _handleApprovalDeletionDeserialize as _handleApprovalDeletionDeserializeVirtualEnclave,
  _handleApprovalCreationDeserialize as _handleApprovalCreationDeserializeVirtualEnclave,
  _$deleteDeserialize as _$deleteDeserializeVirtualEnclave,
  _updateDeserialize as _updateDeserializeVirtualEnclave,
  _createOrUpdateDeserialize as _createOrUpdateDeserializeVirtualEnclave,
} from "./api/virtualEnclave/operations.js";
import {
  _$deleteDeserialize as _$deleteDeserializeWorkload,
  _updateDeserialize as _updateDeserializeWorkload,
  _createOrUpdateDeserialize as _createOrUpdateDeserializeWorkload,
} from "./api/workload/operations.js";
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
  client: MissionClient,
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
  "POST /{resourceUri}/providers/Microsoft.Mission/approvals/{approvalName}/notifyInitiator": {
    deserializer: _notifyInitiatorDeserialize,
    expectedStatuses: ["200", "202", "201"],
  },
  "DELETE /{resourceUri}/providers/Microsoft.Mission/approvals/{approvalName}": {
    deserializer: _$deleteDeserialize,
    expectedStatuses: ["202", "204", "200"],
  },
  "PATCH /{resourceUri}/providers/Microsoft.Mission/approvals/{approvalName}": {
    deserializer: _updateDeserialize,
    expectedStatuses: ["200", "202", "201"],
  },
  "PUT /{resourceUri}/providers/Microsoft.Mission/approvals/{approvalName}": {
    deserializer: _createOrUpdateDeserialize,
    expectedStatuses: ["200", "201", "202"],
  },
  "DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/serviceCatalogs/{serviceCatalogName}":
    { deserializer: _$deleteDeserializeServiceCatalog, expectedStatuses: ["202", "204", "200"] },
  "PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/serviceCatalogs/{serviceCatalogName}":
    { deserializer: _updateDeserializeServiceCatalog, expectedStatuses: ["200", "202", "201"] },
  "PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/serviceCatalogs/{serviceCatalogName}":
    {
      deserializer: _createOrUpdateDeserializeServiceCatalog,
      expectedStatuses: ["200", "201", "202"],
    },
  "DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/communities/{communityName}/dedicatedHubs/{dedicatedHubName}":
    { deserializer: _$deleteDeserializeDedicatedHub, expectedStatuses: ["202", "204", "200"] },
  "PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/communities/{communityName}/dedicatedHubs/{dedicatedHubName}":
    { deserializer: _updateDeserializeDedicatedHub, expectedStatuses: ["200", "202", "201"] },
  "PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/communities/{communityName}/dedicatedHubs/{dedicatedHubName}":
    {
      deserializer: _createOrUpdateDeserializeDedicatedHub,
      expectedStatuses: ["200", "201", "202"],
    },
  "POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/communities/{communityName}/communityEndpoints/{communityEndpointName}/sync":
    { deserializer: _syncDeserialize, expectedStatuses: ["200", "202", "201"] },
  "POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/communities/{communityName}/communityEndpoints/{communityEndpointName}/handleApprovalDeletion":
    { deserializer: _handleApprovalDeletionDeserialize, expectedStatuses: ["200", "202", "201"] },
  "POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/communities/{communityName}/communityEndpoints/{communityEndpointName}/handleApprovalCreation":
    { deserializer: _handleApprovalCreationDeserialize, expectedStatuses: ["200", "202", "201"] },
  "DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/communities/{communityName}/communityEndpoints/{communityEndpointName}":
    {
      deserializer: _$deleteDeserializeCommunityEndpoints,
      expectedStatuses: ["202", "204", "200"],
    },
  "PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/communities/{communityName}/communityEndpoints/{communityEndpointName}":
    { deserializer: _updateDeserializeCommunityEndpoints, expectedStatuses: ["200", "202", "201"] },
  "PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/communities/{communityName}/communityEndpoints/{communityEndpointName}":
    {
      deserializer: _createOrUpdateDeserializeCommunityEndpoints,
      expectedStatuses: ["200", "201", "202"],
    },
  "POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/virtualEnclaves/{virtualEnclaveName}/enclaveEndpoints/{enclaveEndpointName}/handleApprovalDeletion":
    {
      deserializer: _handleApprovalDeletionDeserializeEnclaveEndpoints,
      expectedStatuses: ["200", "202", "201"],
    },
  "POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/virtualEnclaves/{virtualEnclaveName}/enclaveEndpoints/{enclaveEndpointName}/handleApprovalCreation":
    {
      deserializer: _handleApprovalCreationDeserializeEnclaveEndpoints,
      expectedStatuses: ["200", "202", "201"],
    },
  "DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/virtualEnclaves/{virtualEnclaveName}/enclaveEndpoints/{enclaveEndpointName}":
    { deserializer: _$deleteDeserializeEnclaveEndpoints, expectedStatuses: ["202", "204", "200"] },
  "PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/virtualEnclaves/{virtualEnclaveName}/enclaveEndpoints/{enclaveEndpointName}":
    { deserializer: _updateDeserializeEnclaveEndpoints, expectedStatuses: ["200", "202", "201"] },
  "PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/virtualEnclaves/{virtualEnclaveName}/enclaveEndpoints/{enclaveEndpointName}":
    {
      deserializer: _createOrUpdateDeserializeEnclaveEndpoints,
      expectedStatuses: ["200", "201", "202"],
    },
  "POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/enclaveConnections/{enclaveConnectionName}/handleApprovalDeletion":
    {
      deserializer: _handleApprovalDeletionDeserializeEnclaveConnection,
      expectedStatuses: ["200", "202", "201"],
    },
  "POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/enclaveConnections/{enclaveConnectionName}/handleApprovalCreation":
    {
      deserializer: _handleApprovalCreationDeserializeEnclaveConnection,
      expectedStatuses: ["200", "202", "201"],
    },
  "DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/enclaveConnections/{enclaveConnectionName}":
    { deserializer: _$deleteDeserializeEnclaveConnection, expectedStatuses: ["202", "204", "200"] },
  "PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/enclaveConnections/{enclaveConnectionName}":
    { deserializer: _updateDeserializeEnclaveConnection, expectedStatuses: ["200", "202", "201"] },
  "PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/enclaveConnections/{enclaveConnectionName}":
    {
      deserializer: _createOrUpdateDeserializeEnclaveConnection,
      expectedStatuses: ["200", "201", "202"],
    },
  "DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/communities/{communityName}/transitHubs/{transitHubName}":
    { deserializer: _$deleteDeserializeTransitHub, expectedStatuses: ["202", "204", "200"] },
  "PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/communities/{communityName}/transitHubs/{transitHubName}":
    { deserializer: _updateDeserializeTransitHub, expectedStatuses: ["200", "202", "201"] },
  "PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/communities/{communityName}/transitHubs/{transitHubName}":
    { deserializer: _createOrUpdateDeserializeTransitHub, expectedStatuses: ["200", "201", "202"] },
  "DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/communities/{communityName}":
    { deserializer: _$deleteDeserializeCommunity, expectedStatuses: ["202", "204", "200"] },
  "PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/communities/{communityName}":
    { deserializer: _updateDeserializeCommunity, expectedStatuses: ["200", "202", "201"] },
  "PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/communities/{communityName}":
    { deserializer: _createOrUpdateDeserializeCommunity, expectedStatuses: ["200", "201", "202"] },
  "POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/virtualEnclaves/{virtualEnclaveName}/handleApprovalDeletion":
    {
      deserializer: _handleApprovalDeletionDeserializeVirtualEnclave,
      expectedStatuses: ["200", "202", "201"],
    },
  "POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/virtualEnclaves/{virtualEnclaveName}/handleApprovalCreation":
    {
      deserializer: _handleApprovalCreationDeserializeVirtualEnclave,
      expectedStatuses: ["200", "202", "201"],
    },
  "DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/virtualEnclaves/{virtualEnclaveName}":
    { deserializer: _$deleteDeserializeVirtualEnclave, expectedStatuses: ["202", "204", "200"] },
  "PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/virtualEnclaves/{virtualEnclaveName}":
    { deserializer: _updateDeserializeVirtualEnclave, expectedStatuses: ["200", "202", "201"] },
  "PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/virtualEnclaves/{virtualEnclaveName}":
    {
      deserializer: _createOrUpdateDeserializeVirtualEnclave,
      expectedStatuses: ["200", "201", "202"],
    },
  "DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/virtualEnclaves/{virtualEnclaveName}/workloads/{workloadName}":
    { deserializer: _$deleteDeserializeWorkload, expectedStatuses: ["202", "204", "200"] },
  "PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/virtualEnclaves/{virtualEnclaveName}/workloads/{workloadName}":
    { deserializer: _updateDeserializeWorkload, expectedStatuses: ["200", "202", "201"] },
  "PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/virtualEnclaves/{virtualEnclaveName}/workloads/{workloadName}":
    { deserializer: _createOrUpdateDeserializeWorkload, expectedStatuses: ["200", "201", "202"] },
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
