// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { CognitiveServicesManagementClient } from "@azure/arm-cognitiveservices";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to updates a Foundry project cost control. Omitting properties returns HTTP 400; setting properties to null or an empty object ({}) resets optional settings while preserving required budget properties.
 * A non-empty properties object updates selected fields, preserving omitted fields; a successful update that leaves the cost control unchanged retains its entity tag.
 * The complete merged result may contain at most one notification, including disabled notifications, and one Block action.
 * Exceeding either limit returns HTTP 400 without changing the stored definition.
 *
 * @summary updates a Foundry project cost control. Omitting properties returns HTTP 400; setting properties to null or an empty object ({}) resets optional settings while preserving required budget properties.
 * A non-empty properties object updates selected fields, preserving omitted fields; a successful update that leaves the cost control unchanged retains its entity tag.
 * The complete merged result may contain at most one notification, including disabled notifications, and one Block action.
 * Exceeding either limit returns HTTP 400 without changing the stored definition.
 * x-ms-original-file: 2026-11-15-preview/ProjectCostControl/clearOptionalSettings.json
 */
async function clearFiltersAndRemoveNamedNotificationsAndBlockingActions(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-1111-2222-3333-444444444444";
  const client = new CognitiveServicesManagementClient(credential, subscriptionId);
  const result = await client.projectCostControls.update(
    "foundry-resource-group",
    "foundry-account",
    "production",
    "project-token-budget",
    {
      properties: {
        filter: {},
        notifications: { usageAlert: {} },
        providerProperties: { actions: { stopRequests: {} } },
      },
    },
    { ifMatch: '"00000000-0000-0000-0000-000000000001"' },
  );
  console.log(result);
}

/**
 * This sample demonstrates how to updates a Foundry project cost control. Omitting properties returns HTTP 400; setting properties to null or an empty object ({}) resets optional settings while preserving required budget properties.
 * A non-empty properties object updates selected fields, preserving omitted fields; a successful update that leaves the cost control unchanged retains its entity tag.
 * The complete merged result may contain at most one notification, including disabled notifications, and one Block action.
 * Exceeding either limit returns HTTP 400 without changing the stored definition.
 *
 * @summary updates a Foundry project cost control. Omitting properties returns HTTP 400; setting properties to null or an empty object ({}) resets optional settings while preserving required budget properties.
 * A non-empty properties object updates selected fields, preserving omitted fields; a successful update that leaves the cost control unchanged retains its entity tag.
 * The complete merged result may contain at most one notification, including disabled notifications, and one Block action.
 * Exceeding either limit returns HTTP 400 without changing the stored definition.
 * x-ms-original-file: 2026-11-15-preview/ProjectCostControl/update.json
 */
async function mergeNamedBudgetSettingsAndRestoreOwnerDefaultGrouping(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-1111-2222-3333-444444444444";
  const client = new CognitiveServicesManagementClient(credential, subscriptionId);
  const result = await client.projectCostControls.update(
    "foundry-resource-group",
    "foundry-account",
    "production",
    "project-token-budget",
    {
      properties: {
        grouping: [],
        amount: 2000000,
        timePeriod: { endDate: new Date("2028-11-15T00:00:00Z") },
        notifications: { usageAlert: { enabled: false } },
        providerProperties: { actions: { stopRequests: { threshold: 90 } } },
      },
    },
    { ifMatch: '"00000000-0000-0000-0000-000000000001"' },
  );
  console.log(result);
}

async function main(): Promise<void> {
  await clearFiltersAndRemoveNamedNotificationsAndBlockingActions();
  await mergeNamedBudgetSettingsAndRestoreOwnerDefaultGrouping();
}

main().catch(console.error);
