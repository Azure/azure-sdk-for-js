// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migrate";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to partially update a migration entity.
 *
 * @summary partially update a migration entity.
 * x-ms-original-file: 2026-08-01-preview/MigrationEntities_Update_MaximumSet_Gen.json
 */
async function migrationEntitiesUpdateMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "11111111-2222-3333-4444-555555555555";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.migrationEntities.update("rgwaves", "myProject", "entity1", {
    properties: {
      executionStage: "executionStage-value",
      executionStatus: "executionStatus-value",
      toolReportedMigrationStatus: "toolReportedMigrationStatus-value",
    },
  });
  console.log(result);
}

async function main(): Promise<void> {
  await migrationEntitiesUpdateMaximumSet();
}

main().catch(console.error);
