// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { SqlManagementClient } from "@azure/arm-sql";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to set legal hold immutability of an existing managed instance long term retention backup.
 *
 * @summary set legal hold immutability of an existing managed instance long term retention backup.
 * x-ms-original-file: 2026-11-01-preview/ResourceGroupBasedSetLegalHoldImmutabilityManagedInstanceLongTermRetentionBackup.json
 */
async function setLegalHoldImmutabilityOfTheManagedInstanceLongTermRetentionBackup(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-1111-2222-3333-444444444444";
  const client = new SqlManagementClient(credential, subscriptionId);
  const result =
    await client.longTermRetentionManagedInstanceBackups.setLegalHoldImmutabilityByResourceGroup(
      "testResourceGroup",
      "japaneast",
      "testInstance",
      "testDatabase",
      "55555555-6666-7777-8888-999999999999;131637960820000000;Archive",
    );
  console.log(result);
}

async function main(): Promise<void> {
  await setLegalHoldImmutabilityOfTheManagedInstanceLongTermRetentionBackup();
}

main().catch(console.error);
