// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { MigrateWavesManagementClient } = require("@azure/arm-migratewaves");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to lists executions of a runbook.
 *
 * @summary lists executions of a runbook.
 * x-ms-original-file: 2026-08-01-preview/RunbookExecutions_ListByParent_MaximumSet_Gen.json
 */
async function runbookExecutionsListByParentMaximumSet() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F628DFC8-CF82-400F-A6A9-ED3CEC3ECEAD";
  const client = new MigrateWavesManagementClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.runbookExecutions.listByParent(
    "rgwaves",
    "project1",
    "runbook1",
  )) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main() {
  await runbookExecutionsListByParentMaximumSet();
}

main().catch(console.error);
