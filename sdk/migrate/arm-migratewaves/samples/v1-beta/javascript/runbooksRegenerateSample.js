// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { MigrateWavesManagementClient } = require("@azure/arm-migratewaves");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to regenerates the runbook from its current scope and configuration.
 *
 * @summary regenerates the runbook from its current scope and configuration.
 * x-ms-original-file: 2026-08-01-preview/Runbooks_Regenerate_MaximumSet_Gen.json
 */
async function runbooksRegenerateMaximumSet() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F628DFC8-CF82-400F-A6A9-ED3CEC3ECEAD";
  const client = new MigrateWavesManagementClient(credential, subscriptionId);
  const result = await client.runbooks.regenerate("rgwaves", "project1", "runbook1");
  console.log(result);
}

async function main() {
  await runbooksRegenerateMaximumSet();
}

main().catch(console.error);
