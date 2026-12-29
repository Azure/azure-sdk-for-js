// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { SqlManagementClient } from "@azure/arm-sql";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to get query statistics.
 *
 * @summary get query statistics.
 * x-ms-original-file: 2026-11-01-preview/GetQueryStatistics.json
 */
async function obtainQueryExecutionStatistics(): Promise<void> {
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

async function main(): Promise<void> {
  await obtainQueryExecutionStatistics();
}

main().catch(console.error);
