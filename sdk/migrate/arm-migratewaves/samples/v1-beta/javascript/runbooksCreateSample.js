// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { MigrateWavesManagementClient } = require("@azure/arm-migratewaves");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to creates or updates a runbook.
 *
 * @summary creates or updates a runbook.
 * x-ms-original-file: 2026-08-01-preview/Runbooks_Create_MaximumSet_Gen.json
 */
async function runbooksCreateMaximumSet() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F628DFC8-CF82-400F-A6A9-ED3CEC3ECEAD";
  const client = new MigrateWavesManagementClient(credential, subscriptionId);
  const result = await client.runbooks.create("rgwaves", "project1", "runbook1", {
    properties: {
      scope: {
        scopeType: "Wave",
        waveId:
          "/subscriptions/F628DFC8-CF82-400F-A6A9-ED3CEC3ECEAD/resourceGroups/rgwaves/providers/Microsoft.Migrate/migrateProjects/project1/waves/wave1",
      },
      description: "Runbook for migrating the production wave.",
    },
  });
  console.log(result);
}

async function main() {
  await runbooksCreateMaximumSet();
}

main().catch(console.error);
