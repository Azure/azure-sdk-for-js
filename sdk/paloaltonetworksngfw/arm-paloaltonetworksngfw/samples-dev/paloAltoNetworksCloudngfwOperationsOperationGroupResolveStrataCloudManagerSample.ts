// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { PaloAltoNetworksCloudngfw } from "@azure/arm-paloaltonetworksngfw";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to resolve a Strata Cloud Manager link code into the Strata Cloud Manager instance it is bound to,
 * so the instance can be shown to the customer before it is committed onto a firewall.
 *
 * @summary resolve a Strata Cloud Manager link code into the Strata Cloud Manager instance it is bound to,
 * so the instance can be shown to the customer before it is committed onto a firewall.
 * x-ms-original-file: 2026-09-25-preview/PaloAltoNetworksCloudngfwOperationsOperationGroup_ResolveStrataCloudManager_MaximumSet_Gen.json
 */
async function paloAltoNetworksCloudngfwOperationsOperationGroupResolveStrataCloudManagerMaximumSetGen(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-1111-2222-3333-444444444444";
  const client = new PaloAltoNetworksCloudngfw(credential, subscriptionId);
  const result =
    await client.paloAltoNetworksCloudngfwOperationsOperationGroup.resolveStrataCloudManager({
      scmLinkCode: "A1B2C3D4E5F6",
    });
  console.log(result);
}

/**
 * This sample demonstrates how to resolve a Strata Cloud Manager link code into the Strata Cloud Manager instance it is bound to,
 * so the instance can be shown to the customer before it is committed onto a firewall.
 *
 * @summary resolve a Strata Cloud Manager link code into the Strata Cloud Manager instance it is bound to,
 * so the instance can be shown to the customer before it is committed onto a firewall.
 * x-ms-original-file: 2026-09-25-preview/PaloAltoNetworksCloudngfwOperationsOperationGroup_ResolveStrataCloudManager_MinimumSet_Gen.json
 */
async function paloAltoNetworksCloudngfwOperationsOperationGroupResolveStrataCloudManagerMinimumSetGen(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-1111-2222-3333-444444444444";
  const client = new PaloAltoNetworksCloudngfw(credential, subscriptionId);
  const result =
    await client.paloAltoNetworksCloudngfwOperationsOperationGroup.resolveStrataCloudManager({
      scmLinkCode: "A1B2C3D4E5F6",
    });
  console.log(result);
}

async function main(): Promise<void> {
  await paloAltoNetworksCloudngfwOperationsOperationGroupResolveStrataCloudManagerMaximumSetGen();
  await paloAltoNetworksCloudngfwOperationsOperationGroupResolveStrataCloudManagerMinimumSetGen();
}

main().catch(console.error);
