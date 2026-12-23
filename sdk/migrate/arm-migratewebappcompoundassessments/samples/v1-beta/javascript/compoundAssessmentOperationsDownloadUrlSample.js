// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { MigrateClient } = require("@azure/arm-migratewebappcompoundassessments");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to a long-running resource action.
 *
 * @summary a long-running resource action.
 * x-ms-original-file: 2024-03-03-preview/CompoundAssessmentOperations_DownloadUrl_MaximumSet_Gen.json
 */
async function compoundAssessmentOperationsDownloadUrl() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "6898488D-BBF0-40FC-A5E3-3DF2C00C5F21";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.compoundAssessmentOperations.downloadUrl(
    "rgwebAppCompoundAssessments",
    "contosoProject",
    "assessmentName",
    {},
  );
  console.log(result);
}

async function main() {
  await compoundAssessmentOperationsDownloadUrl();
}

main().catch(console.error);
