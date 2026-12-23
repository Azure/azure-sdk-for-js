// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migratesqlassessments";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to get the URL for downloading the assessment in a report format.
 *
 * @summary get the URL for downloading the assessment in a report format.
 * x-ms-original-file: 2024-03-03-preview/SqlAssessmentV3Operations_DownloadUrl_MaximumSet_Gen.json
 */
async function getDownloadURLForTheAssessmentReport(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "C9266982-8528-4ED9-B481-C264A7164AB9";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.sqlAssessmentV3Operations.downloadUrl(
    "rgsqlAssessments",
    "contosoProject",
    "assessmentName",
    {},
  );
  console.log(result);
}

async function main(): Promise<void> {
  await getDownloadURLForTheAssessmentReport();
}

main().catch(console.error);
