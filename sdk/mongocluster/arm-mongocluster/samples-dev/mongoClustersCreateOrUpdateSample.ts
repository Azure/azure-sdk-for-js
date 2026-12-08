// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { MongoClusterManagementClient } from "@azure/arm-mongocluster";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to create or update a DocumentDB cluster. Update overwrites all properties for the resource. To only modify some of the properties, use PATCH.
 *
 * @summary create or update a DocumentDB cluster. Update overwrites all properties for the resource. To only modify some of the properties, use PATCH.
 * x-ms-original-file: 2026-10-15-preview/MongoClusters_Create.json
 */
async function createsADocumentDBClusterWithDefaultPremiumSSDv2StorageAndStringValuedTags(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "ffffffff-ffff-ffff-ffff-ffffffffffff";
  const client = new MongoClusterManagementClient(credential, subscriptionId);
  const result = await client.mongoClusters.createOrUpdate("TestResourceGroup", "myMongoCluster", {
    location: "westus2",
    tags: { environment: "production", costCenter: "1234" },
    properties: {
      administrator: { userName: "mongoAdmin", password: "********" },
      authConfig: { allowedModes: ["NativeAuth"] },
      serverVersion: "5.0",
      storage: { sizeGb: 128 },
      compute: { tier: "M30" },
      sharding: { shardCount: 1 },
      highAvailability: { targetMode: "ZoneRedundantPreferred" },
    },
  });
  console.log(result);
}

/**
 * This sample demonstrates how to create or update a DocumentDB cluster. Update overwrites all properties for the resource. To only modify some of the properties, use PATCH.
 *
 * @summary create or update a DocumentDB cluster. Update overwrites all properties for the resource. To only modify some of the properties, use PATCH.
 * x-ms-original-file: 2026-10-15-preview/MongoClusters_CreateGeoReplica.json
 */
async function createsAReplicaDocumentDBClusterResourceFromASourceResource(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "ffffffff-ffff-ffff-ffff-ffffffffffff";
  const client = new MongoClusterManagementClient(credential, subscriptionId);
  const result = await client.mongoClusters.createOrUpdate(
    "TestResourceGroup",
    "myReplicaMongoCluster",
    {
      location: "centralus",
      properties: {
        createMode: "GeoReplica",
        replicaParameters: {
          sourceResourceId:
            "/subscriptions/ffffffff-ffff-ffff-ffff-ffffffffffff/resourceGroups/TestResourceGroup/providers/Microsoft.DocumentDB/mongoClusters/mySourceMongoCluster",
          sourceLocation: "eastus",
        },
        storage: { type: "PremiumSSDv2" },
      },
    },
  );
  console.log(result);
}

/**
 * This sample demonstrates how to create or update a DocumentDB cluster. Update overwrites all properties for the resource. To only modify some of the properties, use PATCH.
 *
 * @summary create or update a DocumentDB cluster. Update overwrites all properties for the resource. To only modify some of the properties, use PATCH.
 * x-ms-original-file: 2026-10-15-preview/MongoClusters_CreateGeoReplica_CMK.json
 */
async function createsAReplicaDocumentDBClusterResourceWithCustomerManagedKeyEncryptionFromASourceResource(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "ffffffff-ffff-ffff-ffff-ffffffffffff";
  const client = new MongoClusterManagementClient(credential, subscriptionId);
  const result = await client.mongoClusters.createOrUpdate(
    "TestResourceGroup",
    "myReplicaMongoCluster",
    {
      identity: {
        type: "UserAssigned",
        userAssignedIdentities: {
          "/subscriptions/ffffffff-ffff-ffff-ffff-ffffffffffff/resourceGroups/TestResourceGroup/providers/Microsoft.ManagedIdentity/userAssignedIdentities/myidentity":
            {},
        },
      },
      location: "centralus",
      properties: {
        createMode: "GeoReplica",
        replicaParameters: {
          sourceResourceId:
            "/subscriptions/ffffffff-ffff-ffff-ffff-ffffffffffff/resourceGroups/TestResourceGroup/providers/Microsoft.DocumentDB/mongoClusters/mySourceMongoCluster",
          sourceLocation: "eastus",
        },
        encryption: {
          customerManagedKeyEncryption: {
            keyEncryptionKeyIdentity: {
              identityType: "UserAssignedIdentity",
              userAssignedIdentityResourceId:
                "/subscriptions/ffffffff-ffff-ffff-ffff-ffffffffffff/resourceGroups/TestResourceGroup/providers/Microsoft.ManagedIdentity/userAssignedIdentities/myidentity",
            },
            keyEncryptionKeyUrl: "https://myVault.vault.azure.net/keys/myKey",
          },
        },
      },
    },
  );
  console.log(result);
}

