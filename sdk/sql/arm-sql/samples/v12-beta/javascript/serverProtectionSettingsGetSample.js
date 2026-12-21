// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { SqlManagementClient } = require("@azure/arm-sql");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to gets the logical server's persisted protection settings, independently of pending updates.
 *
 * @summary gets the logical server's persisted protection settings, independently of pending updates.
 * x-ms-original-file: 2026-11-01-preview/GetServerProtectionSettings.json
 */
async function getLogicalServerProtectionSettingsAfterOptInHasCompleted() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-1111-2222-3333-444444444444";
  const client = new SqlManagementClient(credential, subscriptionId);
  const result = await client.serverProtectionSettings.get(
    "protection-rg",
    "protection-server",
    "default",
  );
  console.log(result);
}

async function main() {
  await getLogicalServerProtectionSettingsAfterOptInHasCompleted();
}

main().catch(console.error);
