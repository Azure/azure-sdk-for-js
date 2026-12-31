// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { MigrateWavesManagementClient } = require("@azure/arm-migratewaves");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to merges multiple runbook workstreams into one workstream.
 *
 * @summary merges multiple runbook workstreams into one workstream.
 * x-ms-original-file: 2026-08-01-preview/Runbooks_MergeWorkstreams_MaximumSet_Gen.json
 */
async function runbooksMergeWorkstreamsMaximumSet() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F628DFC8-CF82-400F-A6A9-ED3CEC3ECEAD";
  const client = new MigrateWavesManagementClient(credential, subscriptionId);
  const result = await client.runbooks.mergeWorkstreams("rgwaves", "project1", "runbook1", {
    workstreamIds: ["workstream1", "workstream2"],
    displayName: "Production migration",
  });
  console.log(result);
}

async function main() {
  await runbooksMergeWorkstreamsMaximumSet();
}

main().catch(console.error);
