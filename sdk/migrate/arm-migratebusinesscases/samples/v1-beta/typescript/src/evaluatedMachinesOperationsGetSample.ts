// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migratebusinesscases";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to get a EvaluatedMachine
 *
 * @summary get a EvaluatedMachine
 * x-ms-original-file: 2024-03-03-preview/EvaluatedMachinesOperations_Get_MaximumSet_Gen.json
 */
async function evaluatedMachinesOperationsGetMaximumSetGeneratedByMaximumSetRule(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "ADC896AD-6A38-454E-9A62-AFC618F5F4BC";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.evaluatedMachinesOperations.get(
    "rgbusinessCases",
    "MyMigrateProject",
    "MyBusinessCase",
    "MyMachine",
  );
  console.log(result);
}

async function main(): Promise<void> {
  await evaluatedMachinesOperationsGetMaximumSetGeneratedByMaximumSetRule();
}

main().catch(console.error);
