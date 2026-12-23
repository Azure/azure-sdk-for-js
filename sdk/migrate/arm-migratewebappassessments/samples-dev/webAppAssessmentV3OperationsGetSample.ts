// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migratewebappassessments";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to get a WebAppAssessmentV3
 *
 * @summary get a WebAppAssessmentV3
 * x-ms-original-file: 2024-03-03-preview/WebAppAssessmentV3Operations_Get_MaximumSet_Gen.json
 */
async function webAppAssessmentV3OperationsGetMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "6FFBFE40-C0E1-4FEB-A649-3AC225AB98F0";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.webAppAssessmentV3Operations.get(
    "rgwebAppAssessments",
    "contosoProject",
    "assessmentName",
  );
  console.log(result);
}

async function main(): Promise<void> {
  await webAppAssessmentV3OperationsGetMaximumSet();
}

main().catch(console.error);
