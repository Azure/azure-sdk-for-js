// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migratewebappassessments";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to get a WebAppServicePlanV3
 *
 * @summary get a WebAppServicePlanV3
 * x-ms-original-file: 2024-03-03-preview/WebAppServicePlansOperations_Get_MaximumSet_Gen.json
 */
async function webAppServicePlansOperationsGetMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "6FFBFE40-C0E1-4FEB-A649-3AC225AB98F0";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.webAppServicePlansOperations.get(
    "rgwebAppAssessments",
    "contosoProject",
    "assessmentName",
    "sp1",
  );
  console.log(result);
}

async function main(): Promise<void> {
  await webAppServicePlansOperationsGetMaximumSet();
}

main().catch(console.error);
