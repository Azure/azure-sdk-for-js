// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { SqlManagementClient } from "@azure/arm-sql";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to lists the reader endpoints for a server.
 *
 * @summary lists the reader endpoints for a server.
 * x-ms-original-file: 2026-11-01-preview/ReaderEndpointListByServer.json
 */
async function listReaderEndpointsByServer(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-1111-2222-3333-444444444444";
  const client = new SqlManagementClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.readerEndpoints.listByServer(
    "Default",
    "reader-endpoint-server",
  )) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main(): Promise<void> {
  await listReaderEndpointsByServer();
}

main().catch(console.error);
