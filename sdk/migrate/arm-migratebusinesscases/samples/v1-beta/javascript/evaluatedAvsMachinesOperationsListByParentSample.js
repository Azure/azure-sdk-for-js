// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { MigrateClient } = require("@azure/arm-migratebusinesscases");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to list EvaluatedAvsMachine resources by BusinessCase
 *
 * @summary list EvaluatedAvsMachine resources by BusinessCase
 * x-ms-original-file: 2024-03-03-preview/EvaluatedAvsMachinesOperations_ListByParent_MaximumSet_Gen.json
 */
async function evaluatedAvsMachinesOperationsListByParentMaximumSet() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "ADC896AD-6A38-454E-9A62-AFC618F5F4BC";
  const client = new MigrateClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.evaluatedAvsMachinesOperations.listByParent(
    "rgbusinessCases",
    "MyMigrateProject",
    "MyBusinessCase",
    { filter: "fknroh", pageSize: 18, continuationToken: "kri", totalRecordCount: 12 },
  )) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main() {
  await evaluatedAvsMachinesOperationsListByParentMaximumSet();
}

main().catch(console.error);
