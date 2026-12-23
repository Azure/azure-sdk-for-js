// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migratewebappassessments";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to a long-running resource action.
 *
 * @summary a long-running resource action.
 * x-ms-original-file: 2024-03-03-preview/WebAppAssessmentV3Operations_DownloadUrl_MaximumSet_Gen.json
 */
async function webAppAssessmentV3OperationsDownloadUrlMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "6FFBFE40-C0E1-4FEB-A649-3AC225AB98F0";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.webAppAssessmentV3Operations.downloadUrl(
    "rgwebAppAssessments",
    "contosoProject",
    "assessmentName",
    {},
  );
  console.log(result);
}

async function main(): Promise<void> {
  await webAppAssessmentV3OperationsDownloadUrlMaximumSet();
}

main().catch(console.error);
