// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { SqlManagementContext as Client } from "../index.js";
import type {
  ManagedInstanceLongTermRetentionBackup,
  _ManagedInstanceLongTermRetentionBackupListResult,
} from "../../models/models.js";
import {
  errorResponseDeserializer,
  managedInstanceLongTermRetentionBackupDeserializer,
  _managedInstanceLongTermRetentionBackupListResultDeserializer,
} from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import { buildPagedAsyncIterator } from "../../static-helpers/pagingHelpers.js";
import { getLongRunningPoller } from "../../static-helpers/pollingHelpers.js";
import { expandUrlTemplate } from "../../static-helpers/urlTemplate.js";
import type {
  LongTermRetentionManagedInstanceBackupsListByResourceGroupInstanceOptionalParams,
  LongTermRetentionManagedInstanceBackupsListByResourceGroupLocationOptionalParams,
  LongTermRetentionManagedInstanceBackupsListByInstanceOptionalParams,
  LongTermRetentionManagedInstanceBackupsListByLocationOptionalParams,
  LongTermRetentionManagedInstanceBackupsListByDatabaseOptionalParams,
  LongTermRetentionManagedInstanceBackupsDeleteOptionalParams,
  LongTermRetentionManagedInstanceBackupsGetOptionalParams,
  LongTermRetentionManagedInstanceBackupsListByResourceGroupDatabaseOptionalParams,
  LongTermRetentionManagedInstanceBackupsSetLegalHoldImmutabilityByResourceGroupOptionalParams,
  LongTermRetentionManagedInstanceBackupsRemoveTimeBasedImmutabilityByResourceGroupOptionalParams,
  LongTermRetentionManagedInstanceBackupsRemoveLegalHoldImmutabilityByResourceGroupOptionalParams,
  LongTermRetentionManagedInstanceBackupsLockTimeBasedImmutabilityByResourceGroupOptionalParams,
  LongTermRetentionManagedInstanceBackupsDeleteByResourceGroupOptionalParams,
  LongTermRetentionManagedInstanceBackupsGetByResourceGroupOptionalParams,
} from "./options.js";
import type { StreamableMethod, PathUncheckedResponse } from "@azure-rest/core-client";
import { createRestError, operationOptionsToRequestParameters } from "@azure-rest/core-client";
import type { PollerLike, OperationState } from "@azure/core-lro";

export function _listByResourceGroupInstanceSend(
  context: Client,
  resourceGroupName: string,
  locationName: string,
  managedInstanceName: string,
  options: LongTermRetentionManagedInstanceBackupsListByResourceGroupInstanceOptionalParams = {
    requestOptions: {},
  },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/locations/{locationName}/longTermRetentionManagedInstances/{managedInstanceName}/longTermRetentionManagedInstanceBackups{?api%2Dversion,onlyLatestPerDatabase,databaseState}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      locationName: locationName,
      managedInstanceName: managedInstanceName,
      "api%2Dversion": context.apiVersion ?? "2026-11-01-preview",
      onlyLatestPerDatabase: options?.onlyLatestPerDatabase,
      databaseState: options?.databaseState,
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

export async function _listByResourceGroupInstanceDeserialize(
  result: PathUncheckedResponse,
): Promise<_ManagedInstanceLongTermRetentionBackupListResult> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return _managedInstanceLongTermRetentionBackupListResultDeserializer(result.body);
}

/** Lists the long term retention backups for a given managed instance. */
export function listByResourceGroupInstance(
  context: Client,
  resourceGroupName: string,
  locationName: string,
  managedInstanceName: string,
  options: LongTermRetentionManagedInstanceBackupsListByResourceGroupInstanceOptionalParams = {
    requestOptions: {},
  },
): PagedAsyncIterableIterator<ManagedInstanceLongTermRetentionBackup> {
  return buildPagedAsyncIterator(
    context,
    () =>
      _listByResourceGroupInstanceSend(
        context,
        resourceGroupName,
        locationName,
        managedInstanceName,
        options,
      ),
    _listByResourceGroupInstanceDeserialize,
    ["200"],
    {
      itemName: "value",
      nextLinkName: "nextLink",
      apiVersion: context.apiVersion ?? "2026-11-01-preview",
    },
  );
}

