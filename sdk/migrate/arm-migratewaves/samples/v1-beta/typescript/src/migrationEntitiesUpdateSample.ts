// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateWavesManagementClient } from "@azure/arm-migratewaves";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to updates a migration entity.
 *
 * @summary updates a migration entity.
 * x-ms-original-file: 2026-08-01-preview/MigrationEntities_Update_MaximumSet_Gen.json
 */
async function migrationEntitiesUpdateMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F628DFC8-CF82-400F-A6A9-ED3CEC3ECEAD";
  const client = new MigrateWavesManagementClient(credential, subscriptionId);
  const result = await client.migrationEntities.update("rgwaves", "project1", "entity1", {
    properties: {
      executionStage: "Migration",
      executionStatus: "InProgress",
      toolReportedMigrationStatus: "ReplicationCompleted",
    },
  });
  console.log(result);
}

async function main(): Promise<void> {
  await migrationEntitiesUpdateMaximumSet();
}

main().catch(console.error);
