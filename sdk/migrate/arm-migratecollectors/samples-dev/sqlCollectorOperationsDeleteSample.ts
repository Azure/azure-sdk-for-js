// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migratecollectors";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to delete a SqlCollector
 *
 * @summary delete a SqlCollector
 * x-ms-original-file: 2024-03-03-preview/SqlCollectorOperations_Delete_MaximumSet_Gen.json
 */
async function sqlCollectorOperationsDelete(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "4bd2aa0f-2bd2-4d67-91a8-5a4533d58600";
  const client = new MigrateClient(credential, subscriptionId);
  await client.sqlCollectorOperations.delete(
    "rgmigrate",
    "fci-test6904project",
    "fci-test0c1esqlsitecollector",
  );
}

async function main(): Promise<void> {
  await sqlCollectorOperationsDelete();
}

main().catch(console.error);
