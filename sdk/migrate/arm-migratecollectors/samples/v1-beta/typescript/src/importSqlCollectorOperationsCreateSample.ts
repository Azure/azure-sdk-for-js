// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migratecollectors";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to create a ImportSqlCollector
 *
 * @summary create a ImportSqlCollector
 * x-ms-original-file: 2024-03-03-preview/ImportSqlCollectorOperations_Create_MaximumSet_Gen.json
 */
async function importSqlCollectorOperationsCreateMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "C1DB66AE-BCF9-42FD-ADC2-390E0721C351";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.importSqlCollectorOperations.create(
    "rgsqlAssessments",
    "contosoProject",
    "importCollector",
    {
      properties: {
        discoverySiteId:
          "/subscriptions/C1DB66AE-BCF9-42FD-ADC2-390E0721C351/resourceGroups/rgsqlAssessments/providers/Microsoft.OffAzure/MasterSites/testproject8566mastersite/SqlSites/testproject8566sqlsites",
      },
    },
  );
  console.log(result);
}

async function main(): Promise<void> {
  await importSqlCollectorOperationsCreateMaximumSet();
}

main().catch(console.error);
