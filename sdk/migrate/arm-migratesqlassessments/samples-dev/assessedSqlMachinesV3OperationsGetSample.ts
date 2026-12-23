// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migratesqlassessments";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to get a AssessedSqlMachineV3
 *
 * @summary get a AssessedSqlMachineV3
 * x-ms-original-file: 2024-03-03-preview/AssessedSqlMachinesV3Operations_Get_MaximumSet_Gen.json
 */
async function assessedSqlMachinesV3OperationsGetMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "C9266982-8528-4ED9-B481-C264A7164AB9";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.assessedSqlMachinesV3Operations.get(
    "rgsqlAssessments",
    "contosoProject",
    "assessmentName",
    "machine1",
  );
  console.log(result);
}

async function main(): Promise<void> {
  await assessedSqlMachinesV3OperationsGetMaximumSet();
}

main().catch(console.error);
