// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { MigrateClient } = require("@azure/arm-migrateaksassessments");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to delete a AKSAssessment
 *
 * @summary delete a AKSAssessment
 * x-ms-original-file: 2024-03-03-preview/AksAssessmentOperations_Delete_MaximumSet_Gen.json
 */
async function aksAssessmentOperationsDeleteMaximumSet() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "572C3D3F-425D-4AE8-A935-72631EADDE56";
  const client = new MigrateClient(credential, subscriptionId);
  await client.aksAssessmentOperations.delete(
    "rgaksAssessments",
    "testProject",
    "testaksassessment",
  );
}

async function main() {
  await aksAssessmentOperationsDeleteMaximumSet();
}

main().catch(console.error);
