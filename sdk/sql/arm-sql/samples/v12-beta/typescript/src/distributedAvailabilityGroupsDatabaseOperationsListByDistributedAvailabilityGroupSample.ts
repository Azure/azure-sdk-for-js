// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { SqlManagementClient } from "@azure/arm-sql";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to gets a list of database operations for the distributed availability group.
 *
 * @summary gets a list of database operations for the distributed availability group.
 * x-ms-original-file: 2026-11-01-preview/DistributedAvailabilityGroupsDatabaseOperationsList.json
 */
async function listsAllDatabaseOperationsForTheDistributedAvailabilityGroup(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-1111-2222-3333-444444444444";
  const client = new SqlManagementClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.distributedAvailabilityGroupsDatabaseOperations.listByDistributedAvailabilityGroup(
    "testrg",
    "testcl",
    "dag",
  )) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main(): Promise<void> {
  await listsAllDatabaseOperationsForTheDistributedAvailabilityGroup();
}

main().catch(console.error);
