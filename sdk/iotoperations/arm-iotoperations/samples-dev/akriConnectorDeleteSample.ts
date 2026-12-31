// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { IoTOperationsClient } from "@azure/arm-iotoperations";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to delete a AkriConnectorResource
 *
 * @summary delete a AkriConnectorResource
 * x-ms-original-file: 2026-12-01-preview/AkriConnector_Delete_MaximumSet_Gen.json
 */
async function akriConnectorDeleteMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F8C729F9-DF9C-4743-848F-96EE433D8E53";
  const client = new IoTOperationsClient(credential, subscriptionId);
  await client.akriConnector.delete(
    "rgiotoperations",
    "resource-name123",
    "resource-name123",
    "resource-name123",
  );
}

async function main(): Promise<void> {
  await akriConnectorDeleteMaximumSet();
}

main().catch(console.error);
