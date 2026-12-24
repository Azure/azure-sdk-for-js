// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { SqlManagementClient } from "@azure/arm-sql";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to deletes a reader endpoint.
 *
 * @summary deletes a reader endpoint.
 * x-ms-original-file: 2026-11-01-preview/ReaderEndpointDelete.json
 */
async function deleteReaderEndpoint(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-1111-2222-3333-444444444444";
  const client = new SqlManagementClient(credential, subscriptionId);
  await client.readerEndpoints.delete(
    "Default",
    "reader-endpoint-server",
    "reader-endpoint-test-1",
  );
}

async function main(): Promise<void> {
  await deleteReaderEndpoint();
}

main().catch(console.error);
