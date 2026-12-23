// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migratesqlassessments";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to list AssessedSqlMachineV3 resources by SqlAssessmentV3
 *
 * @summary list AssessedSqlMachineV3 resources by SqlAssessmentV3
 * x-ms-original-file: 2024-03-03-preview/AssessedSqlMachinesV3Operations_ListByParent_MaximumSet_Gen.json
 */
async function assessedSqlMachinesV3OperationsListByParentMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "C9266982-8528-4ED9-B481-C264A7164AB9";
  const client = new MigrateClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.assessedSqlMachinesV3Operations.listByParent(
    "rgsqlAssessments",
    "contosoProject",
    "assessmentName",
    {
      filter: "xzirrhfzrsgksfgxerscseqkggcess",
      pageSize: 27,
      continuationToken: "vzjkdmjvvkeuvm",
      totalRecordCount: 30,
    },
  )) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main(): Promise<void> {
  await assessedSqlMachinesV3OperationsListByParentMaximumSet();
}

main().catch(console.error);
