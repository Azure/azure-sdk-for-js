// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { MigrateWavesManagementClient } = require("@azure/arm-migratewaves");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to gets a runbook.
 *
 * @summary gets a runbook.
 * x-ms-original-file: 2026-08-01-preview/Runbooks_Get_MaximumSet_Gen.json
 */
async function runbooksGetMaximumSet() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F628DFC8-CF82-400F-A6A9-ED3CEC3ECEAD";
  const client = new MigrateWavesManagementClient(credential, subscriptionId);
  const result = await client.runbooks.get("rgwaves", "project1", "runbook1");
  console.log(result);
}

async function main() {
  await runbooksGetMaximumSet();
}

main().catch(console.error);
