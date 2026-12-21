// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { SqlManagementClient } from "@azure/arm-sql";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to lists short-term retention policies for a database under a dropped managed instance.
 *
 * @summary lists short-term retention policies for a database under a dropped managed instance.
 * x-ms-original-file: 2026-11-01-preview/GetListManagedShortTermRetentionPolicyRestorableDroppedFromDroppedManagedInstance.json
 */
async function listsShortTermRetentionPoliciesForADatabaseUnderADroppedManagedInstance(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-1111-2222-3333-444444444444";
  const client = new SqlManagementClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.managedDatabaseFromDroppedManagedInstanceBackupShortTermRetentionPolicies.listByRestorableDroppedManagedDatabase(
    "eastus",
    "dropped-mi,134300610000000000",
    "source-database,134300607000000000",
  )) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main(): Promise<void> {
  await listsShortTermRetentionPoliciesForADatabaseUnderADroppedManagedInstance();
}

main().catch(console.error);
