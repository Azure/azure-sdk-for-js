// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { WorkloadManagerClient } from "@azure/arm-computeworkloadmanager";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to creates or replaces a capability.
 *
 * @summary creates or replaces a capability.
 * x-ms-original-file: 2026-11-01-preview/Capabilities_CreateOrUpdate_AgentSandbox.json
 */
async function enableTheAgentSandboxCapability(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new WorkloadManagerClient(credential, subscriptionId);
  const result = await client.capabilities.createOrUpdate(
    "rg-workload",
    "managed-agents-prod",
    "agentSandbox",
    { kind: "AgentSandbox", properties: { versionPolicy: "ServiceManaged" } },
  );
  console.log(result);
}

/**
 * This sample demonstrates how to creates or replaces a capability.
 *
 * @summary creates or replaces a capability.
 * x-ms-original-file: 2026-11-01-preview/Capabilities_CreateOrUpdate_PodSnapshotRestore.json
 */
async function enableThePodSnapshotRestoreCapabilityWithTheDefaultVersionPolicy(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000000";
  const client = new WorkloadManagerClient(credential, subscriptionId);
  const result = await client.capabilities.createOrUpdate(
    "rg-workload",
    "managed-agents-prod",
    "podSnapshotRestore",
    { kind: "PodSnapshotRestore", properties: {} },
  );
  console.log(result);
}

async function main(): Promise<void> {
  await enableTheAgentSandboxCapability();
  await enableThePodSnapshotRestoreCapabilityWithTheDefaultVersionPolicy();
}

main().catch(console.error);
