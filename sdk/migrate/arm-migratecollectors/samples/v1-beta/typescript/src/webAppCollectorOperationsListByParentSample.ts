// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migratecollectors";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to list WebAppCollector resources by AssessmentProject
 *
 * @summary list WebAppCollector resources by AssessmentProject
 * x-ms-original-file: 2024-03-03-preview/WebAppCollectorOperations_ListByParent_MaximumSet_Gen.json
 */
async function webAppCollectorOperationsListByParentMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "6D59B561-47B6-4AB8-84B5-39CF2B808C26";
  const client = new MigrateClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.webAppCollectorOperations.listByParent(
    "rgopenapi",
    "sumukk-ccy-bcs4557project",
  )) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main(): Promise<void> {
  await webAppCollectorOperationsListByParentMaximumSet();
}

main().catch(console.error);
