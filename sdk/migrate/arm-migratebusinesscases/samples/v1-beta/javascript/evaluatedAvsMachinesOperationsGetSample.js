// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { MigrateClient } = require("@azure/arm-migratebusinesscases");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to get a EvaluatedAvsMachine
 *
 * @summary get a EvaluatedAvsMachine
 * x-ms-original-file: 2024-03-03-preview/EvaluatedAvsMachinesOperations_Get_MaximumSet_Gen.json
 */
async function evaluatedAvsMachinesOperationsGetMaximumSetGeneratedByMaximumSetRule() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "ADC896AD-6A38-454E-9A62-AFC618F5F4BC";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.evaluatedAvsMachinesOperations.get(
    "rgbusinessCases",
    "MyMigrateProject",
    "MyBusinessCase",
    "MyMachine",
  );
  console.log(result);
}

async function main() {
  await evaluatedAvsMachinesOperationsGetMaximumSetGeneratedByMaximumSetRule();
}

main().catch(console.error);
