// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migrateaksassessments";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to list AKSCluster resources by AKSAssessment
 *
 * @summary list AKSCluster resources by AKSAssessment
 * x-ms-original-file: 2024-03-03-preview/AksClusterOperations_ListByParent_MaximumSet_Gen.json
 */
async function aksClusterOperationsListByParentMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "572C3D3F-425D-4AE8-A935-72631EADDE56";
  const client = new MigrateClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.aksClusterOperations.listByParent(
    "rgaksAssessments",
    "testProject",
    "testaksassessment",
  )) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main(): Promise<void> {
  await aksClusterOperationsListByParentMaximumSet();
}

main().catch(console.error);
