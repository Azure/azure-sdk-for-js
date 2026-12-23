// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migratecollectors";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to get a SqlCollector
 *
 * @summary get a SqlCollector
 * x-ms-original-file: 2024-03-03-preview/SqlCollectorOperations_Get_MaximumSet_Gen.json
 */
async function sqlCollectorOperationsGet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "4bd2aa0f-2bd2-4d67-91a8-5a4533d58600";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.sqlCollectorOperations.get(
    "rgmigrate",
    "fci-test6904project",
    "fci-test0c1esqlsitecollector",
  );
  console.log(result);
}

async function main(): Promise<void> {
  await sqlCollectorOperationsGet();
}

main().catch(console.error);
