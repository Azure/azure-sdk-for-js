// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { MigrateClient } = require("@azure/arm-migratebusinesscases");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to get a OverviewSummary
 *
 * @summary get a OverviewSummary
 * x-ms-original-file: 2024-03-03-preview/BusinessCaseOverviewSummaryOperations_Get_MaximumSet_Gen.json
 */
async function businessCaseOverviewSummaryOperationsGetMaximumSetGeneratedByMaximumSetRule() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "ADC896AD-6A38-454E-9A62-AFC618F5F4BC";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.businessCaseOverviewSummaryOperations.get(
    "rgbusinessCases",
    "MyMigrateProject",
    "MyBusinessCase",
    "MySummary",
  );
  console.log(result);
}

async function main() {
  await businessCaseOverviewSummaryOperationsGetMaximumSetGeneratedByMaximumSetRule();
}

main().catch(console.error);
