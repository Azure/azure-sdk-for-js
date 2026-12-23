// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { MigrateClient } = require("@azure/arm-migratecollectors");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to list VmwareCollector resources by AssessmentProject
 *
 * @summary list VmwareCollector resources by AssessmentProject
 * x-ms-original-file: 2024-03-03-preview/VmwareCollectorsOperations_ListByParent_MaximumSet_Gen.json
 */
async function vmwareCollectorsOperationsListByParentMaximumSet() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "4bd2aa0f-2bd2-4d67-91a8-5a4533d58600";
  const client = new MigrateClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.vmwareCollectorsOperations.listByParent(
    "ayagrawRG",
    "app18700project",
  )) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main() {
  await vmwareCollectorsOperationsListByParentMaximumSet();
}

main().catch(console.error);
