// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { SqlManagementClient } = require("@azure/arm-sql");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to updates a reader endpoint.
 *
 * @summary updates a reader endpoint.
 * x-ms-original-file: 2026-11-01-preview/ReaderEndpointUpdate.json
 */
async function updateAReaderEndpointWithAllMutableProperties() {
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
async function updateAReaderEndpointWithNoPropertyChanges() {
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
async function updateOnlyTheTagsOfAReaderEndpoint() {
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

async function main() {
  await updateAReaderEndpointWithAllMutableProperties();
  await updateAReaderEndpointWithNoPropertyChanges();
  await updateOnlyTheTagsOfAReaderEndpoint();
}

main().catch(console.error);
