// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { AzureMapsManagementClient } = require("@azure/arm-maps");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to gets a private link resource by name which can be used for the Maps Account.
 *
 * @summary gets a private link resource by name which can be used for the Maps Account.
 * x-ms-original-file: 2026-12-01/PrivateLinkResources_Get.json
 */
async function getAPrivateLinkResource() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new AzureMapsManagementClient(credential, subscriptionId);
  const result = await client.privateLinkResources.get(
    "myResourceGroup",
    "myMapsAccount",
    "mapsAccount",
  );
  console.log(result);
}

async function main() {
  await getAPrivateLinkResource();
}

main().catch(console.error);