/**
 * This sample demonstrates how to create or update a DocumentDB cluster. Update overwrites all properties for the resource. To only modify some of the properties, use PATCH.
 *
 * @summary create or update a DocumentDB cluster. Update overwrites all properties for the resource. To only modify some of the properties, use PATCH.
 * x-ms-original-file: 2026-10-15-preview/MongoClusters_CreatePITR.json
 */
async function createsADocumentDBClusterResourceFromAPointInTimeRestore(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "ffffffff-ffff-ffff-ffff-ffffffffffff";
  const client = new MongoClusterManagementClient(credential, subscriptionId);
  const result = await client.mongoClusters.createOrUpdate("TestResourceGroup", "myMongoCluster", {
    location: "westus2",
    properties: {
      createMode: "PointInTimeRestore",
      administrator: { userName: "mongoAdmin", password: "********" },
      restoreParameters: {
        pointInTimeUTC: new Date("2023-01-13T20:07:35Z"),
        sourceResourceId:
          "/subscriptions/ffffffff-ffff-ffff-ffff-ffffffffffff/resourceGroups/TestResourceGroup/providers/Microsoft.DocumentDB/mongoClusters/myOtherMongoCluster",
      },
    },
  });
  console.log(result);
}

/**
 * This sample demonstrates how to create or update a DocumentDB cluster. Update overwrites all properties for the resource. To only modify some of the properties, use PATCH.
 *
 * @summary create or update a DocumentDB cluster. Update overwrites all properties for the resource. To only modify some of the properties, use PATCH.
 * x-ms-original-file: 2026-10-15-preview/MongoClusters_CreatePITR_CMK.json
 */
async function createsADocumentDBClusterResourceWithCustomerManagedKeyEncryptionFromAPointInTimeRestore(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "ffffffff-ffff-ffff-ffff-ffffffffffff";
  const client = new MongoClusterManagementClient(credential, subscriptionId);
  const result = await client.mongoClusters.createOrUpdate("TestResourceGroup", "myMongoCluster", {
    identity: {
      type: "UserAssigned",
      userAssignedIdentities: {
        "/subscriptions/ffffffff-ffff-ffff-ffff-ffffffffffff/resourceGroups/TestResourceGroup/providers/Microsoft.ManagedIdentity/userAssignedIdentities/myidentity":
          {},
      },
    },
    location: "westus2",
    properties: {
      createMode: "PointInTimeRestore",
      restoreParameters: {
        pointInTimeUTC: new Date("2023-01-13T20:07:35Z"),
        sourceResourceId:
          "/subscriptions/ffffffff-ffff-ffff-ffff-ffffffffffff/resourceGroups/TestResourceGroup/providers/Microsoft.DocumentDB/mongoClusters/myOtherMongoCluster",
      },
      encryption: {
        customerManagedKeyEncryption: {
          keyEncryptionKeyIdentity: {
            identityType: "UserAssignedIdentity",
            userAssignedIdentityResourceId:
              "/subscriptions/ffffffff-ffff-ffff-ffff-ffffffffffff/resourceGroups/TestResourceGroup/providers/Microsoft.ManagedIdentity/userAssignedIdentities/myidentity",
          },
          keyEncryptionKeyUrl: "https://myVault.vault.azure.net/keys/myKey",
        },
      },
    },
  });
  console.log(result);
}

/**
 * This sample demonstrates how to create or update a DocumentDB cluster. Update overwrites all properties for the resource. To only modify some of the properties, use PATCH.
 *
 * @summary create or update a DocumentDB cluster. Update overwrites all properties for the resource. To only modify some of the properties, use PATCH.
 * x-ms-original-file: 2026-10-15-preview/MongoClusters_CreatePITR_EntraAuth.json
 */
