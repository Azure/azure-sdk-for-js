// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { SqlManagementClient } from "@azure/arm-sql";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to gets a restorable database under a dropped managed instance.
 *
 * @summary gets a restorable database under a dropped managed instance.
 * x-ms-original-file: 2026-11-01-preview/RestorableDroppedManagedDatabaseGetFromDroppedManagedInstance.json
 */
async function getsARestorableDatabaseUnderADroppedManagedInstance(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-1111-2222-3333-444444444444";
  const client = new SqlManagementClient(credential, subscriptionId);
  const result = await client.restorableDroppedManagedDatabasesFromDroppedManagedInstance.get(
    "eastus",
    "dropped-mi,134300610000000000",
    "source-database,134300607000000000",
  );
  console.log(result);
}

async function main(): Promise<void> {
  await getsARestorableDatabaseUnderADroppedManagedInstance();
}

main().catch(console.error);
