// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { SqlManagementClient } = require("@azure/arm-sql");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to get query statistics.
 *
 * @summary get query statistics.
 * x-ms-original-file: 2026-11-01-preview/GetQueryStatistics.json
 */
async function obtainQueryExecutionStatistics() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-1111-2222-3333-444444444444";
  const client = new SqlManagementClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.topQueryStatistics.listByQuery(
    "Default-SQL-Group",
    "testsvr",
    "TestDB",
    "42",
  )) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main() {
  await obtainQueryExecutionStatistics();
}

main().catch(console.error);
