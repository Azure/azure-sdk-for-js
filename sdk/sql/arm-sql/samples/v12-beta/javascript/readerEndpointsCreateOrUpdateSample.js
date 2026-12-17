// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { SqlManagementClient } = require("@azure/arm-sql");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to creates or updates a reader endpoint.
 *
 * @summary creates or updates a reader endpoint.
 * x-ms-original-file: 2026-11-01-preview/ReaderEndpointCreateOrUpdate.json
 */
async function createOrUpdateAReaderEndpointWithAllProperties() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-1111-2222-3333-444444444444";
  const client = new SqlManagementClient(credential, subscriptionId);
  const result = await client.readerEndpoints.createOrUpdate(
    "Default",
    "reader-endpoint-server",
    "reader-endpoint-test-1",
    {
      readerEndpointPrimaryInfo: {
        primaryDatabaseId:
          "/subscriptions/00000000-1111-2222-3333-444444444444/resourceGroups/Default/providers/Microsoft.Sql/servers/primary-server/databases/primary-database",
        primaryServerId:
          "/subscriptions/00000000-1111-2222-3333-444444444444/resourceGroups/Default/providers/Microsoft.Sql/servers/primary-server",
      },
      databases: [
        "/subscriptions/00000000-1111-2222-3333-444444444444/resourceGroups/Default/providers/Microsoft.Sql/servers/reader-endpoint-server/databases/testdb",
        "/subscriptions/00000000-1111-2222-3333-444444444444/resourceGroups/Default/providers/Microsoft.Sql/servers/reader-endpoint-server/databases/testdb2",
      ],
      tags: { tagKey1: "TagValue1" },
    },
  );
  console.log(result);
}

/**
 * This sample demonstrates how to creates or updates a reader endpoint.
 *
 * @summary creates or updates a reader endpoint.
 * x-ms-original-file: 2026-11-01-preview/ReaderEndpointCreateOrUpdateMin.json
 */
async function createOrUpdateAReaderEndpointWithRequiredProperties() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-1111-2222-3333-444444444444";
  const client = new SqlManagementClient(credential, subscriptionId);
  const result = await client.readerEndpoints.createOrUpdate(
    "Default",
    "reader-endpoint-server",
    "reader-endpoint-test-1",
    {
      readerEndpointPrimaryInfo: {
        primaryDatabaseId:
          "/subscriptions/00000000-1111-2222-3333-444444444444/resourceGroups/Default/providers/Microsoft.Sql/servers/primary-server/databases/primary-database",
        primaryServerId:
          "/subscriptions/00000000-1111-2222-3333-444444444444/resourceGroups/Default/providers/Microsoft.Sql/servers/primary-server",
      },
    },
  );
  console.log(result);
}

async function main() {
  await createOrUpdateAReaderEndpointWithAllProperties();
  await createOrUpdateAReaderEndpointWithRequiredProperties();
}

main().catch(console.error);
