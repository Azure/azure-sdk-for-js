// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { MigrateWavesManagementClient } = require("@azure/arm-migratewaves");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to lists runbooks in a migrate project.
 *
 * @summary lists runbooks in a migrate project.
 * x-ms-original-file: 2026-08-01-preview/Runbooks_ListByParent_MaximumSet_Gen.json
 */
async function runbooksListByParentMaximumSet() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F628DFC8-CF82-400F-A6A9-ED3CEC3ECEAD";
  const client = new MigrateWavesManagementClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.runbooks.listByParent("rgwaves", "project1")) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main() {
  await runbooksListByParentMaximumSet();
}

main().catch(console.error);
