// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { AzureMapsManagementClient } from "@azure/arm-maps";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to delete a Maps Account.
 *
 * @summary delete a Maps Account.
 * x-ms-original-file: 2026-12-01/DeleteAccount.json
 */
async function deleteAccount(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new AzureMapsManagementClient(credential, subscriptionId);
  await client.accounts.delete("myResourceGroup", "myMapsAccount");
}

async function main(): Promise<void> {
  await deleteAccount();
}

main().catch(console.error);
