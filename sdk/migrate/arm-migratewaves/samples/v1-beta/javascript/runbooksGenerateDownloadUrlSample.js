// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { MigrateWavesManagementClient } = require("@azure/arm-migratewaves");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to generates a download URL for runbook artifact content.
 *
 * @summary generates a download URL for runbook artifact content.
 * x-ms-original-file: 2026-08-01-preview/Runbooks_GenerateDownloadUrl_MaximumSet_Gen.json
 */
async function runbooksGenerateDownloadUrlMaximumSet() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F628DFC8-CF82-400F-A6A9-ED3CEC3ECEAD";
  const client = new MigrateWavesManagementClient(credential, subscriptionId);
  const result = await client.runbooks.generateDownloadUrl("rgwaves", "project1", "runbook1", {
    mode: "Directory",
    includeMetadata: true,
  });
  console.log(result);
}

async function main() {
  await runbooksGenerateDownloadUrlMaximumSet();
}

main().catch(console.error);