async function createsADocumentDBClusterResourceFromAPointInTimeRestoreWithMicrosoftEntraIDAuthenticationModeEnabled(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "ffffffff-ffff-ffff-ffff-ffffffffffff";
  const client = new MongoClusterManagementClient(credential, subscriptionId);
  const result = await client.mongoClusters.createOrUpdate("TestResourceGroup", "myMongoCluster", {
    location: "westus2",
    properties: {
      createMode: "PointInTimeRestore",
      authConfig: { allowedModes: ["MicrosoftEntraID"] },
      restoreParameters: {
        pointInTimeUTC: new Date("2023-01-13T20:07:35Z"),
        sourceResourceId:
          "/subscriptions/ffffffff-ffff-ffff-ffff-ffffffffffff/resourceGroups/TestResourceGroup/providers/Microsoft.DocumentDB/mongoClusters/myOtherMongoCluster",
      },
    },
  });
  console.log(result);
}

/**
 * This sample demonstrates how to create or update a DocumentDB cluster. Update overwrites all properties for the resource. To only modify some of the properties, use PATCH.
 *
 * @summary create or update a DocumentDB cluster. Update overwrites all properties for the resource. To only modify some of the properties, use PATCH.
 * x-ms-original-file: 2026-10-15-preview/MongoClusters_Create_CMK.json
 */
async function createsANewDocumentDBClusterResourceWithCustomerManagedKeyEncryption(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "ffffffff-ffff-ffff-ffff-ffffffffffff";
  const client = new MongoClusterManagementClient(credential, subscriptionId);
  const result = await client.mongoClusters.createOrUpdate("TestResourceGroup", "myMongoCluster", {
    identity: {
      type: "UserAssigned",
      userAssignedIdentities: {
        "/subscriptions/ffffffff-ffff-ffff-ffff-ffffffffffff/resourceGroups/TestResourceGroup/providers/Microsoft.ManagedIdentity/userAssignedIdentities/myidentity":
          {},
      },
    },
    location: "westus2",
    properties: {
      administrator: { userName: "mongoAdmin", password: "********" },
      storage: { sizeGb: 32 },
      compute: { tier: "M30" },
      sharding: { shardCount: 1 },
      highAvailability: { targetMode: "Disabled" },
      encryption: {
        customerManagedKeyEncryption: {
          keyEncryptionKeyIdentity: {
            identityType: "UserAssignedIdentity",
            userAssignedIdentityResourceId:
              "/subscriptions/ffffffff-ffff-ffff-ffff-ffffffffffff/resourceGroups/TestResourceGroup/providers/Microsoft.ManagedIdentity/userAssignedIdentities/myidentity",
          },
          keyEncryptionKeyUrl: "https://myVault.vault.azure.net/keys/myKey",
        },
      },
    },
  });
  console.log(result);
}

/**
 * This sample demonstrates how to create or update a DocumentDB cluster. Update overwrites all properties for the resource. To only modify some of the properties, use PATCH.
 *
 * @summary create or update a DocumentDB cluster. Update overwrites all properties for the resource. To only modify some of the properties, use PATCH.
 * x-ms-original-file: 2026-10-15-preview/MongoClusters_Create_SSDv2.json
 */
async function createsANewDocumentDBClusterResourceWithPremiumSSDv2Storage(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "ffffffff-ffff-ffff-ffff-ffffffffffff";
  const client = new MongoClusterManagementClient(credential, subscriptionId);
  const result = await client.mongoClusters.createOrUpdate("TestResourceGroup", "myMongoCluster", {
    location: "westus2",
    properties: {
      administrator: { userName: "mongoAdmin", password: "********" },
      authConfig: { allowedModes: ["NativeAuth"] },
      serverVersion: "5.0",
      storage: { sizeGb: 32, type: "PremiumSSDv2" },
      compute: { tier: "M30" },
      sharding: { shardCount: 1 },
      highAvailability: { targetMode: "ZoneRedundantPreferred" },
    },
  });
  console.log(result);
}

async function main(): Promise<void> {
  await createsADocumentDBClusterWithDefaultPremiumSSDv2StorageAndStringValuedTags();
  await createsAReplicaDocumentDBClusterResourceFromASourceResource();
  await createsAReplicaDocumentDBClusterResourceWithCustomerManagedKeyEncryptionFromASourceResource();
  await createsADocumentDBClusterResourceFromAPointInTimeRestore();
  await createsADocumentDBClusterResourceWithCustomerManagedKeyEncryptionFromAPointInTimeRestore();
  await createsADocumentDBClusterResourceFromAPointInTimeRestoreWithMicrosoftEntraIDAuthenticationModeEnabled();
  await createsANewDocumentDBClusterResourceWithCustomerManagedKeyEncryption();
  await createsANewDocumentDBClusterResourceWithPremiumSSDv2Storage();
}

main().catch(console.error);
