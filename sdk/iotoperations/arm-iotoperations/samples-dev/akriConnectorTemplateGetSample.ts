// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { IoTOperationsClient } from "@azure/arm-iotoperations";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to get a AkriConnectorTemplateResource
 *
 * @summary get a AkriConnectorTemplateResource
 * x-ms-original-file: 2026-12-01-preview/AkriConnectorTemplate_Get_Managed_Rest.json
 */
async function akriConnectorTemplateGetManagedRest(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F8C729F9-DF9C-4743-848F-96EE433D8E53";
  const client = new IoTOperationsClient(credential, subscriptionId);
  const result = await client.akriConnectorTemplate.get(
    "rgiotoperations",
    "resource-name123",
    "resource-name123",
  );
  console.log(result);
}

/**
 * This sample demonstrates how to get a AkriConnectorTemplateResource
 *
 * @summary get a AkriConnectorTemplateResource
 * x-ms-original-file: 2026-12-01-preview/AkriConnectorTemplate_Get_MaximumSet_Gen.json
 */
async function akriConnectorTemplateGetMaximumSet(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "F8C729F9-DF9C-4743-848F-96EE433D8E53";
  const client = new IoTOperationsClient(credential, subscriptionId);
  const result = await client.akriConnectorTemplate.get(
    "rgiotoperations",
    "resource-name123",
    "resource-name123",
  );
  console.log(result);
}

async function main(): Promise<void> {
  await akriConnectorTemplateGetManagedRest();
  await akriConnectorTemplateGetMaximumSet();
}

main().catch(console.error);
