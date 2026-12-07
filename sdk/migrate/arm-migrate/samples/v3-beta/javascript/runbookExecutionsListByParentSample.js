// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { MigrateClient } = require("@azure/arm-migrate");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to list RunbookExecution resources by Runbook
 *
 * @summary list RunbookExecution resources by Runbook
 * x-ms-original-file: 2026-08-01-preview/RunbookExecutions_ListByParent_MaximumSet_Gen.json
 */
async function runbookExecutionsListByParentMaximumSet() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "11111111-2222-3333-4444-555555555555";
  const client = new MigrateClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.runbookExecutions.listByParent(
    "rgwaves",
    "myProject",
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
