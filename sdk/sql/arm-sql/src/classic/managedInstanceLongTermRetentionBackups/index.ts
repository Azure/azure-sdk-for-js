// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { SqlManagementContext } from "../../api/sqlManagementContext.js";
import {
  setLegalHoldImmutability,
  removeTimeBasedImmutability,
  removeLegalHoldImmutability,
  lockTimeBasedImmutability,
} from "../../api/managedInstanceLongTermRetentionBackups/operations.js";
import type {
  ManagedInstanceLongTermRetentionBackupsSetLegalHoldImmutabilityOptionalParams,
  ManagedInstanceLongTermRetentionBackupsRemoveTimeBasedImmutabilityOptionalParams,
  ManagedInstanceLongTermRetentionBackupsRemoveLegalHoldImmutabilityOptionalParams,
  ManagedInstanceLongTermRetentionBackupsLockTimeBasedImmutabilityOptionalParams,
} from "../../api/managedInstanceLongTermRetentionBackups/options.js";
import type { ManagedInstanceLongTermRetentionBackup } from "../../models/models.js";
import type { SimplePollerLike } from "../../static-helpers/simplePollerHelpers.js";
import { getSimplePoller } from "../../static-helpers/simplePollerHelpers.js";
import type { PollerLike, OperationState } from "@azure/core-lro";

/** Interface representing a ManagedInstanceLongTermRetentionBackups operations. */
export interface ManagedInstanceLongTermRetentionBackupsOperations {
  /** Set legal hold immutability of an existing managed instance long term retention backup. */
  setLegalHoldImmutability: (
    locationName: string,
    managedInstanceName: string,
    databaseName: string,
    backupName: string,
    options?: ManagedInstanceLongTermRetentionBackupsSetLegalHoldImmutabilityOptionalParams,
  ) => PollerLike<
    OperationState<ManagedInstanceLongTermRetentionBackup>,
    ManagedInstanceLongTermRetentionBackup
  >;
  /** @deprecated use setLegalHoldImmutability instead */
  beginSetLegalHoldImmutability: (
    locationName: string,
    managedInstanceName: string,
    databaseName: string,
    backupName: string,
    options?: ManagedInstanceLongTermRetentionBackupsSetLegalHoldImmutabilityOptionalParams,
  ) => Promise<
    SimplePollerLike<
      OperationState<ManagedInstanceLongTermRetentionBackup>,
      ManagedInstanceLongTermRetentionBackup
    >
  >;
  /** @deprecated use setLegalHoldImmutability instead */
  beginSetLegalHoldImmutabilityAndWait: (
    locationName: string,
    managedInstanceName: string,
    databaseName: string,
    backupName: string,
    options?: ManagedInstanceLongTermRetentionBackupsSetLegalHoldImmutabilityOptionalParams,
  ) => Promise<ManagedInstanceLongTermRetentionBackup>;
  /** Remove time based immutability of an existing managed instance long term retention backup. */
  removeTimeBasedImmutability: (
    locationName: string,
    managedInstanceName: string,
    databaseName: string,
    backupName: string,
    options?: ManagedInstanceLongTermRetentionBackupsRemoveTimeBasedImmutabilityOptionalParams,
  ) => PollerLike<
    OperationState<ManagedInstanceLongTermRetentionBackup>,
    ManagedInstanceLongTermRetentionBackup
  >;
  /** @deprecated use removeTimeBasedImmutability instead */
  beginRemoveTimeBasedImmutability: (
    locationName: string,
    managedInstanceName: string,
    databaseName: string,
    backupName: string,
    options?: ManagedInstanceLongTermRetentionBackupsRemoveTimeBasedImmutabilityOptionalParams,
  ) => Promise<
    SimplePollerLike<
      OperationState<ManagedInstanceLongTermRetentionBackup>,
      ManagedInstanceLongTermRetentionBackup
    >
  >;
  /** @deprecated use removeTimeBasedImmutability instead */
  beginRemoveTimeBasedImmutabilityAndWait: (
    locationName: string,
    managedInstanceName: string,
    databaseName: string,
    backupName: string,
    options?: ManagedInstanceLongTermRetentionBackupsRemoveTimeBasedImmutabilityOptionalParams,
  ) => Promise<ManagedInstanceLongTermRetentionBackup>;
  /** Remove legal hold immutability of an existing managed instance long term retention backup. */
  removeLegalHoldImmutability: (
    locationName: string,
    managedInstanceName: string,
    databaseName: string,
    backupName: string,
    options?: ManagedInstanceLongTermRetentionBackupsRemoveLegalHoldImmutabilityOptionalParams,
  ) => PollerLike<
    OperationState<ManagedInstanceLongTermRetentionBackup>,
    ManagedInstanceLongTermRetentionBackup
  >;
  /** @deprecated use removeLegalHoldImmutability instead */
  beginRemoveLegalHoldImmutability: (
    locationName: string,
    managedInstanceName: string,
    databaseName: string,
    backupName: string,
    options?: ManagedInstanceLongTermRetentionBackupsRemoveLegalHoldImmutabilityOptionalParams,
  ) => Promise<
    SimplePollerLike<
      OperationState<ManagedInstanceLongTermRetentionBackup>,
      ManagedInstanceLongTermRetentionBackup
    >
  >;
  /** @deprecated use removeLegalHoldImmutability instead */
  beginRemoveLegalHoldImmutabilityAndWait: (
    locationName: string,
    managedInstanceName: string,
    databaseName: string,
    backupName: string,
    options?: ManagedInstanceLongTermRetentionBackupsRemoveLegalHoldImmutabilityOptionalParams,
  ) => Promise<ManagedInstanceLongTermRetentionBackup>;
  /** Lock time based immutability of an existing managed instance long term retention backup. */
  lockTimeBasedImmutability: (
    locationName: string,
    managedInstanceName: string,
    databaseName: string,
    backupName: string,
    options?: ManagedInstanceLongTermRetentionBackupsLockTimeBasedImmutabilityOptionalParams,
  ) => PollerLike<
    OperationState<ManagedInstanceLongTermRetentionBackup>,
    ManagedInstanceLongTermRetentionBackup
  >;
  /** @deprecated use lockTimeBasedImmutability instead */
  beginLockTimeBasedImmutability: (
    locationName: string,
    managedInstanceName: string,
    databaseName: string,
    backupName: string,
    options?: ManagedInstanceLongTermRetentionBackupsLockTimeBasedImmutabilityOptionalParams,
  ) => Promise<
    SimplePollerLike<
      OperationState<ManagedInstanceLongTermRetentionBackup>,
      ManagedInstanceLongTermRetentionBackup
    >
  >;
  /** @deprecated use lockTimeBasedImmutability instead */
  beginLockTimeBasedImmutabilityAndWait: (
    locationName: string,
    managedInstanceName: string,
    databaseName: string,
    backupName: string,
    options?: ManagedInstanceLongTermRetentionBackupsLockTimeBasedImmutabilityOptionalParams,
  ) => Promise<ManagedInstanceLongTermRetentionBackup>;
}

