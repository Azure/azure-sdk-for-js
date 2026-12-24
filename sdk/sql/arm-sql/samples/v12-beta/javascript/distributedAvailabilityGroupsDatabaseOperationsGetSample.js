// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { SqlManagementClient } = require("@azure/arm-sql");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to gets a database operation of the distributed availability group.
 *
 * @summary gets a database operation of the distributed availability group.
 * x-ms-original-file: 2026-11-01-preview/DistributedAvailabilityGroupsDatabaseOperationsGet.json
 */
async function getsTheDatabaseOperationOfTheDistributedAvailabilityGroup() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-1111-2222-3333-444444444444";
  const client = new SqlManagementClient(credential, subscriptionId);
  const result = await client.distributedAvailabilityGroupsDatabaseOperations.get(
    "testrg",
    "testcl",
    "dag",
    "7f3c2a1e-5b4d-4c8e-9a6f-0d1e2b3c4d5e",
  );
  console.log(result);
}

async function main() {
  await getsTheDatabaseOperationOfTheDistributedAvailabilityGroup();
}

main().catch(console.error);
