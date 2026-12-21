// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { SqlManagementClient } from "@azure/arm-sql";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to lists the reader endpoints for a primary server and database.
 *
 * @summary lists the reader endpoints for a primary server and database.
 * x-ms-original-file: 2026-11-01-preview/ReaderEndpointListByDatabase.json
 */
async function listReaderEndpoints(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-1111-2222-3333-444444444444";
  const client = new SqlManagementClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.readerEndpointsList.listByDatabase(
    "Default",
    "primary-server",
    "primary-database",
  )) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main(): Promise<void> {
  await listReaderEndpoints();
}

main().catch(console.error);
