// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { MigrateClient } = require("@azure/arm-migratebusinesscases");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to get the URL for downloading the business case in a report format.
 *
 * @summary get the URL for downloading the business case in a report format.
 * x-ms-original-file: 2024-03-03-preview/BusinessCaseOperations_GetReportDownloadUrl_MaximumSet_Gen.json
 */
async function getDownloadURLForTheBusinessCaseReportGeneratedByMaximumSetRule() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "ADC896AD-6A38-454E-9A62-AFC618F5F4BC";
  const client = new MigrateClient(credential, subscriptionId);
  const result = await client.businessCaseOperations.getReportDownloadUrl(
    "rgbusinessCases",
    "MyMigrateProject",
    "MyBusinessCase",
    {},
  );
  console.log(result);
}

async function main() {
  await getDownloadURLForTheBusinessCaseReportGeneratedByMaximumSetRule();
}

main().catch(console.error);
