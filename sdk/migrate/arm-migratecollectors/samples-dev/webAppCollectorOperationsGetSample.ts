// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migratecollectors";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to get a WebAppCollector
 *
 * @summary get a WebAppCollector
 * x-ms-original-file: 2024-03-03-preview/WebAppCollectorOperations_Get_MaximumSet_Gen.json
 */
async function webAppCollectorOperationsGet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "6D59B561-47B6-4AB8-84B5-39CF2B808C26";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.webAppCollectorOperations.get(
    "rgopenapi",
    "sumukk-ccy-bcs4557project",
    "collector1",
  );
  console.log(result);
}

async function main(): Promise<void> {
  await webAppCollectorOperationsGet();
}

main().catch(console.error);
