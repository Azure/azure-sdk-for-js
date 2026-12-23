// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migratebusinesscases";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to get a AvsSummary
 *
 * @summary get a AvsSummary
 * x-ms-original-file: 2024-03-03-preview/BusinessCaseAvsSummaryOperations_Get_MaximumSet_Gen.json
 */
async function businessCaseAvsSummaryOperationsGetMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "ADC896AD-6A38-454E-9A62-AFC618F5F4BC";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.businessCaseAvsSummaryOperations.get(
    "rgbusinessCases",
    "MyMigrateProject",
    "MyBusinessCase",
    "MySummary",
  );
  console.log(result);
}

async function main(): Promise<void> {
  await businessCaseAvsSummaryOperationsGetMaximumSet();
}

main().catch(console.error);
