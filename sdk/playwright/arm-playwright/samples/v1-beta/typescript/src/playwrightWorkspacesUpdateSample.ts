// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { PlaywrightManagementClient } from "@azure/arm-playwright";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to updates a Playwright workspace resource asynchronously.
 *
 * @summary updates a Playwright workspace resource asynchronously.
 * x-ms-original-file: 2026-12-01-preview/PlaywrightWorkspaces_Update.json
 */
async function playwrightWorkspacesUpdate(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new PlaywrightManagementClient(credential, subscriptionId);
  const result = await client.playwrightWorkspaces.update("rgplaywright", "myWorkspace", {
    tags: {},
    properties: {
      regionalAffinity: "Disabled",
      reporting: "Disabled",
      localAuth: "Enabled",
      storageUri: "https://examplestorageaccount.blob.core.windows.net",
      subnetId:
        "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/rgplaywright/providers/Microsoft.Network/virtualNetworks/myVnet/subnets/mySubnet",
      webBotAuth: { status: "Disabled", signingKey: "Workspace" },
      browserProxy: "Enabled",
      browserProfile: "Enabled",
    },
    identity: {
      type: "UserAssigned",
      userAssignedIdentities: {
        "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/rgplaywright/providers/Microsoft.ManagedIdentity/userAssignedIdentities/myIdentity":
          {},
      },
    },
  });
  console.log(result);
}

/**
 * This sample demonstrates how to updates a Playwright workspace resource asynchronously.
 *
 * @summary updates a Playwright workspace resource asynchronously.
 * x-ms-original-file: 2026-12-01-preview/PlaywrightWorkspaces_Update_ClearSubnet.json
 */
async function playwrightWorkspacesUpdateClearSubnet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new PlaywrightManagementClient(credential, subscriptionId);
  const result = await client.playwrightWorkspaces.update("rgplaywright", "myWorkspace", {
    properties: { subnetId: undefined },
  });
  console.log(result);
}

/**
 * This sample demonstrates how to updates a Playwright workspace resource asynchronously.
 *
 * @summary updates a Playwright workspace resource asynchronously.
 * x-ms-original-file: 2026-12-01-preview/PlaywrightWorkspaces_Update_MinimumSet.json
 */
async function playwrightWorkspacesUpdateMinimumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new PlaywrightManagementClient(credential, subscriptionId);
  const result = await client.playwrightWorkspaces.update("rgplaywright", "myWorkspace", {
    tags: { environment: "test" },
  });
  console.log(result);
}

async function main(): Promise<void> {
  await playwrightWorkspacesUpdate();
  await playwrightWorkspacesUpdateClearSubnet();
  await playwrightWorkspacesUpdateMinimumSet();
}

main().catch(console.error);
