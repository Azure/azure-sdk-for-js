// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { SqlManagementContext as Client } from "../index.js";
import type {
  ManagedBackupShortTermRetentionPolicy,
  ManagedShortTermRetentionPolicyName,
  _ManagedBackupShortTermRetentionPolicyListResult,
} from "../../models/models.js";
import {
  errorResponseDeserializer,
  managedBackupShortTermRetentionPolicyDeserializer,
  _managedBackupShortTermRetentionPolicyListResultDeserializer,
} from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import { buildPagedAsyncIterator } from "../../static-helpers/pagingHelpers.js";
import { expandUrlTemplate } from "../../static-helpers/urlTemplate.js";
import type {
  ManagedDatabaseFromDroppedManagedInstanceBackupShortTermRetentionPoliciesListByRestorableDroppedManagedDatabaseOptionalParams,
  ManagedDatabaseFromDroppedManagedInstanceBackupShortTermRetentionPoliciesGetOptionalParams,
} from "./options.js";
import type { StreamableMethod, PathUncheckedResponse } from "@azure-rest/core-client";
import { createRestError, operationOptionsToRequestParameters } from "@azure-rest/core-client";

export function _listByRestorableDroppedManagedDatabaseSend(
  context: Client,
  locationName: string,
  restorableDroppedManagedInstanceId: string,
  restorableDroppedDatabaseId: string,
  options: ManagedDatabaseFromDroppedManagedInstanceBackupShortTermRetentionPoliciesListByRestorableDroppedManagedDatabaseOptionalParams = {
    requestOptions: {},
  },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/providers/Microsoft.Sql/locations/{locationName}/restorableDroppedManagedInstances/{restorableDroppedManagedInstanceId}/restorableDroppedManagedDatabases/{restorableDroppedDatabaseId}/backupShortTermRetentionPolicies{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      locationName: locationName,
      restorableDroppedManagedInstanceId: restorableDroppedManagedInstanceId,
      restorableDroppedDatabaseId: restorableDroppedDatabaseId,
      "api%2Dversion": context.apiVersion ?? "2026-11-01-preview",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).get({
    ...operationOptionsToRequestParameters(options),
    headers: { accept: "application/json", ...options.requestOptions?.headers },
  });
}

export async function _listByRestorableDroppedManagedDatabaseDeserialize(
  result: PathUncheckedResponse,
): Promise<_ManagedBackupShortTermRetentionPolicyListResult> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return _managedBackupShortTermRetentionPolicyListResultDeserializer(result.body);
}

/** Lists short-term retention policies for a database under a dropped managed instance. */
export function listByRestorableDroppedManagedDatabase(
  context: Client,
  locationName: string,
  restorableDroppedManagedInstanceId: string,
  restorableDroppedDatabaseId: string,
  options: ManagedDatabaseFromDroppedManagedInstanceBackupShortTermRetentionPoliciesListByRestorableDroppedManagedDatabaseOptionalParams = {
    requestOptions: {},
  },
): PagedAsyncIterableIterator<ManagedBackupShortTermRetentionPolicy> {
  return buildPagedAsyncIterator(
    context,
    () =>
      _listByRestorableDroppedManagedDatabaseSend(
        context,
        locationName,
        restorableDroppedManagedInstanceId,
        restorableDroppedDatabaseId,
        options,
      ),
    _listByRestorableDroppedManagedDatabaseDeserialize,
    ["200"],
    {
      itemName: "value",
      nextLinkName: "nextLink",
      apiVersion: context.apiVersion ?? "2026-11-01-preview",
    },
  );
}

export function _getSend(
  context: Client,
  locationName: string,
  restorableDroppedManagedInstanceId: string,
  restorableDroppedDatabaseId: string,
  policyName: ManagedShortTermRetentionPolicyName,
  options: ManagedDatabaseFromDroppedManagedInstanceBackupShortTermRetentionPoliciesGetOptionalParams = {
    requestOptions: {},
  },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/providers/Microsoft.Sql/locations/{locationName}/restorableDroppedManagedInstances/{restorableDroppedManagedInstanceId}/restorableDroppedManagedDatabases/{restorableDroppedDatabaseId}/backupShortTermRetentionPolicies/{policyName}{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      locationName: locationName,
      restorableDroppedManagedInstanceId: restorableDroppedManagedInstanceId,
      restorableDroppedDatabaseId: restorableDroppedDatabaseId,
      policyName: policyName,
      "api%2Dversion": context.apiVersion ?? "2026-11-01-preview",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).get({
    ...operationOptionsToRequestParameters(options),
    headers: { accept: "application/json", ...options.requestOptions?.headers },
  });
}

export async function _getDeserialize(
  result: PathUncheckedResponse,
): Promise<ManagedBackupShortTermRetentionPolicy> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return managedBackupShortTermRetentionPolicyDeserializer(result.body);
}

/** Gets the short-term retention policy for a database under a dropped managed instance. */
export async function get(
  context: Client,
  locationName: string,
  restorableDroppedManagedInstanceId: string,
  restorableDroppedDatabaseId: string,
  policyName: ManagedShortTermRetentionPolicyName,
  options: ManagedDatabaseFromDroppedManagedInstanceBackupShortTermRetentionPoliciesGetOptionalParams = {
    requestOptions: {},
  },
): Promise<ManagedBackupShortTermRetentionPolicy> {
  const result = await _getSend(
    context,
    locationName,
    restorableDroppedManagedInstanceId,
    restorableDroppedDatabaseId,
    policyName,
    options,
  );
  return _getDeserialize(result);
}
