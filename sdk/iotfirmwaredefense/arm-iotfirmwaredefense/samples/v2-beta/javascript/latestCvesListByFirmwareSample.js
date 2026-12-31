// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { IoTFirmwareDefenseClient } = require("@azure/arm-iotfirmwaredefense");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to lists the latest CVE analysis results of a firmware, including how each CVE changed relative to the prior CVE analysis.
 *
 * @summary lists the latest CVE analysis results of a firmware, including how each CVE changed relative to the prior CVE analysis.
 * x-ms-original-file: 2026-10-01-preview/LatestCves_ListByFirmware_MaximumSet_Gen.json
 */
async function latestCvesListByFirmwareMaximumSetGenGeneratedByMaximumSetRule() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new IoTFirmwareDefenseClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.latestCves.listByFirmware(
    "rgiotfirmwaredefense",
    "exampleWorkspaceName",
    "00000000-0000-0000-0000-000000000000",
  )) {
    resArray.push(item);
  }

  console.log(resArray);
}

/**
 * This sample demonstrates how to lists the latest CVE analysis results of a firmware, including how each CVE changed relative to the prior CVE analysis.
 *
 * @summary lists the latest CVE analysis results of a firmware, including how each CVE changed relative to the prior CVE analysis.
 * x-ms-original-file: 2026-10-01-preview/LatestCves_ListByFirmware_MinimumSet_Gen.json
 */
async function latestCvesListByFirmwareMinimumSetGen() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new IoTFirmwareDefenseClient(credential, subscriptionId);
  const resArray = new Array();
  for await (const item of client.latestCves.listByFirmware(
    "FirmwareAnalysisRG",
    "default",
    "00000000-0000-0000-0000-000000000000",
  )) {
    resArray.push(item);
  }

  console.log(resArray);
}

async function main() {
  await latestCvesListByFirmwareMaximumSetGenGeneratedByMaximumSetRule();
  await latestCvesListByFirmwareMinimumSetGen();
}

main().catch(console.error);