export function _listByResourceGroupLocationSend(
  context: Client,
  resourceGroupName: string,
  locationName: string,
  options: LongTermRetentionManagedInstanceBackupsListByResourceGroupLocationOptionalParams = {
    requestOptions: {},
  },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/locations/{locationName}/longTermRetentionManagedInstanceBackups{?api%2Dversion,onlyLatestPerDatabase,databaseState,%24skip,%24top,%24filter}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      locationName: locationName,
      "api%2Dversion": context.apiVersion ?? "2026-11-01-preview",
      onlyLatestPerDatabase: options?.onlyLatestPerDatabase,
      databaseState: options?.databaseState,
      "%24skip": options?.skip,
      "%24top": options?.top,
      "%24filter": options?.filter,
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

export async function _listByResourceGroupLocationDeserialize(
  result: PathUncheckedResponse,
): Promise<_ManagedInstanceLongTermRetentionBackupListResult> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return _managedInstanceLongTermRetentionBackupListResultDeserializer(result.body);
}

/** Lists the long term retention backups for managed databases in a given location. */
export function listByResourceGroupLocation(
  context: Client,
  resourceGroupName: string,
  locationName: string,
  options: LongTermRetentionManagedInstanceBackupsListByResourceGroupLocationOptionalParams = {
    requestOptions: {},
  },
): PagedAsyncIterableIterator<ManagedInstanceLongTermRetentionBackup> {
  return buildPagedAsyncIterator(
    context,
    () => _listByResourceGroupLocationSend(context, resourceGroupName, locationName, options),
    _listByResourceGroupLocationDeserialize,
    ["200"],
    {
      itemName: "value",
      nextLinkName: "nextLink",
      apiVersion: context.apiVersion ?? "2026-11-01-preview",
    },
  );
}