function _getManagedInstanceLongTermRetentionBackups(context: SqlManagementContext) {
  return {
    setLegalHoldImmutability: (
      locationName: string,
      managedInstanceName: string,
      databaseName: string,
      backupName: string,
      options?: ManagedInstanceLongTermRetentionBackupsSetLegalHoldImmutabilityOptionalParams,
    ) =>
      setLegalHoldImmutability(
        context,
        locationName,
        managedInstanceName,
        databaseName,
        backupName,
        options,
      ),
    beginSetLegalHoldImmutability: async (
      locationName: string,
      managedInstanceName: string,
      databaseName: string,
      backupName: string,
      options?: ManagedInstanceLongTermRetentionBackupsSetLegalHoldImmutabilityOptionalParams,
    ) => {
      const poller = setLegalHoldImmutability(
        context,
        locationName,
        managedInstanceName,
        databaseName,
        backupName,
        options,
      );
      await poller.submitted();
      return getSimplePoller(poller);
    },
    beginSetLegalHoldImmutabilityAndWait: async (
      locationName: string,
      managedInstanceName: string,
      databaseName: string,
      backupName: string,
      options?: ManagedInstanceLongTermRetentionBackupsSetLegalHoldImmutabilityOptionalParams,
    ) => {
      return await setLegalHoldImmutability(
        context,
        locationName,
        managedInstanceName,
        databaseName,
        backupName,
        options,
      );
    },
    removeTimeBasedImmutability: (
      locationName: string,
      managedInstanceName: string,
      databaseName: string,
      backupName: string,
      options?: ManagedInstanceLongTermRetentionBackupsRemoveTimeBasedImmutabilityOptionalParams,
    ) =>
      removeTimeBasedImmutability(
        context,
        locationName,
        managedInstanceName,
        databaseName,
        backupName,
        options,
      ),
    beginRemoveTimeBasedImmutability: async (
      locationName: string,
      managedInstanceName: string,
      databaseName: string,
      backupName: string,
      options?: ManagedInstanceLongTermRetentionBackupsRemoveTimeBasedImmutabilityOptionalParams,
    ) => {
      const poller = removeTimeBasedImmutability(
        context,
        locationName,
        managedInstanceName,
        databaseName,
        backupName,
        options,
      );
      await poller.submitted();
      return getSimplePoller(poller);
    },
    beginRemoveTimeBasedImmutabilityAndWait: async (
      locationName: string,
      managedInstanceName: string,
      databaseName: string,
      backupName: string,
      options?: ManagedInstanceLongTermRetentionBackupsRemoveTimeBasedImmutabilityOptionalParams,
    ) => {
      return await removeTimeBasedImmutability(
        context,
        locationName,
        managedInstanceName,
        databaseName,
        backupName,
        options,
      );
    },
    removeLegalHoldImmutability: (
      locationName: string,
      managedInstanceName: string,
      databaseName: string,
      backupName: string,
      options?: ManagedInstanceLongTermRetentionBackupsRemoveLegalHoldImmutabilityOptionalParams,
    ) =>
      removeLegalHoldImmutability(
        context,
        locationName,
        managedInstanceName,
        databaseName,
        backupName,
        options,
      ),
    beginRemoveLegalHoldImmutability: async (
      locationName: string,
      managedInstanceName: string,
      databaseName: string,
      backupName: string,
      options?: ManagedInstanceLongTermRetentionBackupsRemoveLegalHoldImmutabilityOptionalParams,
    ) => {
      const poller = removeLegalHoldImmutability(
        context,
        locationName,
        managedInstanceName,
        databaseName,
        backupName,
        options,
      );
      await poller.submitted();
      return getSimplePoller(poller);
    },
    beginRemoveLegalHoldImmutabilityAndWait: async (
      locationName: string,
      managedInstanceName: string,
      databaseName: string,
      backupName: string,
      options?: ManagedInstanceLongTermRetentionBackupsRemoveLegalHoldImmutabilityOptionalParams,
    ) => {
      return await removeLegalHoldImmutability(
        context,
        locationName,
        managedInstanceName,
        databaseName,
        backupName,
        options,
      );
    },
    lockTimeBasedImmutability: (
      locationName: string,
      managedInstanceName: string,
      databaseName: string,
      backupName: string,
      options?: ManagedInstanceLongTermRetentionBackupsLockTimeBasedImmutabilityOptionalParams,
    ) =>
      lockTimeBasedImmutability(
        context,
        locationName,
        managedInstanceName,
        databaseName,
        backupName,
        options,
      ),
    beginLockTimeBasedImmutability: async (
      locationName: string,
      managedInstanceName: string,
      databaseName: string,
      backupName: string,
      options?: ManagedInstanceLongTermRetentionBackupsLockTimeBasedImmutabilityOptionalParams,
    ) => {
      const poller = lockTimeBasedImmutability(
        context,
        locationName,
        managedInstanceName,
        databaseName,
        backupName,
        options,
      );
      await poller.submitted();
      return getSimplePoller(poller);
    },
    beginLockTimeBasedImmutabilityAndWait: async (
      locationName: string,
      managedInstanceName: string,
      databaseName: string,
      backupName: string,
      options?: ManagedInstanceLongTermRetentionBackupsLockTimeBasedImmutabilityOptionalParams,
    ) => {
      return await lockTimeBasedImmutability(
        context,
        locationName,
        managedInstanceName,
        databaseName,
        backupName,
        options,
      );
    },
  };
}

export function _getManagedInstanceLongTermRetentionBackupsOperations(
  context: SqlManagementContext,
): ManagedInstanceLongTermRetentionBackupsOperations {
  return {
    ..._getManagedInstanceLongTermRetentionBackups(context),
  };
}
