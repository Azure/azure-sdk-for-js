// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { SqlManagementClient } from "@azure/arm-sql";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to remove time based immutability of an existing managed instance long term retention backup.
 *
 * @summary remove time based immutability of an existing managed instance long term retention backup.
 * x-ms-original-file: 2026-11-01-preview/ResourceGroupBasedRemoveTimeBasedImmutabilityManagedInstanceLongTermRetentionBackup.json
 */
async function removeTimeBasedImmutabilityOfTheManagedInstanceLongTermRetentionBackup(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-1111-2222-3333-444444444444";
  const client = new SqlManagementClient(credential, subscriptionId);
  const result =
    await client.longTermRetentionManagedInstanceBackups.removeTimeBasedImmutabilityByResourceGroup(
      "testResourceGroup",
      "japaneast",
      "testInstance",
      "testDatabase",
      "55555555-6666-7777-8888-999999999999;131637960820000000;Archive",
    );
  console.log(result);
}

async function main(): Promise<void> {
  await removeTimeBasedImmutabilityOfTheManagedInstanceLongTermRetentionBackup();
}

main().catch(console.error);
