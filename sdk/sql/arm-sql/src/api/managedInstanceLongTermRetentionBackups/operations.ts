// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { SqlManagementContext as Client } from "../index.js";
import type { ManagedInstanceLongTermRetentionBackup } from "../../models/models.js";
import {
  errorResponseDeserializer,
  managedInstanceLongTermRetentionBackupDeserializer,
} from "../../models/models.js";
import { getLongRunningPoller } from "../../static-helpers/pollingHelpers.js";
import { expandUrlTemplate } from "../../static-helpers/urlTemplate.js";
import type {
  ManagedInstanceLongTermRetentionBackupsSetLegalHoldImmutabilityOptionalParams,
  ManagedInstanceLongTermRetentionBackupsRemoveTimeBasedImmutabilityOptionalParams,
  ManagedInstanceLongTermRetentionBackupsRemoveLegalHoldImmutabilityOptionalParams,
  ManagedInstanceLongTermRetentionBackupsLockTimeBasedImmutabilityOptionalParams,
} from "./options.js";
import type { StreamableMethod, PathUncheckedResponse } from "@azure-rest/core-client";
import { createRestError, operationOptionsToRequestParameters } from "@azure-rest/core-client";
import type { PollerLike, OperationState } from "@azure/core-lro";

export function _setLegalHoldImmutabilitySend(
  context: Client,
  locationName: string,
  managedInstanceName: string,
  databaseName: string,
  backupName: string,
  options: ManagedInstanceLongTermRetentionBackupsSetLegalHoldImmutabilityOptionalParams = {
    requestOptions: {},
  },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/providers/Microsoft.Sql/locations/{locationName}/longTermRetentionManagedInstances/{managedInstanceName}/longTermRetentionDatabases/{databaseName}/longTermRetentionManagedInstanceBackups/{backupName}/setLegalHoldImmutability{?api%2Dversion}",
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
  return context.path(path).post({
    ...operationOptionsToRequestParameters(options),
    headers: { accept: "application/json", ...options.requestOptions?.headers },
  });
}

