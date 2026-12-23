// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { MigrateClient } = require("@azure/arm-migrateaksassessments");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to get a AKSSummary
 *
 * @summary get a AKSSummary
 * x-ms-original-file: 2024-03-03-preview/AksSummaryOperations_Get_MaximumSet_Gen.json
 */
async function aksSummaryOperationsGetMaximumSet() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "572C3D3F-425D-4AE8-A935-72631EADDE56";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.aksSummaryOperations.get(
    "rgaksAssessments",
    "testProject",
    "testaksassessment",
    "AKS",
  );
  console.log(result);
}

async function main() {
  await aksSummaryOperationsGetMaximumSet();
}

main().catch(console.error);
