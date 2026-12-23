// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { MigrateClient } = require("@azure/arm-migrateassessmentprojects");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to get a AssessmentProjectSummary
 *
 * @summary get a AssessmentProjectSummary
 * x-ms-original-file: 2024-03-03-preview/AssessmentProjectSummaryOperations_Get_MaximumSet_Gen.json
 */
async function assessmentProjectSummaryOperationsGet() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "4bd2aa0f-2bd2-4d67-91a8-5a4533d58600";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.assessmentProjectSummaryOperations.get(
    "piyushapp1",
    "PiyushApp15328project",
    "default",
  );
  console.log(result);
}

async function main() {
  await assessmentProjectSummaryOperationsGet();
}

main().catch(console.error);