export async function _setLegalHoldImmutabilityDeserialize(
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
export function setLegalHoldImmutability(
  context: Client,
  locationName: string,
  managedInstanceName: string,
  databaseName: string,
  backupName: string,
  options: ManagedInstanceLongTermRetentionBackupsSetLegalHoldImmutabilityOptionalParams = {
    requestOptions: {},
  },
): PollerLike<
  OperationState<ManagedInstanceLongTermRetentionBackup>,
  ManagedInstanceLongTermRetentionBackup
> {
  return getLongRunningPoller(
    context,
    _setLegalHoldImmutabilityDeserialize,
    ["200", "202", "201"],
    {
      updateIntervalInMs: options?.updateIntervalInMs,
      abortSignal: options?.abortSignal,
      getInitialResponse: () =>
        _setLegalHoldImmutabilitySend(
          context,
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

export function _removeTimeBasedImmutabilitySend(
  context: Client,
  locationName: string,
  managedInstanceName: string,
  databaseName: string,
  backupName: string,
  options: ManagedInstanceLongTermRetentionBackupsRemoveTimeBasedImmutabilityOptionalParams = {
    requestOptions: {},
  },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/providers/Microsoft.Sql/locations/{locationName}/longTermRetentionManagedInstances/{managedInstanceName}/longTermRetentionDatabases/{databaseName}/longTermRetentionManagedInstanceBackups/{backupName}/removeTimeBasedImmutability{?api%2Dversion}",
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
  return context.path(path).post({
    ...operationOptionsToRequestParameters(options),
    headers: { accept: "application/json", ...options.requestOptions?.headers },
  });
}

export async function _removeTimeBasedImmutabilityDeserialize(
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
export function removeTimeBasedImmutability(
  context: Client,
  locationName: string,
  managedInstanceName: string,
  databaseName: string,
  backupName: string,
  options: ManagedInstanceLongTermRetentionBackupsRemoveTimeBasedImmutabilityOptionalParams = {
    requestOptions: {},
  },
): PollerLike<
  OperationState<ManagedInstanceLongTermRetentionBackup>,
  ManagedInstanceLongTermRetentionBackup
> {
  return getLongRunningPoller(
    context,
    _removeTimeBasedImmutabilityDeserialize,
    ["200", "202", "201"],
    {
      updateIntervalInMs: options?.updateIntervalInMs,
      abortSignal: options?.abortSignal,
      getInitialResponse: () =>
        _removeTimeBasedImmutabilitySend(
          context,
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

export function _removeLegalHoldImmutabilitySend(
  context: Client,
  locationName: string,
  managedInstanceName: string,
  databaseName: string,
  backupName: string,
  options: ManagedInstanceLongTermRetentionBackupsRemoveLegalHoldImmutabilityOptionalParams = {
    requestOptions: {},
  },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/providers/Microsoft.Sql/locations/{locationName}/longTermRetentionManagedInstances/{managedInstanceName}/longTermRetentionDatabases/{databaseName}/longTermRetentionManagedInstanceBackups/{backupName}/removeLegalHoldImmutability{?api%2Dversion}",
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
  return context.path(path).post({
    ...operationOptionsToRequestParameters(options),
    headers: { accept: "application/json", ...options.requestOptions?.headers },
  });
}

export async function _removeLegalHoldImmutabilityDeserialize(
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
export function removeLegalHoldImmutability(
  context: Client,
  locationName: string,
  managedInstanceName: string,
  databaseName: string,
  backupName: string,
  options: ManagedInstanceLongTermRetentionBackupsRemoveLegalHoldImmutabilityOptionalParams = {
    requestOptions: {},
  },
): PollerLike<
  OperationState<ManagedInstanceLongTermRetentionBackup>,
  ManagedInstanceLongTermRetentionBackup
> {
  return getLongRunningPoller(
    context,
    _removeLegalHoldImmutabilityDeserialize,
    ["200", "202", "201"],
    {
      updateIntervalInMs: options?.updateIntervalInMs,
      abortSignal: options?.abortSignal,
      getInitialResponse: () =>
        _removeLegalHoldImmutabilitySend(
          context,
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

export function _lockTimeBasedImmutabilitySend(
  context: Client,
  locationName: string,
  managedInstanceName: string,
  databaseName: string,
  backupName: string,
  options: ManagedInstanceLongTermRetentionBackupsLockTimeBasedImmutabilityOptionalParams = {
    requestOptions: {},
  },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/subscriptions/{subscriptionId}/providers/Microsoft.Sql/locations/{locationName}/longTermRetentionManagedInstances/{managedInstanceName}/longTermRetentionDatabases/{databaseName}/longTermRetentionManagedInstanceBackups/{backupName}/lockTimeBasedImmutability{?api%2Dversion}",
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
  return context.path(path).post({
    ...operationOptionsToRequestParameters(options),
    headers: { accept: "application/json", ...options.requestOptions?.headers },
  });
}

export async function _lockTimeBasedImmutabilityDeserialize(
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
export function lockTimeBasedImmutability(
  context: Client,
  locationName: string,
  managedInstanceName: string,
  databaseName: string,
  backupName: string,
  options: ManagedInstanceLongTermRetentionBackupsLockTimeBasedImmutabilityOptionalParams = {
    requestOptions: {},
  },
): PollerLike<
  OperationState<ManagedInstanceLongTermRetentionBackup>,
  ManagedInstanceLongTermRetentionBackup
> {
  return getLongRunningPoller(
    context,
    _lockTimeBasedImmutabilityDeserialize,
    ["200", "202", "201"],
    {
      updateIntervalInMs: options?.updateIntervalInMs,
      abortSignal: options?.abortSignal,
      getInitialResponse: () =>
        _lockTimeBasedImmutabilitySend(
          context,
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
