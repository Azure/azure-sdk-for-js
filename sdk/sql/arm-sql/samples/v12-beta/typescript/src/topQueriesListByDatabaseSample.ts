// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { SqlManagementClient } from "@azure/arm-sql";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to get top resource consuming queries of a database
 *
 * @summary get top resource consuming queries of a database
 * x-ms-original-file: 2026-11-01-preview/GetTopQueries.json
 */
async function obtainListOfDatabaseTopResourceConsumingQueriesExampleWithOnlyMandatoryRequestParameters(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-1111-2222-3333-444444444444";
  const client = new SqlManagementClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.topQueries.listByDatabase(
    "Default-SQL-Group",
    "testsvr",
    "TestDB",
  )) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main(): Promise<void> {
  await obtainListOfDatabaseTopResourceConsumingQueriesExampleWithOnlyMandatoryRequestParameters();
}

main().catch(console.error);
