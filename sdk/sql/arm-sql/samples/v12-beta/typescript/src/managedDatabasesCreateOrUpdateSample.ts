// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { SqlManagementClient } from "@azure/arm-sql";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to creates a new database or updates an existing database.
 *
 * @summary creates a new database or updates an existing database.
 * x-ms-original-file: 2026-11-01-preview/CreateManagedDatabaseLedger.json
 */
async function createsANewManagedDatabaseWithLedgerOn(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-1111-2222-3333-444444444444";
  const client = new SqlManagementClient(credential, subscriptionId);
  const result = await client.managedDatabases.createOrUpdate(
    "Default-SQL-SouthEastAsia",
    "managedInstance",
    "managedDatabase",
    { location: "southeastasia", isLedgerOn: true },
  );
  console.log(result);
}

/**
 * This sample demonstrates how to creates a new database or updates an existing database.
 *
 * @summary creates a new database or updates an existing database.
 * x-ms-original-file: 2026-11-01-preview/ManagedDatabaseCreateCrossSubscriptionPointInTimeRestore.json
 */
async function createsANewManagedDatabaseUsingCrossSubscriptionPointInTimeRestore(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-1111-2222-3333-444444444444";
  const client = new SqlManagementClient(credential, subscriptionId);
  const result = await client.managedDatabases.createOrUpdate(
    "Default-SQL-SouthEastAsia",
    "managedInstance",
    "managedDatabase",
    {
      location: "southeastasia",
      createMode: "PointInTimeRestore",
      crossSubscriptionSourceDatabaseId:
        "/subscriptions/11111111-2222-3333-4444-555555555555/resourceGroups/Default-SQL-SouthEastAsia/providers/Microsoft.Sql/managedInstances/testsvr2/databases/testdb",
      crossSubscriptionTargetManagedInstanceId:
        "/subscriptions/00000000-1111-2222-3333-444444444444/resourceGroups/Default-SQL-SouthEastAsia/providers/Microsoft.Sql/managedInstances/testsvr",
      restorePointInTime: new Date("2017-07-14T05:35:31.503Z"),
    },
  );
  console.log(result);
}

/**
 * This sample demonstrates how to creates a new database or updates an existing database.
 *
 * @summary creates a new database or updates an existing database.
 * x-ms-original-file: 2026-11-01-preview/ManagedDatabaseCreateMax.json
 */
async function createsANewManagedDatabaseWithMaximalProperties(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-1111-2222-3333-444444444444";
  const client = new SqlManagementClient(credential, subscriptionId);
  const result = await client.managedDatabases.createOrUpdate(
    "Default-SQL-SouthEastAsia",
    "managedInstance",
    "managedDatabase",
    { location: "southeastasia", tags: { tagKey1: "TagValue1" } },
  );
  console.log(result);
}

/**
 * This sample demonstrates how to creates a new database or updates an existing database.
 *
 * @summary creates a new database or updates an existing database.
 * x-ms-original-file: 2026-11-01-preview/ManagedDatabaseCreateMin.json
 */
async function createsANewManagedDatabaseWithMinimalProperties(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-1111-2222-3333-444444444444";
  const client = new SqlManagementClient(credential, subscriptionId);
  const result = await client.managedDatabases.createOrUpdate(
    "Default-SQL-SouthEastAsia",
    "managedInstance",
    "managedDatabase",
    { location: "southeastasia" },
  );
  console.log(result);
}

/**
 * This sample demonstrates how to creates a new database or updates an existing database.
 *
 * @summary creates a new database or updates an existing database.
 * x-ms-original-file: 2026-11-01-preview/ManagedDatabaseCreatePointInTimeRestore.json
 */
async function createsANewManagedDatabaseUsingPointInTimeRestore(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-1111-2222-3333-444444444444";
  const client = new SqlManagementClient(credential, subscriptionId);
  const result = await client.managedDatabases.createOrUpdate(
    "Default-SQL-SouthEastAsia",
    "managedInstance",
    "managedDatabase",
    {
      location: "southeastasia",
      createMode: "PointInTimeRestore",
      restorePointInTime: new Date("2017-07-14T05:35:31.503Z"),
      sourceDatabaseId:
        "/subscriptions/00000000-1111-2222-3333-444444444444/resourceGroups/Default-SQL-SouthEastAsia/providers/Microsoft.Sql/managedInstances/testsvr/databases/testdb",
    },
  );
  console.log(result);
}

/**
 * This sample demonstrates how to creates a new database or updates an existing database.
 *
 * @summary creates a new database or updates an existing database.
 * x-ms-original-file: 2026-11-01-preview/ManagedDatabaseCreatePointInTimeRestoreFromDroppedManagedInstance.json
 */
async function createsANewManagedDatabaseUsingPointInTimeRestoreFromADroppedManagedInstance(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-1111-2222-3333-444444444444";
  const client = new SqlManagementClient(credential, subscriptionId);
  const result = await client.managedDatabases.createOrUpdate(
    "target-rg",
    "target-mi",
    "restored-database",
    {
      location: "eastus",
      createMode: "PointInTimeRestore",
      restorableDroppedDatabaseId:
        "/subscriptions/00000000-1111-2222-3333-444444444444/providers/Microsoft.Sql/locations/eastus/restorableDroppedManagedInstances/dropped-mi,134300610000000000/restorableDroppedManagedDatabases/source-database,134300607000000000",
      restorePointInTime: new Date("2026-08-01T12:20:00Z"),
    },
  );
  console.log(result);
}

