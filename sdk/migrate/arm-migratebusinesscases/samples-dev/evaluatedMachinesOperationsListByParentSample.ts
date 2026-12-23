// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migratebusinesscases";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to list EvaluatedMachine resources by BusinessCase
 *
 * @summary list EvaluatedMachine resources by BusinessCase
 * x-ms-original-file: 2024-03-03-preview/EvaluatedMachinesOperations_ListByParent_MaximumSet_Gen.json
 */
async function evaluatedMachinesOperationsListByParentMaximumSetGeneratedByMaximumSetRule(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "ADC896AD-6A38-454E-9A62-AFC618F5F4BC";
  const client = new MigrateClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.evaluatedMachinesOperations.listByParent(
    "rgbusinessCases",
    "MyMigrateProject",
    "MyBusinessCase",
    {
      filter: "wzky",
      pageSize: 24,
      continuationToken: "eoevgdmtpkbhlgyglvsa",
      totalRecordCount: 6,
    },
  )) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main(): Promise<void> {
  await evaluatedMachinesOperationsListByParentMaximumSetGeneratedByMaximumSetRule();
}

main().catch(console.error);
