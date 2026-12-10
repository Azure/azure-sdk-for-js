// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { AzureMapsManagementClient } = require("@azure/arm-maps");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to get a Maps Account.
 *
 * @summary get a Maps Account.
 * x-ms-original-file: 2026-12-01/GetAccount.json
 */
async function getAccount() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new AzureMapsManagementClient(credential, subscriptionId);
  const result = await client.accounts.get("myResourceGroup", "myMapsAccount");
  console.log(result);
}

async function main() {
  await getAccount();
}

main().catch(console.error);
