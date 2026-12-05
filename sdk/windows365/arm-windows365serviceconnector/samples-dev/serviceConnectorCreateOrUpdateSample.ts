// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { Windows365Client } from "@azure/arm-windows365serviceconnector";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to create or replace a service connector resource.
 *
 * @summary create or replace a service connector resource.
 * x-ms-original-file: 2026-11-01-preview/ServiceConnectors_CreateOrUpdateWithTargetResourceIdentityMappings.json
 */
async function createOrUpdateAServiceConnectorWithExistingUserAssignedIdentitiesAndTargetResourceMappings(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new Windows365Client(credential, subscriptionId);
  const result = await client.serviceConnector.createOrUpdate("rg1", "connector1", {
    location: "eastus2",
    identity: {
      type: "UserAssigned",
      userAssignedIdentities: {
        "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/rg1/providers/Microsoft.ManagedIdentity/userAssignedIdentities/connector-identity-1":
          {},
        "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/rg1/providers/Microsoft.ManagedIdentity/userAssignedIdentities/connector-identity-2":
          {},
      },
    },
    properties: {
      targetResourceIdentityMappings: [
        {
          targetResourceId:
            "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/rg1/providers/Microsoft.KeyVault/vaults/connector-vault-1",
          principalId: "22222222-2222-4222-8222-222222222222",
        },
        {
          targetResourceId:
            "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/rg1/providers/Microsoft.KeyVault/vaults/connector-vault-2",
          principalId: "22222222-2222-4222-8222-222222222222",
        },
        {
          targetResourceId:
            "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/rg1/providers/Microsoft.KeyVault/vaults/connector-vault-3",
          principalId: "33333333-3333-4333-8333-333333333333",
        },
      ],
    },
  });
  console.log(result);
}

/**
 * This sample demonstrates how to create or replace a service connector resource.
 *
 * @summary create or replace a service connector resource.
 * x-ms-original-file: 2026-11-01-preview/ServiceConnectors_CreateWithMultipleUserAssignedIdentities.json
 */
async function createAServiceConnectorWithMultipleUserAssignedIdentities(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new Windows365Client(credential, subscriptionId);
  const result = await client.serviceConnector.createOrUpdate("rg1", "connector1", {
    location: "eastus2",
    identity: {
      type: "UserAssigned",
      userAssignedIdentities: {
        "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/rg1/providers/Microsoft.ManagedIdentity/userAssignedIdentities/connector-identity-1":
          {},
        "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/rg1/providers/Microsoft.ManagedIdentity/userAssignedIdentities/connector-identity-2":
          {},
      },
    },
    properties: {},
  });
  console.log(result);
}

/**
 * This sample demonstrates how to create or replace a service connector resource.
 *
 * @summary create or replace a service connector resource.
 * x-ms-original-file: 2026-11-01-preview/ServiceConnectors_CreateWithSystemAndUserAssignedIdentities.json
 */
async function createAServiceConnectorWithSystemAssignedAndMultipleUserAssignedIdentities(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new Windows365Client(credential, subscriptionId);
  const result = await client.serviceConnector.createOrUpdate("rg1", "connector1", {
    location: "eastus2",
    identity: {
      type: "SystemAssigned, UserAssigned",
      userAssignedIdentities: {
        "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/rg1/providers/Microsoft.ManagedIdentity/userAssignedIdentities/connector-identity-1":
          {},
        "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/rg1/providers/Microsoft.ManagedIdentity/userAssignedIdentities/connector-identity-2":
          {},
      },
    },
    properties: {},
  });
  console.log(result);
}

/**
 * This sample demonstrates how to create or replace a service connector resource.
 *
 * @summary create or replace a service connector resource.
 * x-ms-original-file: 2026-11-01-preview/ServiceConnectors_CreateWithSystemAssignedIdentity.json
 */
async function createAServiceConnectorWithASystemAssignedIdentity(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new Windows365Client(credential, subscriptionId);
  const result = await client.serviceConnector.createOrUpdate("rg1", "connector1", {
    location: "eastus2",
    identity: { type: "SystemAssigned" },
    properties: {},
  });
  console.log(result);
}

/**
 * This sample demonstrates how to create or replace a service connector resource.
 *
 * @summary create or replace a service connector resource.
 * x-ms-original-file: 2026-11-01-preview/ServiceConnectors_CreateWithUserAssignedIdentity.json
 */
async function createAServiceConnectorWithAUserAssignedIdentity(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new Windows365Client(credential, subscriptionId);
  const result = await client.serviceConnector.createOrUpdate("rg1", "connector1", {
    location: "eastus2",
    identity: {
      type: "UserAssigned",
      userAssignedIdentities: {
        "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/rg1/providers/Microsoft.ManagedIdentity/userAssignedIdentities/identity1":
          {},
      },
    },
    properties: {},
  });
  console.log(result);
}

async function main(): Promise<void> {
  await createOrUpdateAServiceConnectorWithExistingUserAssignedIdentitiesAndTargetResourceMappings();
  await createAServiceConnectorWithMultipleUserAssignedIdentities();
  await createAServiceConnectorWithSystemAssignedAndMultipleUserAssignedIdentities();
  await createAServiceConnectorWithASystemAssignedIdentity();
  await createAServiceConnectorWithAUserAssignedIdentity();
}

main().catch(console.error);
