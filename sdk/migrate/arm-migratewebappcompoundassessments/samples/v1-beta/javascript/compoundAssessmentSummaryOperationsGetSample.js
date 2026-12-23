// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { MigrateClient } = require("@azure/arm-migratewebappcompoundassessments");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to get a WebAppCompoundAssessmentSummary
 *
 * @summary get a WebAppCompoundAssessmentSummary
 * x-ms-original-file: 2024-03-03-preview/CompoundAssessmentSummaryOperations_Get_MaximumSet_Gen.json
 */
async function compoundAssessmentSummaryOperationsGet() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "6898488D-BBF0-40FC-A5E3-3DF2C00C5F21";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.compoundAssessmentSummaryOperations.get(
    "rgwebAppCompoundAssessments",
    "contosoProject",
    "assessmentName",
    "Modernize",
  );
  console.log(result);
}

async function main() {
  await compoundAssessmentSummaryOperationsGet();
}

main().catch(console.error);
