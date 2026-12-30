// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MissionClient } from "@azure/arm-enclave";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to update a EnclaveResource
 *
 * @summary update a EnclaveResource
 * x-ms-original-file: 2026-11-01-preview/VirtualEnclave_Update.json
 */
async function virtualEnclaveUpdate(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "CA1CB369-DD26-4DB2-9D43-9AFEF0F22093";
  const client = new MissionClient(credential, subscriptionId);
  const result = await client.virtualEnclave.update("rgopenapi", "TestMyEnclave", {
    identity: {
      type: "SystemAssigned,UserAssigned",
      userAssignedIdentities: {
        "/subscriptions/subid/resourceGroups/default-azurebatch-japaneast/providers/Microsoft.ManagedIdentity/userAssignedIdentities/id1":
          {},
      },
    },
    tags: { Tag1: "Value1" },
    properties: {
      enclaveDefaultSettings: { diagnosticDestination: "Both" },
      maintenanceModeConfiguration: {
        mode: "Off",
        principals: [{ id: "355a6bb0-abc0-4cba-000d-12a345b678c9", type: "User" }],
        justification: "Off",
      },
      dedicatedHubResourceId:
        "/subscriptions/c64f6eca-bdc5-4bc2-88d6-f8f1dc23f86c/resourceGroups/TestResourceGroup/providers/Microsoft.Mission/communities/TestMyCommunity/dedicatedHubs/TestDedicatedHub",
      bastionEnabled: true,
      workloadResourceVisibility: "Disabled",
      rbacInheritance: "Disabled",
      enclaveRoleAssignments: [
        {
          roleDefinitionId: "b24988ac-6180-42a0-ab88-20f7382dd24c",
          principals: [
            { id: "355a6bb0-abc0-4cba-000d-12a345b678c9", type: "User" },
            { id: "355a6bb0-abc0-4cba-000d-12a345b678c0", type: "User" },
          ],
          condition: "@RoleDefinition.Name StringNotEquals 'Owner'",
        },
        {
          roleDefinitionId: "18d7d88d-d35e-4fb5-a5c3-7773c20a72d9",
          principals: [{ id: "355a6bb0-abc0-4cba-000d-12a345b678c9", type: "User" }],
        },
      ],
      workloadRoleAssignments: [
        {
          roleDefinitionId: "d73bb868-a0df-4d4d-bd69-98a00b01fccb",
          principals: [{ id: "01234567-89ab-ef01-2345-0123456789ab", type: "Group" }],
          condition: "@RoleDefinition.Name StringNotEquals 'Owner'",
        },
        {
          roleDefinitionId: "fb879df8-f326-4884-b1cf-06f3ad86be52",
          principals: [{ id: "01234567-89ab-ef01-2345-0123456789ab", type: "Group" }],
        },
      ],
      approvalSettings: {
        enclaveEndpointUpdate: {
          approvalPolicy: "Required",
          minimumApproversRequired: 2,
          mandatoryApprovers: [{ approverEntraId: "00000000-0000-0000-0000-000000000001" }],
        },
        connectionCreation: {
          approvalPolicy: "Required",
          minimumApproversRequired: 1,
          mandatoryApprovers: [{ approverEntraId: "00000000-0000-0000-0000-000000000002" }],
        },
        connectionUpdate: { approvalPolicy: "Required", minimumApproversRequired: 1 },
        enclaveMaintenanceMode: {
          approvalPolicy: "Required",
          minimumApproversRequired: 1,
          mandatoryApprovers: [{ approverEntraId: "00000000-0000-0000-0000-000000000003" }],
        },
      },
      subnetConfigurations: [{ subnetName: "test", networkPrefixSize: 26 }],
      dnsServers: ["10.1.0.6", "10.1.0.7"],
      addressSpaces: [{ prefixLength: 23, addressSpace: "10.1.0.0/23" }],
    },
  });
  console.log(result);
}

