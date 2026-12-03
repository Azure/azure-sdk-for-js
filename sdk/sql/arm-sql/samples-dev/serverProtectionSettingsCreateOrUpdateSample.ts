// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { SqlManagementClient } from "@azure/arm-sql";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to updates a server's protection settings. Returns HTTP 200 with the resource
 * if the update has completed, or HTTP 202 with operation metadata and polling
 * headers while it is pending. The same response contract applies to repeated
 * values. Follow
 * Azure-AsyncOperation for operation status: HTTP 200 with status InProgress,
 * Succeeded, Failed, or Canceled and error details on failure. The Location
 * endpoint returns HTTP 202 while pending, HTTP 200 with the complete settings
 * resource on success, or an appropriate HTTP error with the standard error
 * body on failure. Resource GET and LIST return HTTP 200 with the persisted
 * flag while the operation is pending. Requests to disable protection after opt-in are
 * rejected. This proxy resource does not expose provisioningState; update status
 * is available only through the operation polling endpoints.
 *
 * @summary updates a server's protection settings. Returns HTTP 200 with the resource
 * if the update has completed, or HTTP 202 with operation metadata and polling
 * headers while it is pending. The same response contract applies to repeated
 * values. Follow
 * Azure-AsyncOperation for operation status: HTTP 200 with status InProgress,
 * Succeeded, Failed, or Canceled and error details on failure. The Location
 * endpoint returns HTTP 202 while pending, HTTP 200 with the complete settings
 * resource on success, or an appropriate HTTP error with the standard error
 * body on failure. Resource GET and LIST return HTTP 200 with the persisted
 * flag while the operation is pending. Requests to disable protection after opt-in are
 * rejected. This proxy resource does not expose provisioningState; update status
 * is available only through the operation polling endpoints.
 * x-ms-original-file: 2026-11-01-preview/UpdateServerProtectionSettingsOptInBlockServerDrop.json
 */
async function optInBlockServerDrop(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-1111-2222-3333-444444444444";
  const client = new SqlManagementClient(credential, subscriptionId);
  const result = await client.serverProtectionSettings.createOrUpdate(
    "protection-rg",
    "protection-server",
    "default",
    { properties: { blockDropWhenImmutablePitrBackupInRetention: "enabled" } },
  );
  console.log(result);
}

async function main(): Promise<void> {
  await optInBlockServerDrop();
}

main().catch(console.error);
