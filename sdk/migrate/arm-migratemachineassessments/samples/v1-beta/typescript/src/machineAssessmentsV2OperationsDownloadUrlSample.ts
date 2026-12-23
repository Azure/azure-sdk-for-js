// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MigrateClient } from "@azure/arm-migratemachineassessments";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to get the URL for downloading the assessment in a report format.
 *
 * @summary get the URL for downloading the assessment in a report format.
 * x-ms-original-file: 2024-03-03-preview/MachineAssessmentsV2Operations_DownloadUrl_MaximumSet_Gen.json
 */
async function getDownloadURLForTheAssessmentReport(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "AEDD0824-BBE9-4E7C-8909-F46C68EA6BB9";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.machineAssessmentsV2Operations.downloadUrl(
    "rgmachineAssessments",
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
