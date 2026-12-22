// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { SqlManagementClient } from "@azure/arm-sql";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to gets a managed instance's server protection settings.
 *
 * @summary gets a managed instance's server protection settings.
 * x-ms-original-file: 2026-11-01-preview/ManagedServerProtectionSettingsGet.json
 */
async function getManagedInstanceServerProtectionSettings(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-1111-2222-3333-444444444444";
  const client = new SqlManagementClient(credential, subscriptionId);
  const result = await client.managedInstanceServerProtectionSettings.get(
    "rg",
    "testsvr",
    "default",
  );
  console.log(result);
}

async function main(): Promise<void> {
  await getManagedInstanceServerProtectionSettings();
}

main().catch(console.error);
