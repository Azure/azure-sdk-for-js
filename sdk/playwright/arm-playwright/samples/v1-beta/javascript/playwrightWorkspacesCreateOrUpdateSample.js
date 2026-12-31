// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { PlaywrightManagementClient } = require("@azure/arm-playwright");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to create a PlaywrightWorkspace
 *
 * @summary create a PlaywrightWorkspace
 * x-ms-original-file: 2026-12-01-preview/PlaywrightWorkspaces_CreateOrUpdate.json
 */
async function playwrightWorkspacesCreateOrUpdate() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new PlaywrightManagementClient(credential, subscriptionId);
  const result = await client.playwrightWorkspaces.createOrUpdate("rgplaywright", "myWorkspace", {
    location: "westus3",
    tags: {},
    properties: {
      regionalAffinity: "Disabled",
      localAuth: "Enabled",
      reporting: "Enabled",
      storageUri: "https://examplestorageaccount.blob.core.windows.net",
      subnetId:
        "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/rgplaywright/providers/Microsoft.Network/virtualNetworks/myVnet/subnets/mySubnet",
      webBotAuth: { status: "Enabled" },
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
 * This sample demonstrates how to create a PlaywrightWorkspace
 *
 * @summary create a PlaywrightWorkspace
 * x-ms-original-file: 2026-12-01-preview/PlaywrightWorkspaces_CreateOrUpdate_MinimumSet.json
 */
async function playwrightWorkspacesCreateOrUpdateMinimumSet() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new PlaywrightManagementClient(credential, subscriptionId);
  const result = await client.playwrightWorkspaces.createOrUpdate("rgplaywright", "myWorkspace", {
    location: "westus3",
  });
  console.log(result);
}

async function main() {
  await playwrightWorkspacesCreateOrUpdate();
  await playwrightWorkspacesCreateOrUpdateMinimumSet();
}

main().catch(console.error);
