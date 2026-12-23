// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migratesqlassessments";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to list AssessedSqlDatabaseV3 resources by SqlAssessmentV3
 *
 * @summary list AssessedSqlDatabaseV3 resources by SqlAssessmentV3
 * x-ms-original-file: 2024-03-03-preview/AssessedSqlDatabaseV3Operations_ListByParent_MaximumSet_Gen.json
 */
async function assessedSqlDatabaseV3OperationsListByParent(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "C9266982-8528-4ED9-B481-C264A7164AB9";
  const client = new MigrateClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.assessedSqlDatabaseV3Operations.listByParent(
    "rgsqlAssessments",
    "contosoProject",
    "assessmentName",
    {
      filter: "cbywgnphlxhqdkrnzgylmumtbtbocx",
      pageSize: 11,
      continuationToken: "ahjkwi",
      totalRecordCount: 11,
    },
  )) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main(): Promise<void> {
  await assessedSqlDatabaseV3OperationsListByParent();
}

main().catch(console.error);