/**
 * This sample demonstrates how to creates a new database or updates an existing database.
 *
 * @summary creates a new database or updates an existing database.
 * x-ms-original-file: 2026-11-01-preview/ManagedDatabaseCreateRecovery.json
 */
async function createsANewManagedDatabaseFromRestoringAGeoReplicatedBackup(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-1111-2222-3333-444444444444";
  const client = new SqlManagementClient(credential, subscriptionId);
  const result = await client.managedDatabases.createOrUpdate(
    "Default-SQL-SouthEastAsia",
    "server1",
    "testdb_recovered",
    {
      location: "southeastasia",
      createMode: "Recovery",
      recoverableDatabaseId:
        "/subscriptions/11111111-2222-3333-4444-555555555555/resourceGroups/Default-SQL-WestEurope/providers/Microsoft.Sql/managedInstances/testsvr/recoverableDatabases/testdb",
    },
  );
  console.log(result);
}

/**
 * This sample demonstrates how to creates a new database or updates an existing database.
 *
 * @summary creates a new database or updates an existing database.
 * x-ms-original-file: 2026-11-01-preview/ManagedDatabaseCreateRestoreExternalBackup.json
 */
async function createsANewManagedDatabaseByRestoringFromAnExternalBackup(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-1111-2222-3333-444444444444";
  const client = new SqlManagementClient(credential, subscriptionId);
  const result = await client.managedDatabases.createOrUpdate(
    "Default-SQL-SouthEastAsia",
    "managedInstance",
    "managedDatabase",
    {
      location: "southeastasia",
      autoCompleteRestore: true,
      collation: "SQL_Latin1_General_CP1_CI_AS",
      createMode: "RestoreExternalBackup",
      lastBackupName: "last_backup_name",
      storageContainerSasToken: "sv=2015-12-11&sr=c&sp=rl&sig=1234",
      storageContainerUri: "https://myaccountname.blob.core.windows.net/backups",
    },
  );
  console.log(result);
}

/**
 * This sample demonstrates how to creates a new database or updates an existing database.
 *
 * @summary creates a new database or updates an existing database.
 * x-ms-original-file: 2026-11-01-preview/ManagedDatabaseCreateRestoreExternalBackupManagedIdentity.json
 */
async function createsANewManagedDatabaseByRestoringFromAnExternalBackupUsingManagedIdentity(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-1111-2222-3333-444444444444";
  const client = new SqlManagementClient(credential, subscriptionId);
  const result = await client.managedDatabases.createOrUpdate(
    "Default-SQL-SouthEastAsia",
    "managedInstance",
    "managedDatabase",
    {
      location: "southeastasia",
      autoCompleteRestore: true,
      collation: "SQL_Latin1_General_CP1_CI_AS",
      createMode: "RestoreExternalBackup",
      lastBackupName: "last_backup_name",
      storageContainerIdentity: "ManagedIdentity",
      storageContainerUri: "https://myaccountname.blob.core.windows.net/backups",
    },
  );
  console.log(result);
}

/**
 * This sample demonstrates how to creates a new database or updates an existing database.
 *
 * @summary creates a new database or updates an existing database.
 * x-ms-original-file: 2026-11-01-preview/ManagedDatabaseCreateRestoreLtrBackup.json
 */
async function createsANewManagedDatabaseFromRestoringALongTermRetentionBackup(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-1111-2222-3333-444444444444";
  const client = new SqlManagementClient(credential, subscriptionId);
  const result = await client.managedDatabases.createOrUpdate(
    "Default-SQL-EastAsia",
    "managedInstance",
    "managedDatabase",
    {
      location: "EastAsia",
      createMode: "RestoreLongTermRetentionBackup",
      longTermRetentionBackupResourceId:
        "/subscriptions/00000000-1111-2222-3333-444444444444/resourceGroups/Default-SQL-EastAsia/providers/Microsoft.Sql/locations/EastAsia/longTermRetentionManagedInstances/managedInstance/longTermRetentionDatabases/managedDatabase/longTermRetentionManagedInstanceBackups/66349b17-1afa-47af-af39-82d2118bbab8;134269634640000000;Hot",
    },
  );
  console.log(result);
}

async function main(): Promise<void> {
  await createsANewManagedDatabaseWithLedgerOn();
  await createsANewManagedDatabaseUsingCrossSubscriptionPointInTimeRestore();
  await createsANewManagedDatabaseWithMaximalProperties();
  await createsANewManagedDatabaseWithMinimalProperties();
  await createsANewManagedDatabaseUsingPointInTimeRestore();
  await createsANewManagedDatabaseUsingPointInTimeRestoreFromADroppedManagedInstance();
  await createsANewManagedDatabaseFromRestoringAGeoReplicatedBackup();
  await createsANewManagedDatabaseByRestoringFromAnExternalBackup();
  await createsANewManagedDatabaseByRestoringFromAnExternalBackupUsingManagedIdentity();
  await createsANewManagedDatabaseFromRestoringALongTermRetentionBackup();
}

main().catch(console.error);
