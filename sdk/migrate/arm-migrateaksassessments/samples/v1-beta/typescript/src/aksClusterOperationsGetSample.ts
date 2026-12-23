// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migrateaksassessments";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to get a AKSCluster
 *
 * @summary get a AKSCluster
 * x-ms-original-file: 2024-03-03-preview/AksClusterOperations_Get_MaximumSet_Gen.json
 */
async function aksClusterOperationsGetMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "572C3D3F-425D-4AE8-A935-72631EADDE56";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.aksClusterOperations.get(
    "rgaksAssessments",
    "testProject",
    "testaksassessment",
    "testaksassessment-cluster",
  );
  console.log(result);
}

async function main(): Promise<void> {
  await aksClusterOperationsGetMaximumSet();
}

main().catch(console.error);
