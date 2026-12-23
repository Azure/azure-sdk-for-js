// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migratecollectors";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to delete a ImportSqlCollector
 *
 * @summary delete a ImportSqlCollector
 * x-ms-original-file: 2024-03-03-preview/ImportSqlCollectorOperations_Delete_MaximumSet_Gen.json
 */
async function importSqlCollectorOperationsDeleteMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "C1DB66AE-BCF9-42FD-ADC2-390E0721C351";
  const client = new MigrateClient(credential, subscriptionId);
  await client.importSqlCollectorOperations.delete(
    "rgsqlAssessments",
    "contosoProject",
    "importCollector",
  );
}

async function main(): Promise<void> {
  await importSqlCollectorOperationsDeleteMaximumSet();
}

main().catch(console.error);
