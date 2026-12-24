// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { SqlManagementClient } from "@azure/arm-sql";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to gets the text of a query in a database.
 *
 * @summary gets the text of a query in a database.
 * x-ms-original-file: 2026-11-01-preview/GetQueryTextMax.json
 */
async function includeQueryText(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-1111-2222-3333-444444444444";
  const client = new SqlManagementClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.topQueriesQueryText.listByQuery(
    "Default-SQL-Group",
    "testsvr",
    "TestDB",
    "42",
    { includeQueryText: true },
  )) {
    resArray.push(item);
  }

  console.log(resArray);
}

/**
 * This sample demonstrates how to gets the text of a query in a database.
 *
 * @summary gets the text of a query in a database.
 * x-ms-original-file: 2026-11-01-preview/GetQueryTextMin.json
 */
async function doNotIncludeQueryText(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-1111-2222-3333-444444444444";
  const client = new SqlManagementClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.topQueriesQueryText.listByQuery(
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
  await includeQueryText();
  await doNotIncludeQueryText();
}

main().catch(console.error);
