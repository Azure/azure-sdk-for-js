// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { SqlManagementContext } from "../../api/sqlManagementContext.js";
import {
  listByRestorableDroppedManagedDatabase,
  get,
} from "../../api/managedDatabaseFromDroppedManagedInstanceBackupShortTermRetentionPolicies/operations.js";
import type {
  ManagedDatabaseFromDroppedManagedInstanceBackupShortTermRetentionPoliciesListByRestorableDroppedManagedDatabaseOptionalParams,
  ManagedDatabaseFromDroppedManagedInstanceBackupShortTermRetentionPoliciesGetOptionalParams,
} from "../../api/managedDatabaseFromDroppedManagedInstanceBackupShortTermRetentionPolicies/options.js";
import type {
  ManagedBackupShortTermRetentionPolicy,
  ManagedShortTermRetentionPolicyName,
} from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a ManagedDatabaseFromDroppedManagedInstanceBackupShortTermRetentionPolicies operations. */
export interface ManagedDatabaseFromDroppedManagedInstanceBackupShortTermRetentionPoliciesOperations {
  /** Lists short-term retention policies for a database under a dropped managed instance. */
  listByRestorableDroppedManagedDatabase: (
    locationName: string,
    restorableDroppedManagedInstanceId: string,
    restorableDroppedDatabaseId: string,
    options?: ManagedDatabaseFromDroppedManagedInstanceBackupShortTermRetentionPoliciesListByRestorableDroppedManagedDatabaseOptionalParams,
  ) => PagedAsyncIterableIterator<ManagedBackupShortTermRetentionPolicy>;
  /** Gets the short-term retention policy for a database under a dropped managed instance. */
  get: (
    locationName: string,
    restorableDroppedManagedInstanceId: string,
    restorableDroppedDatabaseId: string,
    policyName: ManagedShortTermRetentionPolicyName,
    options?: ManagedDatabaseFromDroppedManagedInstanceBackupShortTermRetentionPoliciesGetOptionalParams,
  ) => Promise<ManagedBackupShortTermRetentionPolicy>;
}

function _getManagedDatabaseFromDroppedManagedInstanceBackupShortTermRetentionPolicies(
  context: SqlManagementContext,
) {
  return {
    listByRestorableDroppedManagedDatabase: (
      locationName: string,
      restorableDroppedManagedInstanceId: string,
      restorableDroppedDatabaseId: string,
      options?: ManagedDatabaseFromDroppedManagedInstanceBackupShortTermRetentionPoliciesListByRestorableDroppedManagedDatabaseOptionalParams,
    ) =>
      listByRestorableDroppedManagedDatabase(
        context,
        locationName,
        restorableDroppedManagedInstanceId,
        restorableDroppedDatabaseId,
        options,
      ),
    get: (
      locationName: string,
      restorableDroppedManagedInstanceId: string,
      restorableDroppedDatabaseId: string,
      policyName: ManagedShortTermRetentionPolicyName,
      options?: ManagedDatabaseFromDroppedManagedInstanceBackupShortTermRetentionPoliciesGetOptionalParams,
    ) =>
      get(
        context,
        locationName,
        restorableDroppedManagedInstanceId,
        restorableDroppedDatabaseId,
        policyName,
        options,
      ),
  };
}

export function _getManagedDatabaseFromDroppedManagedInstanceBackupShortTermRetentionPoliciesOperations(
  context: SqlManagementContext,
): ManagedDatabaseFromDroppedManagedInstanceBackupShortTermRetentionPoliciesOperations {
  return {
    ..._getManagedDatabaseFromDroppedManagedInstanceBackupShortTermRetentionPolicies(context),
  };
}
