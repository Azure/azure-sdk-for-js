// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { SqlManagementClient } = require("@azure/arm-sql");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to deletes a reader endpoint.
 *
 * @summary deletes a reader endpoint.
 * x-ms-original-file: 2026-11-01-preview/ReaderEndpointDelete.json
 */
async function deleteReaderEndpoint() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-1111-2222-3333-444444444444";
  const client = new SqlManagementClient(credential, subscriptionId);
  await client.readerEndpoints.delete(
    "Default",
    "reader-endpoint-server",
    "reader-endpoint-test-1",
  );
}

async function main() {
  await deleteReaderEndpoint();
}

main().catch(console.error);
