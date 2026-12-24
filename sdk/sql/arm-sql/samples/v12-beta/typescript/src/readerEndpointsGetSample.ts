// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { SqlManagementClient } from "@azure/arm-sql";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to gets a reader endpoint.
 *
 * @summary gets a reader endpoint.
 * x-ms-original-file: 2026-11-01-preview/ReaderEndpointGet.json
 */
async function getReaderEndpoint(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-1111-2222-3333-444444444444";
  const client = new SqlManagementClient(credential, subscriptionId);
  const result = await client.readerEndpoints.get(
    "Default",
    "reader-endpoint-server",
    "reader-endpoint-test-1",
  );
  console.log(result);
}

async function main(): Promise<void> {
  await getReaderEndpoint();
}

main().catch(console.error);
