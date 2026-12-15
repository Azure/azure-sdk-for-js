// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { PaloAltoNetworksCloudngfw } from "@azure/arm-paloaltonetworksngfw";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to create or update the AI Gateway log settings for a firewall. SYNC — waits for the partner to apply the settings, then returns 201 on create or 200 on update. Failures are returned as an error response.
 *
 * @summary create or update the AI Gateway log settings for a firewall. SYNC — waits for the partner to apply the settings, then returns 201 on create or 200 on update. Failures are returned as an error response.
 * x-ms-original-file: 2026-11-27-preview/AiGatewayLogSettingsResources_CreateOrUpdate_Create.json
 */
async function aiGatewayLogSettingsResourcesCreateOrUpdateCreate(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000001";
  const client = new PaloAltoNetworksCloudngfw(credential, subscriptionId);
  const result = await client.aiGatewayLogSettingsResources.createOrUpdate(
    "example-rg",
    "firewall1",
    {
      properties: {
        targetType: "STORAGE_ACCOUNT",
        storageAccount: {
          armId:
            "/subscriptions/00000000-0000-0000-0000-000000000001/resourceGroups/example-rg/providers/Microsoft.Storage/storageAccounts/aigwlogs",
          containerName: "gateway-logs",
        },
      },
    },
  );
  console.log(result);
}

/**
 * This sample demonstrates how to create or update the AI Gateway log settings for a firewall. SYNC — waits for the partner to apply the settings, then returns 201 on create or 200 on update. Failures are returned as an error response.
 *
 * @summary create or update the AI Gateway log settings for a firewall. SYNC — waits for the partner to apply the settings, then returns 201 on create or 200 on update. Failures are returned as an error response.
 * x-ms-original-file: 2026-11-27-preview/AiGatewayLogSettingsResources_CreateOrUpdate_Failed.json
 */
async function aiGatewayLogSettingsResourcesCreateOrUpdateFailed(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000001";
  const client = new PaloAltoNetworksCloudngfw(credential, subscriptionId);
  const result = await client.aiGatewayLogSettingsResources.createOrUpdate(
    "example-rg",
    "firewall1",
    {
      properties: {
        targetType: "STORAGE_ACCOUNT",
        storageAccount: {
          armId:
            "/subscriptions/00000000-0000-0000-0000-000000000001/resourceGroups/example-rg/providers/Microsoft.Storage/storageAccounts/aigwlogs",
          containerName: "gateway-logs",
        },
      },
    },
  );
  console.log(result);
}

/**
 * This sample demonstrates how to create or update the AI Gateway log settings for a firewall. SYNC — waits for the partner to apply the settings, then returns 201 on create or 200 on update. Failures are returned as an error response.
 *
 * @summary create or update the AI Gateway log settings for a firewall. SYNC — waits for the partner to apply the settings, then returns 201 on create or 200 on update. Failures are returned as an error response.
 * x-ms-original-file: 2026-11-27-preview/AiGatewayLogSettingsResources_CreateOrUpdate_Update.json
 */
async function aiGatewayLogSettingsResourcesCreateOrUpdateUpdate(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000001";
  const client = new PaloAltoNetworksCloudngfw(credential, subscriptionId);
  const result = await client.aiGatewayLogSettingsResources.createOrUpdate(
    "example-rg",
    "firewall1",
    {
      properties: {
        targetType: "STORAGE_ACCOUNT",
        storageAccount: {
          armId:
            "/subscriptions/00000000-0000-0000-0000-000000000001/resourceGroups/example-rg/providers/Microsoft.Storage/storageAccounts/aigwlogs",
          containerName: "updated-logs",
        },
      },
    },
  );
  console.log(result);
}

async function main(): Promise<void> {
  await aiGatewayLogSettingsResourcesCreateOrUpdateCreate();
  await aiGatewayLogSettingsResourcesCreateOrUpdateFailed();
  await aiGatewayLogSettingsResourcesCreateOrUpdateUpdate();
}

main().catch(console.error);
