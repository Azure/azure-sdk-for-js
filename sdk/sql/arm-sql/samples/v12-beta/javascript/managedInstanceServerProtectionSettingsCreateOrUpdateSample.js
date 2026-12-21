// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { SqlManagementClient } = require("@azure/arm-sql");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to updates managed instance server protection setting. Returns HTTP 202 with
 * operation metadata and polling headers while the update is in progress,
 * or HTTP 200 with the resource when the update has completed.
 *
 * @summary updates managed instance server protection setting. Returns HTTP 202 with
 * operation metadata and polling headers while the update is in progress,
 * or HTTP 200 with the resource when the update has completed.
 * x-ms-original-file: 2026-11-01-preview/ManagedServerProtectionSettingsCreateOrUpdateOptInBlockServerDrop.json
 */
async function optInBlockServerDrop() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-1111-2222-3333-444444444444";
  const client = new SqlManagementClient(credential, subscriptionId);
  const result = await client.managedInstanceServerProtectionSettings.createOrUpdate(
    "rg",
    "testsvr",
    "default",
    { properties: { blockDropWhenImmutablePitrBackupInRetention: "enabled" } },
  );
  console.log(result);
}

async function main() {
  await optInBlockServerDrop();
}

main().catch(console.error);