/**
 * This sample demonstrates how to update a EnclaveResource
 *
 * @summary update a EnclaveResource
 * x-ms-original-file: 2026-11-01-preview/VirtualEnclave_Update_OmitDnsServers.json
 */
async function virtualEnclaveUpdateOmitDnsServers(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "CA1CB369-DD26-4DB2-9D43-9AFEF0F22093";
  const client = new MissionClient(credential, subscriptionId);
  const result = await client.virtualEnclave.update("rgopenapi", "TestMyEnclave", {
    identity: {
      type: "SystemAssigned,UserAssigned",
      userAssignedIdentities: {
        "/subscriptions/subid/resourceGroups/default-azurebatch-japaneast/providers/Microsoft.ManagedIdentity/userAssignedIdentities/id1":
          {},
      },
    },
    tags: { Tag1: "Value1" },
    properties: {
      enclaveDefaultSettings: { diagnosticDestination: "Both" },
      maintenanceModeConfiguration: {
        mode: "Off",
        principals: [{ id: "355a6bb0-abc0-4cba-000d-12a345b678c9", type: "User" }],
        justification: "Off",
      },
      dedicatedHubResourceId:
        "/subscriptions/c64f6eca-bdc5-4bc2-88d6-f8f1dc23f86c/resourceGroups/TestResourceGroup/providers/Microsoft.Mission/communities/TestMyCommunity/dedicatedHubs/TestDedicatedHub",
      bastionEnabled: true,
      workloadResourceVisibility: "Disabled",
      rbacInheritance: "Disabled",
      enclaveRoleAssignments: [
        {
          roleDefinitionId: "b24988ac-6180-42a0-ab88-20f7382dd24c",
          principals: [
            { id: "355a6bb0-abc0-4cba-000d-12a345b678c9", type: "User" },
            { id: "355a6bb0-abc0-4cba-000d-12a345b678c0", type: "User" },
          ],
          condition: "@RoleDefinition.Name StringNotEquals 'Owner'",
        },
        {
          roleDefinitionId: "18d7d88d-d35e-4fb5-a5c3-7773c20a72d9",
          principals: [{ id: "355a6bb0-abc0-4cba-000d-12a345b678c9", type: "User" }],
        },
      ],
      workloadRoleAssignments: [
        {
          roleDefinitionId: "d73bb868-a0df-4d4d-bd69-98a00b01fccb",
          principals: [{ id: "01234567-89ab-ef01-2345-0123456789ab", type: "Group" }],
          condition: "@RoleDefinition.Name StringNotEquals 'Owner'",
        },
        {
          roleDefinitionId: "fb879df8-f326-4884-b1cf-06f3ad86be52",
          principals: [{ id: "01234567-89ab-ef01-2345-0123456789ab", type: "Group" }],
        },
      ],
      approvalSettings: {
        enclaveEndpointUpdate: {
          approvalPolicy: "Required",
          minimumApproversRequired: 2,
          mandatoryApprovers: [{ approverEntraId: "00000000-0000-0000-0000-000000000001" }],
        },
        connectionCreation: {
          approvalPolicy: "Required",
          minimumApproversRequired: 1,
          mandatoryApprovers: [{ approverEntraId: "00000000-0000-0000-0000-000000000002" }],
        },
        connectionUpdate: { approvalPolicy: "Required", minimumApproversRequired: 1 },
        enclaveMaintenanceMode: {
          approvalPolicy: "Required",
          minimumApproversRequired: 1,
          mandatoryApprovers: [{ approverEntraId: "00000000-0000-0000-0000-000000000003" }],
        },
      },
      subnetConfigurations: [{ subnetName: "test", networkPrefixSize: 26 }],
      addressSpaces: [{ prefixLength: 23, addressSpace: "10.1.0.0/23" }],
    },
  });
  console.log(result);
}

async function main(): Promise<void> {
  await virtualEnclaveUpdate();
  await virtualEnclaveUpdateOmitDnsServers();
}

main().catch(console.error);
