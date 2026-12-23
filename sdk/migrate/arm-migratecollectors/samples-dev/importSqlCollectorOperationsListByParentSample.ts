// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migratecollectors";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to list ImportSqlCollector resources by AssessmentProject
 *
 * @summary list ImportSqlCollector resources by AssessmentProject
 * x-ms-original-file: 2024-03-03-preview/ImportSqlCollectorOperations_ListByParent_MaximumSet_Gen.json
 */
async function importSqlCollectorOperationsListByParentMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "C1DB66AE-BCF9-42FD-ADC2-390E0721C351";
  const client = new MigrateClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.importSqlCollectorOperations.listByParent(
    "rgsqlAssessments",
    "contosoProject",
  )) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main(): Promise<void> {
  await importSqlCollectorOperationsListByParentMaximumSet();
}

main().catch(console.error);
