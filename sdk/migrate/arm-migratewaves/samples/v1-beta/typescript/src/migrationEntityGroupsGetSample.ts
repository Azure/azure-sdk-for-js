// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateWavesManagementClient } from "@azure/arm-migratewaves";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to get a MigrationEntityGroup
 *
 * @summary get a MigrationEntityGroup
 * x-ms-original-file: 2026-08-01-preview/MigrationEntityGroups_Get_MaximumSet_Gen.json
 */
async function migrationEntityGroupsGetMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F628DFC8-CF82-400F-A6A9-ED3CEC3ECEAD";
  const client = new MigrateWavesManagementClient(credential, subscriptionId);
  const result = await client.migrationEntityGroups.get("rgwaves", "project1", "group1");
  console.log(result);
}

async function main(): Promise<void> {
  await migrationEntityGroupsGetMaximumSet();
}

main().catch(console.error);
