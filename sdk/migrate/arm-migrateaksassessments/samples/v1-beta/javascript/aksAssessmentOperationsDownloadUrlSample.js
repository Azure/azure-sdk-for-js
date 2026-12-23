// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { MigrateClient } = require("@azure/arm-migrateaksassessments");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to get URL for downloading AKS Assessment Report.
 *
 * @summary get URL for downloading AKS Assessment Report.
 * x-ms-original-file: 2024-03-03-preview/AksAssessmentOperations_DownloadUrl_MaximumSet_Gen.json
 */
async function aksAssessmentOperationsDownloadUrlMaximumSet() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "572C3D3F-425D-4AE8-A935-72631EADDE56";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.aksAssessmentOperations.downloadUrl(
    "rgaksAssessments",
    "testProject",
    "testaksassessment",
    {},
  );
  console.log(result);
}

async function main() {
  await aksAssessmentOperationsDownloadUrlMaximumSet();
}

main().catch(console.error);
