// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

const { IoTOperationsClient } = require("@azure/arm-iotoperations");
const { DefaultAzureCredential } = require("@azure/identity");

/**
 * This sample demonstrates how to delete a AkriConnectorTemplateResource
 *
 * @summary delete a AkriConnectorTemplateResource
 * x-ms-original-file: 2026-12-01-preview/AkriConnectorTemplate_Delete_MaximumSet_Gen.json
 */
async function akriConnectorTemplateDeleteMaximumSet() {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F8C729F9-DF9C-4743-848F-96EE433D8E53";
  const client = new IoTOperationsClient(credential, subscriptionId);
  await client.akriConnectorTemplate.delete(
    "rgiotoperations",
    "resource-name123",
    "resource-name123",
  );
}

async function main() {
  await akriConnectorTemplateDeleteMaximumSet();
}

main().catch(console.error);
