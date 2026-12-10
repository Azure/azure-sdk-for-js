// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { AzureMapsManagementClient } = require("@azure/arm-maps");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to regenerate either the primary or secondary key for use with the Maps APIs. The old key will stop working immediately.
 *
 * @summary regenerate either the primary or secondary key for use with the Maps APIs. The old key will stop working immediately.
 * x-ms-original-file: 2026-12-01/RegenerateKey.json
 */
async function regenerateKey() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new AzureMapsManagementClient(credential, subscriptionId);
  const result = await client.accounts.regenerateKeys("myResourceGroup", "myMapsAccount", {
    keyType: "primary",
  });
  console.log(result);
}

async function main() {
  await regenerateKey();
}

main().catch(console.error);
