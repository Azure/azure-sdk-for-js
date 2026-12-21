// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { SqlManagementClient } from "@azure/arm-sql";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to gets the logical server's persisted protection settings, independently of pending updates.
 *
 * @summary gets the logical server's persisted protection settings, independently of pending updates.
 * x-ms-original-file: 2026-11-01-preview/GetServerProtectionSettings.json
 */
async function getLogicalServerProtectionSettingsAfterOptInHasCompleted(): Promise<void> {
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

async function main(): Promise<void> {
  await getLogicalServerProtectionSettingsAfterOptInHasCompleted();
}

main().catch(console.error);