export function _listByInstanceSend(
  context: Client,
  locationName: string,
  managedInstanceName: string,
  options: LongTermRetentionManagedInstanceBackupsListByInstanceOptionalParams = {
    requestOptions: {},
  },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/providers/Microsoft.Sql/locations/{locationName}/longTermRetentionManagedInstances/{managedInstanceName}/longTermRetentionManagedInstanceBackups{?api%2Dversion,onlyLatestPerDatabase,databaseState}",
    {
      subscriptionId: context.subscriptionId,
      locationName: locationName,
      managedInstanceName: managedInstanceName,
      "api%2Dversion": context.apiVersion ?? "2026-11-01-preview",
      onlyLatestPerDatabase: options?.onlyLatestPerDatabase,
      databaseState: options?.databaseState,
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

export async function _listByInstanceDeserialize(
  result: PathUncheckedResponse,
): Promise<_ManagedInstanceLongTermRetentionBackupListResult> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return _managedInstanceLongTermRetentionBackupListResultDeserializer(result.body);
}

/** Lists the long term retention backups for a given managed instance. */
export function listByInstance(
  context: Client,
  locationName: string,
  managedInstanceName: string,
  options: LongTermRetentionManagedInstanceBackupsListByInstanceOptionalParams = {
    requestOptions: {},
  },
): PagedAsyncIterableIterator<ManagedInstanceLongTermRetentionBackup> {
  return buildPagedAsyncIterator(
    context,
    () => _listByInstanceSend(context, locationName, managedInstanceName, options),
    _listByInstanceDeserialize,
    ["200"],
    {
      itemName: "value",
      nextLinkName: "nextLink",
      apiVersion: context.apiVersion ?? "2026-11-01-preview",
    },
  );
}

export function _listByLocationSend(
  context: Client,
  locationName: string,
  options: LongTermRetentionManagedInstanceBackupsListByLocationOptionalParams = {
    requestOptions: {},
  },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/providers/Microsoft.Sql/locations/{locationName}/longTermRetentionManagedInstanceBackups{?api%2Dversion,onlyLatestPerDatabase,databaseState,%24skip,%24top,%24filter}",
    {
      subscriptionId: context.subscriptionId,
      locationName: locationName,
      "api%2Dversion": context.apiVersion ?? "2026-11-01-preview",
      onlyLatestPerDatabase: options?.onlyLatestPerDatabase,
      databaseState: options?.databaseState,
      "%24skip": options?.skip,
      "%24top": options?.top,
      "%24filter": options?.filter,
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

export async function _listByLocationDeserialize(
  result: PathUncheckedResponse,
): Promise<_ManagedInstanceLongTermRetentionBackupListResult> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return _managedInstanceLongTermRetentionBackupListResultDeserializer(result.body);
}

/** Lists the long term retention backups for managed databases in a given location. */
export function listByLocation(
  context: Client,
  locationName: string,
  options: LongTermRetentionManagedInstanceBackupsListByLocationOptionalParams = {
    requestOptions: {},
  },
): PagedAsyncIterableIterator<ManagedInstanceLongTermRetentionBackup> {
  return buildPagedAsyncIterator(
    context,
    () => _listByLocationSend(context, locationName, options),
    _listByLocationDeserialize,
    ["200"],
    {
      itemName: "value",
      nextLinkName: "nextLink",
      apiVersion: context.apiVersion ?? "2026-11-01-preview",
    },
  );
}

export function _listByDatabaseSend(
  context: Client,
  locationName: string,
  managedInstanceName: string,
  databaseName: string,
  options: LongTermRetentionManagedInstanceBackupsListByDatabaseOptionalParams = {
    requestOptions: {},
  },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/providers/Microsoft.Sql/locations/{locationName}/longTermRetentionManagedInstances/{managedInstanceName}/longTermRetentionDatabases/{databaseName}/longTermRetentionManagedInstanceBackups{?api%2Dversion,onlyLatestPerDatabase,databaseState}",
    {
      subscriptionId: context.subscriptionId,
      locationName: locationName,
      managedInstanceName: managedInstanceName,
      databaseName: databaseName,
      "api%2Dversion": context.apiVersion ?? "2026-11-01-preview",
      onlyLatestPerDatabase: options?.onlyLatestPerDatabase,
      databaseState: options?.databaseState,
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

export async function _listByDatabaseDeserialize(
  result: PathUncheckedResponse,
): Promise<_ManagedInstanceLongTermRetentionBackupListResult> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return _managedInstanceLongTermRetentionBackupListResultDeserializer(result.body);
}

/** Lists all long term retention backups for a managed database. */
export function listByDatabase(
  context: Client,
  locationName: string,
  managedInstanceName: string,
  databaseName: string,
  options: LongTermRetentionManagedInstanceBackupsListByDatabaseOptionalParams = {
    requestOptions: {},
  },
): PagedAsyncIterableIterator<ManagedInstanceLongTermRetentionBackup> {
  return buildPagedAsyncIterator(
    context,
    () => _listByDatabaseSend(context, locationName, managedInstanceName, databaseName, options),
    _listByDatabaseDeserialize,
    ["200"],
    {
      itemName: "value",
      nextLinkName: "nextLink",
      apiVersion: context.apiVersion ?? "2026-11-01-preview",
    },
  );
}

export function _$deleteSend(
  context: Client,
  locationName: string,
  managedInstanceName: string,
  databaseName: string,
  backupName: string,
  options: LongTermRetentionManagedInstanceBackupsDeleteOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/providers/Microsoft.Sql/locations/{locationName}/longTermRetentionManagedInstances/{managedInstanceName}/longTermRetentionDatabases/{databaseName}/longTermRetentionManagedInstanceBackups/{backupName}{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      locationName: locationName,
      managedInstanceName: managedInstanceName,
      databaseName: databaseName,
      backupName: backupName,
      "api%2Dversion": context.apiVersion ?? "2026-11-01-preview",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).delete({ ...operationOptionsToRequestParameters(options) });
}

export async function _$deleteDeserialize(result: PathUncheckedResponse): Promise<void> {
  const expectedStatuses = ["200", "202"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return;
}

/** Deletes a long term retention backup. */
export function $delete(
  context: Client,
  locationName: string,
  managedInstanceName: string,
  databaseName: string,
  backupName: string,
  options: LongTermRetentionManagedInstanceBackupsDeleteOptionalParams = { requestOptions: {} },
): PollerLike<OperationState<void>, void> {
  return getLongRunningPoller(context, _$deleteDeserialize, ["200", "202"], {
    updateIntervalInMs: options?.updateIntervalInMs,
    abortSignal: options?.abortSignal,
    getInitialResponse: () =>
      _$deleteSend(context, locationName, managedInstanceName, databaseName, backupName, options),
    resourceLocationConfig: "location",
    apiVersion: context.apiVersion ?? "2026-11-01-preview",
  }) as PollerLike<OperationState<void>, void>;
}

export function _getSend(
  context: Client,
  locationName: string,
  managedInstanceName: string,
  databaseName: string,
  backupName: string,
  options: LongTermRetentionManagedInstanceBackupsGetOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/providers/Microsoft.Sql/locations/{locationName}/longTermRetentionManagedInstances/{managedInstanceName}/longTermRetentionDatabases/{databaseName}/longTermRetentionManagedInstanceBackups/{backupName}{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      locationName: locationName,
      managedInstanceName: managedInstanceName,
      databaseName: databaseName,
      backupName: backupName,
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
): Promise<ManagedInstanceLongTermRetentionBackup> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return managedInstanceLongTermRetentionBackupDeserializer(result.body);
}

/** Gets a long term retention backup for a managed database. */
export async function get(
  context: Client,
  locationName: string,
  managedInstanceName: string,
  databaseName: string,
  backupName: string,
  options: LongTermRetentionManagedInstanceBackupsGetOptionalParams = { requestOptions: {} },
): Promise<ManagedInstanceLongTermRetentionBackup> {
  const result = await _getSend(
    context,
    locationName,
    managedInstanceName,
    databaseName,
    backupName,
    options,
  );
  return _getDeserialize(result);
}

export function _listByResourceGroupDatabaseSend(
  context: Client,
  resourceGroupName: string,
  locationName: string,
  managedInstanceName: string,
  databaseName: string,
  options: LongTermRetentionManagedInstanceBackupsListByResourceGroupDatabaseOptionalParams = {
    requestOptions: {},
  },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/locations/{locationName}/longTermRetentionManagedInstances/{managedInstanceName}/longTermRetentionDatabases/{databaseName}/longTermRetentionManagedInstanceBackups{?api%2Dversion,onlyLatestPerDatabase,databaseState}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      locationName: locationName,
      managedInstanceName: managedInstanceName,
      databaseName: databaseName,
      "api%2Dversion": context.apiVersion ?? "2026-11-01-preview",
      onlyLatestPerDatabase: options?.onlyLatestPerDatabase,
      databaseState: options?.databaseState,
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

export async function _listByResourceGroupDatabaseDeserialize(
  result: PathUncheckedResponse,
): Promise<_ManagedInstanceLongTermRetentionBackupListResult> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return _managedInstanceLongTermRetentionBackupListResultDeserializer(result.body);
}

/** Lists all long term retention backups for a managed database. */
export function listByResourceGroupDatabase(
  context: Client,
  resourceGroupName: string,
  locationName: string,
  managedInstanceName: string,
  databaseName: string,
  options: LongTermRetentionManagedInstanceBackupsListByResourceGroupDatabaseOptionalParams = {
    requestOptions: {},
  },
): PagedAsyncIterableIterator<ManagedInstanceLongTermRetentionBackup> {
  return buildPagedAsyncIterator(
    context,
    () =>
      _listByResourceGroupDatabaseSend(
        context,
        resourceGroupName,
        locationName,
        managedInstanceName,
        databaseName,
        options,
      ),
    _listByResourceGroupDatabaseDeserialize,
    ["200"],
    {
      itemName: "value",
      nextLinkName: "nextLink",
      apiVersion: context.apiVersion ?? "2026-11-01-preview",
    },
  );
}

export function _setLegalHoldImmutabilityByResourceGroupSend(
  context: Client,
  resourceGroupName: string,
  locationName: string,
  managedInstanceName: string,
  databaseName: string,
  backupName: string,
  options: LongTermRetentionManagedInstanceBackupsSetLegalHoldImmutabilityByResourceGroupOptionalParams = {
    requestOptions: {},
  },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/locations/{locationName}/longTermRetentionManagedInstances/{managedInstanceName}/longTermRetentionDatabases/{databaseName}/longTermRetentionManagedInstanceBackups/{backupName}/setLegalHoldImmutability{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      locationName: locationName,
      managedInstanceName: managedInstanceName,
      databaseName: databaseName,
      backupName: backupName,
      "api%2Dversion": context.apiVersion ?? "2026-11-01-preview",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).post({
    ...operationOptionsToRequestParameters(options),
    headers: { accept: "application/json", ...options.requestOptions?.headers },
  });
}

export async function _setLegalHoldImmutabilityByResourceGroupDeserialize(
  result: PathUncheckedResponse,
): Promise<ManagedInstanceLongTermRetentionBackup> {
  const expectedStatuses = ["200", "202", "201"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return managedInstanceLongTermRetentionBackupDeserializer(result.body);
}

/** Set legal hold immutability of an existing managed instance long term retention backup. */
export function setLegalHoldImmutabilityByResourceGroup(
  context: Client,
  resourceGroupName: string,
  locationName: string,
  managedInstanceName: string,
  databaseName: string,
  backupName: string,
  options: LongTermRetentionManagedInstanceBackupsSetLegalHoldImmutabilityByResourceGroupOptionalParams = {
    requestOptions: {},
  },
): PollerLike<
  OperationState<ManagedInstanceLongTermRetentionBackup>,
  ManagedInstanceLongTermRetentionBackup
> {
  return getLongRunningPoller(
    context,
    _setLegalHoldImmutabilityByResourceGroupDeserialize,
    ["200", "202", "201"],
    {
      updateIntervalInMs: options?.updateIntervalInMs,
      abortSignal: options?.abortSignal,
      getInitialResponse: () =>
        _setLegalHoldImmutabilityByResourceGroupSend(
          context,
          resourceGroupName,
          locationName,
          managedInstanceName,
          databaseName,
          backupName,
          options,
        ),
      resourceLocationConfig: "location",
      apiVersion: context.apiVersion ?? "2026-11-01-preview",
    },
  ) as PollerLike<
    OperationState<ManagedInstanceLongTermRetentionBackup>,
    ManagedInstanceLongTermRetentionBackup
  >;
}

export function _removeTimeBasedImmutabilityByResourceGroupSend(
  context: Client,
  resourceGroupName: string,
  locationName: string,
  managedInstanceName: string,
  databaseName: string,
  backupName: string,
  options: LongTermRetentionManagedInstanceBackupsRemoveTimeBasedImmutabilityByResourceGroupOptionalParams = {
    requestOptions: {},
  },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/locations/{locationName}/longTermRetentionManagedInstances/{managedInstanceName}/longTermRetentionDatabases/{databaseName}/longTermRetentionManagedInstanceBackups/{backupName}/removeTimeBasedImmutability{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      locationName: locationName,
      managedInstanceName: managedInstanceName,
      databaseName: databaseName,
      backupName: backupName,
      "api%2Dversion": context.apiVersion ?? "2026-11-01-preview",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).post({
    ...operationOptionsToRequestParameters(options),
    headers: { accept: "application/json", ...options.requestOptions?.headers },
  });
}

export async function _removeTimeBasedImmutabilityByResourceGroupDeserialize(
  result: PathUncheckedResponse,
): Promise<ManagedInstanceLongTermRetentionBackup> {
  const expectedStatuses = ["200", "202", "201"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return managedInstanceLongTermRetentionBackupDeserializer(result.body);
}

/** Remove time based immutability of an existing managed instance long term retention backup. */
export function removeTimeBasedImmutabilityByResourceGroup(
  context: Client,
  resourceGroupName: string,
  locationName: string,
  managedInstanceName: string,
  databaseName: string,
  backupName: string,
  options: LongTermRetentionManagedInstanceBackupsRemoveTimeBasedImmutabilityByResourceGroupOptionalParams = {
    requestOptions: {},
  },
): PollerLike<
  OperationState<ManagedInstanceLongTermRetentionBackup>,
  ManagedInstanceLongTermRetentionBackup
> {
  return getLongRunningPoller(
    context,
    _removeTimeBasedImmutabilityByResourceGroupDeserialize,
    ["200", "202", "201"],
    {
      updateIntervalInMs: options?.updateIntervalInMs,
      abortSignal: options?.abortSignal,
      getInitialResponse: () =>
        _removeTimeBasedImmutabilityByResourceGroupSend(
          context,
          resourceGroupName,
          locationName,
          managedInstanceName,
          databaseName,
          backupName,
          options,
        ),
      resourceLocationConfig: "location",
      apiVersion: context.apiVersion ?? "2026-11-01-preview",
    },
  ) as PollerLike<
    OperationState<ManagedInstanceLongTermRetentionBackup>,
    ManagedInstanceLongTermRetentionBackup
  >;
}

export function _removeLegalHoldImmutabilityByResourceGroupSend(
  context: Client,
  resourceGroupName: string,
  locationName: string,
  managedInstanceName: string,
  databaseName: string,
  backupName: string,
  options: LongTermRetentionManagedInstanceBackupsRemoveLegalHoldImmutabilityByResourceGroupOptionalParams = {
    requestOptions: {},
  },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/locations/{locationName}/longTermRetentionManagedInstances/{managedInstanceName}/longTermRetentionDatabases/{databaseName}/longTermRetentionManagedInstanceBackups/{backupName}/removeLegalHoldImmutability{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      locationName: locationName,
      managedInstanceName: managedInstanceName,
      databaseName: databaseName,
      backupName: backupName,
      "api%2Dversion": context.apiVersion ?? "2026-11-01-preview",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).post({
    ...operationOptionsToRequestParameters(options),
    headers: { accept: "application/json", ...options.requestOptions?.headers },
  });
}

export async function _removeLegalHoldImmutabilityByResourceGroupDeserialize(
  result: PathUncheckedResponse,
): Promise<ManagedInstanceLongTermRetentionBackup> {
  const expectedStatuses = ["200", "202", "201"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return managedInstanceLongTermRetentionBackupDeserializer(result.body);
}

/** Remove legal hold immutability of an existing managed instance long term retention backup. */
export function removeLegalHoldImmutabilityByResourceGroup(
  context: Client,
  resourceGroupName: string,
  locationName: string,
  managedInstanceName: string,
  databaseName: string,
  backupName: string,
  options: LongTermRetentionManagedInstanceBackupsRemoveLegalHoldImmutabilityByResourceGroupOptionalParams = {
    requestOptions: {},
  },
): PollerLike<
  OperationState<ManagedInstanceLongTermRetentionBackup>,
  ManagedInstanceLongTermRetentionBackup
> {
  return getLongRunningPoller(
    context,
    _removeLegalHoldImmutabilityByResourceGroupDeserialize,
    ["200", "202", "201"],
    {
      updateIntervalInMs: options?.updateIntervalInMs,
      abortSignal: options?.abortSignal,
      getInitialResponse: () =>
        _removeLegalHoldImmutabilityByResourceGroupSend(
          context,
          resourceGroupName,
          locationName,
          managedInstanceName,
          databaseName,
          backupName,
          options,
        ),
      resourceLocationConfig: "location",
      apiVersion: context.apiVersion ?? "2026-11-01-preview",
    },
  ) as PollerLike<
    OperationState<ManagedInstanceLongTermRetentionBackup>,
    ManagedInstanceLongTermRetentionBackup
  >;
}

export function _lockTimeBasedImmutabilityByResourceGroupSend(
  context: Client,
  resourceGroupName: string,
  locationName: string,
  managedInstanceName: string,
  databaseName: string,
  backupName: string,
  options: LongTermRetentionManagedInstanceBackupsLockTimeBasedImmutabilityByResourceGroupOptionalParams = {
    requestOptions: {},
  },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/locations/{locationName}/longTermRetentionManagedInstances/{managedInstanceName}/longTermRetentionDatabases/{databaseName}/longTermRetentionManagedInstanceBackups/{backupName}/lockTimeBasedImmutability{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      locationName: locationName,
      managedInstanceName: managedInstanceName,
      databaseName: databaseName,
      backupName: backupName,
      "api%2Dversion": context.apiVersion ?? "2026-11-01-preview",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).post({
    ...operationOptionsToRequestParameters(options),
    headers: { accept: "application/json", ...options.requestOptions?.headers },
  });
}

export async function _lockTimeBasedImmutabilityByResourceGroupDeserialize(
  result: PathUncheckedResponse,
): Promise<ManagedInstanceLongTermRetentionBackup> {
  const expectedStatuses = ["200", "202", "201"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return managedInstanceLongTermRetentionBackupDeserializer(result.body);
}

/** Lock time based immutability of an existing managed instance long term retention backup. */
export function lockTimeBasedImmutabilityByResourceGroup(
  context: Client,
  resourceGroupName: string,
  locationName: string,
  managedInstanceName: string,
  databaseName: string,
  backupName: string,
  options: LongTermRetentionManagedInstanceBackupsLockTimeBasedImmutabilityByResourceGroupOptionalParams = {
    requestOptions: {},
  },
): PollerLike<
  OperationState<ManagedInstanceLongTermRetentionBackup>,
  ManagedInstanceLongTermRetentionBackup
> {
  return getLongRunningPoller(
    context,
    _lockTimeBasedImmutabilityByResourceGroupDeserialize,
    ["200", "202", "201"],
    {
      updateIntervalInMs: options?.updateIntervalInMs,
      abortSignal: options?.abortSignal,
      getInitialResponse: () =>
        _lockTimeBasedImmutabilityByResourceGroupSend(
          context,
          resourceGroupName,
          locationName,
          managedInstanceName,
          databaseName,
          backupName,
          options,
        ),
      resourceLocationConfig: "location",
      apiVersion: context.apiVersion ?? "2026-11-01-preview",
    },
  ) as PollerLike<
    OperationState<ManagedInstanceLongTermRetentionBackup>,
    ManagedInstanceLongTermRetentionBackup
  >;
}

export function _deleteByResourceGroupSend(
  context: Client,
  resourceGroupName: string,
  locationName: string,
  managedInstanceName: string,
  databaseName: string,
  backupName: string,
  options: LongTermRetentionManagedInstanceBackupsDeleteByResourceGroupOptionalParams = {
    requestOptions: {},
  },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/locations/{locationName}/longTermRetentionManagedInstances/{managedInstanceName}/longTermRetentionDatabases/{databaseName}/longTermRetentionManagedInstanceBackups/{backupName}{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      locationName: locationName,
      managedInstanceName: managedInstanceName,
      databaseName: databaseName,
      backupName: backupName,
      "api%2Dversion": context.apiVersion ?? "2026-11-01-preview",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).delete({ ...operationOptionsToRequestParameters(options) });
}

export async function _deleteByResourceGroupDeserialize(
  result: PathUncheckedResponse,
): Promise<void> {
  const expectedStatuses = ["200", "202"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return;
}

/** Deletes a long term retention backup. */
export function deleteByResourceGroup(
  context: Client,
  resourceGroupName: string,
  locationName: string,
  managedInstanceName: string,
  databaseName: string,
  backupName: string,
  options: LongTermRetentionManagedInstanceBackupsDeleteByResourceGroupOptionalParams = {
    requestOptions: {},
  },
): PollerLike<OperationState<void>, void> {
  return getLongRunningPoller(context, _deleteByResourceGroupDeserialize, ["200", "202"], {
    updateIntervalInMs: options?.updateIntervalInMs,
    abortSignal: options?.abortSignal,
    getInitialResponse: () =>
      _deleteByResourceGroupSend(
        context,
        resourceGroupName,
        locationName,
        managedInstanceName,
        databaseName,
        backupName,
        options,
      ),
    resourceLocationConfig: "location",
    apiVersion: context.apiVersion ?? "2026-11-01-preview",
  }) as PollerLike<OperationState<void>, void>;
}

export function _getByResourceGroupSend(
  context: Client,
  resourceGroupName: string,
  locationName: string,
  managedInstanceName: string,
  databaseName: string,
  backupName: string,
  options: LongTermRetentionManagedInstanceBackupsGetByResourceGroupOptionalParams = {
    requestOptions: {},
  },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/locations/{locationName}/longTermRetentionManagedInstances/{managedInstanceName}/longTermRetentionDatabases/{databaseName}/longTermRetentionManagedInstanceBackups/{backupName}{?api%2Dversion}",
    {
      subscriptionId: context.subscriptionId,
      resourceGroupName: resourceGroupName,
      locationName: locationName,
      managedInstanceName: managedInstanceName,
      databaseName: databaseName,
      backupName: backupName,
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

export async function _getByResourceGroupDeserialize(
  result: PathUncheckedResponse,
): Promise<ManagedInstanceLongTermRetentionBackup> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    const error = createRestError(result);
    if (result.body) {
      error.details = errorResponseDeserializer(result.body);
    }

    throw error;
  }

  return managedInstanceLongTermRetentionBackupDeserializer(result.body);
}

/** Gets a long term retention backup for a managed database. */
export async function getByResourceGroup(
  context: Client,
  resourceGroupName: string,
  locationName: string,
  managedInstanceName: string,
  databaseName: string,
  backupName: string,
  options: LongTermRetentionManagedInstanceBackupsGetByResourceGroupOptionalParams = {
    requestOptions: {},
  },
): Promise<ManagedInstanceLongTermRetentionBackup> {
  const result = await _getByResourceGroupSend(
    context,
    resourceGroupName,
    locationName,
    managedInstanceName,
    databaseName,
    backupName,
    options,
  );
  return _getByResourceGroupDeserialize(result);
}
