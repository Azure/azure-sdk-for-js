// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { MigrateClient } = require("@azure/arm-migratebusinesscases");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to list EvaluatedSqlEntity resources by BusinessCase
 *
 * @summary list EvaluatedSqlEntity resources by BusinessCase
 * x-ms-original-file: 2024-03-03-preview/EvaluatedSqlEntitiesOperations_ListByParent_MaximumSet_Gen.json
 */
async function evaluatedSqlEntitiesOperationsListByParentMaximumSet() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "ADC896AD-6A38-454E-9A62-AFC618F5F4BC";
  const client = new MigrateClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.evaluatedSqlEntitiesOperations.listByParent(
    "rgbusinessCases",
    "MyMigrateProject",
    "MyBusinessCase",
    {
      filter: "luzlkremkujtmqjmc",
      pageSize: 13,
      continuationToken: "bnmyic",
      totalRecordCount: 23,
    },
  )) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main() {
  await evaluatedSqlEntitiesOperationsListByParentMaximumSet();
}

main().catch(console.error);
