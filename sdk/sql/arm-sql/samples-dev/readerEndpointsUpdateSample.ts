// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { SqlManagementClient } from "@azure/arm-sql";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to updates a reader endpoint.
 *
 * @summary updates a reader endpoint.
 * x-ms-original-file: 2026-11-01-preview/ReaderEndpointUpdate.json
 */
async function updateAReaderEndpointWithAllMutableProperties(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-1111-2222-3333-444444444444";
  const client = new SqlManagementClient(credential, subscriptionId);
  const result = await client.readerEndpoints.update(
    "Default",
    "reader-endpoint-server",
    "reader-endpoint-test-1",
    {
      databases: [
        "/subscriptions/00000000-1111-2222-3333-444444444444/resourceGroups/Default/providers/Microsoft.Sql/servers/reader-endpoint-server/databases/testdb",
        "/subscriptions/00000000-1111-2222-3333-444444444444/resourceGroups/Default/providers/Microsoft.Sql/servers/reader-endpoint-server/databases/testdb2",
        "/subscriptions/00000000-1111-2222-3333-444444444444/resourceGroups/Default/providers/Microsoft.Sql/servers/reader-endpoint-server/databases/testdb3",
      ],
      tags: { tagKey1: "TagValue1Updated", tagKey2: "TagValue2" },
    },
  );
  console.log(result);
}

/**
 * This sample demonstrates how to updates a reader endpoint.
 *
 * @summary updates a reader endpoint.
 * x-ms-original-file: 2026-11-01-preview/ReaderEndpointUpdateMin.json
 */
async function updateAReaderEndpointWithNoPropertyChanges(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-1111-2222-3333-444444444444";
  const client = new SqlManagementClient(credential, subscriptionId);
  const result = await client.readerEndpoints.update(
    "Default",
    "reader-endpoint-server",
    "reader-endpoint-test-1",
    {},
  );
  console.log(result);
}

/**
 * This sample demonstrates how to updates a reader endpoint.
 *
 * @summary updates a reader endpoint.
 * x-ms-original-file: 2026-11-01-preview/ReaderEndpointUpdateTags.json
 */
async function updateOnlyTheTagsOfAReaderEndpoint(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-1111-2222-3333-444444444444";
  const client = new SqlManagementClient(credential, subscriptionId);
  const result = await client.readerEndpoints.update(
    "Default",
    "reader-endpoint-server",
    "reader-endpoint-test-1",
    { tags: { tagKey1: "TagValue1Updated", tagKey2: "TagValue2" } },
  );
  console.log(result);
}

async function main(): Promise<void> {
  await updateAReaderEndpointWithAllMutableProperties();
  await updateAReaderEndpointWithNoPropertyChanges();
  await updateOnlyTheTagsOfAReaderEndpoint();
}

main().catch(console.error);
