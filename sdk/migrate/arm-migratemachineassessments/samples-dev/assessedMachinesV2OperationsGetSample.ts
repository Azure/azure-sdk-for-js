// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migratemachineassessments";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to get a AssessedMachineV2
 *
 * @summary get a AssessedMachineV2
 * x-ms-original-file: 2024-03-03-preview/AssessedMachinesV2Operations_Get_MaximumSet_Gen.json
 */
async function assessedMachinesV2OperationsGetMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "AEDD0824-BBE9-4E7C-8909-F46C68EA6BB9";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.assessedMachinesV2Operations.get(
    "rgmachineAssessments",
    "contosoProject",
    "assessmentName",
    "machine1",
  );
  console.log(result);
}

async function main(): Promise<void> {
  await assessedMachinesV2OperationsGetMaximumSet();
}

main().catch(console.error);
