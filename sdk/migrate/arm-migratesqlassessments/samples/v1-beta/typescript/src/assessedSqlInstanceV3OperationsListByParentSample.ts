// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migratesqlassessments";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to list AssessedSqlInstanceV3 resources by SqlAssessmentV3
 *
 * @summary list AssessedSqlInstanceV3 resources by SqlAssessmentV3
 * x-ms-original-file: 2024-03-03-preview/AssessedSqlInstanceV3Operations_ListByParent_MaximumSet_Gen.json
 */
async function assessedSqlInstanceV3OperationsListByParent(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "C9266982-8528-4ED9-B481-C264A7164AB9";
  const client = new MigrateClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.assessedSqlInstanceV3Operations.listByParent(
    "rgsqlAssessments",
    "contosoProject",
    "assessmentName",
    {
      filter: "tbkvgswkchdzuwegejuas",
      pageSize: 30,
      continuationToken: "tvblslp",
      totalRecordCount: 29,
    },
  )) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main(): Promise<void> {
  await assessedSqlInstanceV3OperationsListByParent();
}

main().catch(console.error);
