// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { Windows365Client } from "@azure/arm-windows365serviceconnector";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to update a service connector resource.
 *
 * @summary update a service connector resource.
 * x-ms-original-file: 2026-11-01-preview/ServiceConnectors_ClearTargetResourceIdentityMappings.json
 */
async function updateAServiceConnectorToClearAllTargetResourceIdentityMappings(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new Windows365Client(credential, subscriptionId);
  const result = await client.serviceConnector.update("rg1", "connector1", {
    properties: { targetResourceIdentityMappings: [] },
  });
  console.log(result);
}

/**
 * This sample demonstrates how to update a service connector resource.
 *
 * @summary update a service connector resource.
 * x-ms-original-file: 2026-11-01-preview/ServiceConnectors_Update.json
 */
async function updateServiceConnectorTagsWithoutChangingIdentityMappings(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new Windows365Client(credential, subscriptionId);
  const result = await client.serviceConnector.update("rg1", "connector1", {
    tags: { environment: "production" },
  });
  console.log(result);
}

/**
 * This sample demonstrates how to update a service connector resource.
 *
 * @summary update a service connector resource.
 * x-ms-original-file: 2026-11-01-preview/ServiceConnectors_UpdateTargetResourceIdentityMappings.json
 */
async function updateTargetResourceMappingsUsingExistingUserAssignedIdentities(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new Windows365Client(credential, subscriptionId);
  const result = await client.serviceConnector.update("rg1", "connector1", {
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
 * This sample demonstrates how to update a service connector resource.
 *
 * @summary update a service connector resource.
 * x-ms-original-file: 2026-11-01-preview/ServiceConnectors_UpdateWithSystemAndUserAssignedIdentityMappings.json
 */
async function updateTargetResourceMappingsUsingExistingSystemAssignedAndUserAssignedIdentities(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new Windows365Client(credential, subscriptionId);
  const result = await client.serviceConnector.update("rg1", "connector1", {
    properties: {
      targetResourceIdentityMappings: [
        {
          targetResourceId:
            "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/rg1/providers/Microsoft.KeyVault/vaults/connector-vault-1",
          principalId: "11111111-1111-4111-8111-111111111111",
        },
        {
          targetResourceId:
            "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/rg1/providers/Microsoft.KeyVault/vaults/connector-vault-2",
          principalId: "11111111-1111-4111-8111-111111111111",
        },
        {
          targetResourceId:
            "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/rg1/providers/Microsoft.KeyVault/vaults/connector-vault-3",
          principalId: "22222222-2222-4222-8222-222222222222",
        },
        {
          targetResourceId:
            "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/rg1/providers/Microsoft.KeyVault/vaults/connector-vault-4",
          principalId: "33333333-3333-4333-8333-333333333333",
        },
      ],
    },
  });
  console.log(result);
}

async function main(): Promise<void> {
  await updateAServiceConnectorToClearAllTargetResourceIdentityMappings();
  await updateServiceConnectorTagsWithoutChangingIdentityMappings();
  await updateTargetResourceMappingsUsingExistingUserAssignedIdentities();
  await updateTargetResourceMappingsUsingExistingSystemAssignedAndUserAssignedIdentities();
}

main().catch(console.error);
