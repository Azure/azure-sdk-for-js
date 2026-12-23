// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migratebusinesscases";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to get a BusinessCase
 *
 * @summary get a BusinessCase
 * x-ms-original-file: 2024-03-03-preview/BusinessCaseOperations_Get_MaximumSet_Gen.json
 */
async function businessCaseOperationsGetMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "ADC896AD-6A38-454E-9A62-AFC618F5F4BC";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.businessCaseOperations.get(
    "rgbusinessCases",
    "MyMigrateProject",
    "MyBusinessCase",
  );
  console.log(result);
}

async function main(): Promise<void> {
  await businessCaseOperationsGetMaximumSet();
}

main().catch(console.error);
