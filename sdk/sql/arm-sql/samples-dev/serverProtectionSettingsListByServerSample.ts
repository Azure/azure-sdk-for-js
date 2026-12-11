// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { SqlManagementClient } from "@azure/arm-sql";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to lists the logical server's persisted protection settings. The collection contains the default resource.
 *
 * @summary lists the logical server's persisted protection settings. The collection contains the default resource.
 * x-ms-original-file: 2026-11-01-preview/ListServerProtectionSettings.json
 */
async function listTheLogicalServerSingletonProtectionSettingsAfterOptIn(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-1111-2222-3333-444444444444";
  const client = new SqlManagementClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.serverProtectionSettings.listByServer(
    "protection-rg",
    "protection-server",
  )) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main(): Promise<void> {
  await listTheLogicalServerSingletonProtectionSettingsAfterOptIn();
}

main().catch(console.error);
