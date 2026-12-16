// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { Recorder } from "@azure-tools/test-recorder";
import { delay, isLiveMode } from "@azure-tools/test-recorder";
import { getYieldedValue } from "@azure-tools/test-utils-vitest";
import { isNodeLike } from "@azure/core-util";
import type {
  DataLakeServiceProperties,
  FileSystemItem,
  ServiceListFileSystemsSegmentResponse,
} from "../src/index.js";
import { DataLakeServiceClient } from "../src/index.js";
import {
  createAndStartRecorder,
  getDataLakeServiceClient,
  getSASConnectionStringFromEnvironment,
  getTokenDataLakeServiceClient,
  getGenericDataLakeServiceClient,
  getEncryptionScope,
  getUniqueName,
  configureStorageClient,
} from "./utils/index.js";
import { describe, it, assert, beforeEach, afterEach } from "vitest";

describe("DataLakeServiceClient", () => {
  let recorder: Recorder;

  beforeEach(async (ctx) => {
    recorder = await createAndStartRecorder(ctx);
  });

  afterEach(async () => {
    await recorder.stop();
  });

  it("SetProperties and GetProperties", async () => {
    const serviceClient = getDataLakeServiceClient(recorder);
    const previousProperties = await serviceClient.getProperties();

    let serviceProperties: DataLakeServiceProperties;

    // Need to determine serviceProperties's type before assigning.
    /* eslint-disable-next-line prefer-const */
    serviceProperties = {
      blobAnalyticsLogging: {
        deleteProperty: true,
        read: true,
        retentionPolicy: {
          days: 5,
          enabled: true,
        },
        version: "1.0",
        write: true,
      },
      minuteMetrics: {
        enabled: true,
        includeAPIs: true,
        retentionPolicy: {
          days: 4,
          enabled: true,
        },
        version: "1.0",
      },
      hourMetrics: {
        enabled: true,
        includeAPIs: true,
        retentionPolicy: {
          days: 3,
          enabled: true,
        },
        version: "1.0",
      },
      deleteRetentionPolicy: {
        days: 2,
        enabled: true,
      },
    };

    if (isNodeLike) {
      serviceProperties.cors = [
        {
          allowedHeaders: "*",
          allowedMethods: "GET",
          allowedOrigins: "example.com",
          exposedHeaders: "*",
          maxAgeInSeconds: 8888,
        },
      ];
    }

    await serviceClient.setProperties(serviceProperties);
    await delay(5 * 1000);

    let properties = await serviceClient.getProperties();
    if (isNodeLike) {
      assert.deepStrictEqual(serviceProperties.cors, properties.cors);
    }
    assert.deepStrictEqual(serviceProperties.blobAnalyticsLogging, properties.blobAnalyticsLogging);
    assert.deepStrictEqual(serviceProperties.hourMetrics, properties.hourMetrics);
    assert.deepStrictEqual(serviceProperties.minuteMetrics, properties.minuteMetrics);
    assert.deepStrictEqual(
      serviceProperties.deleteRetentionPolicy?.days,
      properties.deleteRetentionPolicy?.days,
    );
    assert.deepStrictEqual(
      serviceProperties.deleteRetentionPolicy?.enabled,
      properties.deleteRetentionPolicy?.enabled,
    );

    // Cleanup
    await serviceClient.setProperties(previousProperties);
    await delay(5 * 1000);

    properties = await serviceClient.getProperties();
    assert.deepStrictEqual(previousProperties.cors, properties.cors);
    assert.deepStrictEqual(
      previousProperties.blobAnalyticsLogging,
      properties.blobAnalyticsLogging,
    );
    assert.deepStrictEqual(previousProperties.hourMetrics, properties.hourMetrics);
    assert.deepStrictEqual(previousProperties.minuteMetrics, properties.minuteMetrics);
    assert.deepStrictEqual(
      previousProperties.deleteRetentionPolicy?.days,
      properties.deleteRetentionPolicy?.days,
    );
    assert.deepStrictEqual(
      previousProperties.deleteRetentionPolicy?.enabled,
      properties.deleteRetentionPolicy?.enabled,
    );
  });

  it("ListFileSystems with default parameters", async () => {
    const serviceClient = getDataLakeServiceClient(recorder);
    const result = (await serviceClient.listFileSystems().byPage().next())
      .value as ServiceListFileSystemsSegmentResponse;
    assert.isDefined(result.requestId);
    assert.isAbove(result.requestId!.length, 0);
    assert.isDefined(result.version);
    assert.isAbove(result.version!.length, 0);
    assert.isDefined(result.clientRequestId);
    assert.isAbove(result.clientRequestId!.length, 0);

    assert.isAbove(result.serviceEndpoint.length, 0);
    assert.isAtLeast(result.fileSystemItems.length, 0);

    if (result.fileSystemItems.length > 0) {
      const filesystem = result.fileSystemItems[0];
      assert.isAbove(filesystem.name.length, 0);
      assert.isAbove(filesystem.properties.etag.length, 0);
      assert.isDefined(filesystem.properties.lastModified);
    }
  });

  it("ListFileSystems - returns file system encryption scope info", async (ctx) => {
    let encryptionScopeName: string | undefined;
    try {
      encryptionScopeName = getEncryptionScope();
    } catch {
      ctx.skip();
    }
    const serviceClient = getDataLakeServiceClient(recorder);

    const fileSystemName = recorder.variable("filesystem", getUniqueName("filesystem"));
    const cClient = serviceClient.getFileSystemClient(fileSystemName);
    await cClient.create({
      fileSystemEncryptionScope: {
        defaultEncryptionScope: encryptionScopeName,
        preventEncryptionScopeOverride: true,
      },
    });

    const result = (await serviceClient.listFileSystems().byPage().next()).value;
    assert.isAtLeast(result.fileSystemItems.length, 0);

    let foundTheOne = false;
    result.fileSystemItems.forEach((element: FileSystemItem) => {
      if (element.name === fileSystemName) {
        foundTheOne = true;
        assert.equal(element.properties.defaultEncryptionScope, encryptionScopeName);
      }
    });

    assert.isTrue(foundTheOne, "Should have found the created file system");
    await cClient.delete();
  });

  it("ListFileSystems - PagedAsyncIterableIterator returns file system encryption scope info", async (ctx) => {
    let encryptionScopeName: string | undefined;
    try {
      encryptionScopeName = getEncryptionScope();
    } catch {
      ctx.skip();
    }
    const serviceClient = getDataLakeServiceClient(recorder);

    const fileSystemName = recorder.variable("filesystem", getUniqueName("filesystem"));
    const cClient = serviceClient.getFileSystemClient(fileSystemName);
    await cClient.create({
      fileSystemEncryptionScope: {
        defaultEncryptionScope: encryptionScopeName,
        preventEncryptionScopeOverride: true,
      },
    });

    let foundTheOne = false;

    for await (const filesystem of serviceClient.listFileSystems()) {
      if (filesystem.name === fileSystemName) {
        foundTheOne = true;
        assert.equal(filesystem.properties.defaultEncryptionScope, encryptionScopeName);
      }
    }

    assert.isTrue(foundTheOne, "Should have found the created file system");
    await cClient.delete();
  });

  it("ListFileSystems with default parameters - null prefix shouldn't throw error", async () => {
    const serviceClient = getDataLakeServiceClient(recorder);
    const result = (await serviceClient.listFileSystems({ prefix: "" }).byPage().next()).value;

    assert.isAtLeast(result.fileSystemItems.length, 0);

    if (result.fileSystemItems.length > 0) {
      const filesystem = result.fileSystemItems[0];
      assert.isAbove(filesystem.name.length, 0);
      assert.isAbove(filesystem.properties.etag.length, 0);
      assert.isDefined(filesystem.properties.lastModified);
    }
  });

  it("ListFileSystems with all parameters configured", async (ctx) => {
    // Skip browser mock test because of account name replacement issue with recorded requests
    if (!isNodeLike && !isLiveMode()) {
      ctx.skip();
    }

    const serviceClient = getDataLakeServiceClient(recorder);

    const fileSystemNamePrefix = recorder.variable("filesystem1", getUniqueName("filesystem1"));
    const fileSystemName1 = `${fileSystemNamePrefix}x1`;
    const fileSystemName2 = `${fileSystemNamePrefix}x2`;
    const fileSystemClient1 = serviceClient.getFileSystemClient(fileSystemName1);
    const fileSystemClient2 = serviceClient.getFileSystemClient(fileSystemName2);
    await fileSystemClient1.create({ metadata: { key: "val" } });
    await fileSystemClient2.create({ metadata: { key: "val" } });

    const result1 = (
      await serviceClient
        .listFileSystems({
          includeMetadata: true,
          prefix: fileSystemNamePrefix,
        })
        .byPage({ maxPageSize: 1 })
        .next()
    ).value as ServiceListFileSystemsSegmentResponse; // TODO: Why no intelligence?

    assert.isDefined(result1.continuationToken);
    assert.equal(result1.fileSystemItems.length, 1);
    assert.isTrue(result1.fileSystemItems[0].name.startsWith(fileSystemNamePrefix));
    assert.isAbove(result1.fileSystemItems[0].properties.etag.length, 0);
    assert.isDefined(result1.fileSystemItems[0].properties.lastModified);
    assert.isUndefined(result1.fileSystemItems[0].properties.leaseDuration);
    assert.isUndefined(result1.fileSystemItems[0].properties.publicAccess);
    assert.deepEqual(result1.fileSystemItems[0].properties.leaseState, "available");
    assert.deepEqual(result1.fileSystemItems[0].properties.leaseStatus, "unlocked");
    assert.deepEqual(result1.fileSystemItems[0].metadata!.key, "val");

    const result2 = (
      await serviceClient
        .listFileSystems({
          includeMetadata: true,
          prefix: fileSystemNamePrefix,
        })
        .byPage({ continuationToken: result1.continuationToken, maxPageSize: 1 })
        .next()
    ).value as ServiceListFileSystemsSegmentResponse;

    assert.equal(result2.continuationToken, "");
    assert.equal(result2.fileSystemItems.length, 1);
    assert.isTrue(result2.fileSystemItems[0].name.startsWith(fileSystemNamePrefix));
    assert.isAbove(result2.fileSystemItems[0].properties.etag.length, 0);
    assert.isDefined(result2.fileSystemItems[0].properties.lastModified);
    assert.isUndefined(result2.fileSystemItems[0].properties.leaseDuration);
    assert.isUndefined(result2.fileSystemItems[0].properties.publicAccess);
    assert.deepEqual(result2.fileSystemItems[0].properties.leaseState, "available");
    assert.deepEqual(result2.fileSystemItems[0].properties.leaseStatus, "unlocked");
    assert.deepEqual(result2.fileSystemItems[0].metadata!.key, "val");

    await fileSystemClient1.deleteIfExists();
    await fileSystemClient2.deleteIfExists();
  });

  it("Verify PagedAsyncIterableIterator for ListFileSystems", async () => {
    const fileSystemClients = [];
    const serviceClient = getDataLakeServiceClient(recorder);

    const fileSystemNamePrefix = recorder.variable("filesystem2", getUniqueName("filesystem2"));

    for (let i = 0; i < 4; i++) {
      const fileSystemName = `${fileSystemNamePrefix}x${i}`;
      const fileSystemClient = serviceClient.getFileSystemClient(fileSystemName);
      await fileSystemClient.create({ metadata: { key: "val" } });
      fileSystemClients.push(fileSystemClient);
    }

    for await (const filesystem of serviceClient.listFileSystems({
      includeMetadata: true,
      prefix: fileSystemNamePrefix,
    })) {
      assert.isTrue(filesystem.name.startsWith(fileSystemNamePrefix));
      assert.isAbove(filesystem.properties.etag.length, 0);
      assert.isDefined(filesystem.properties.lastModified);
      assert.isUndefined(filesystem.properties.leaseDuration);
      assert.isUndefined(filesystem.properties.publicAccess);
      assert.deepEqual(filesystem.properties.leaseState, "available");
      assert.deepEqual(filesystem.properties.leaseStatus, "unlocked");
      assert.deepEqual(filesystem.metadata!.key, "val");
    }

    for (const client of fileSystemClients) {
      await client.deleteIfExists();
    }
  });

  it("Verify PagedAsyncIterableIterator(generator .next() syntax) for ListFileSystems", async () => {
    const serviceClient = getDataLakeServiceClient(recorder);

    const fileSystemNamePrefix = recorder.variable("filesystem3", getUniqueName("filesystem3"));
    const fileSystemName1 = `${fileSystemNamePrefix}x1`;
    const fileSystemName2 = `${fileSystemNamePrefix}x2`;
    const fileSystemClient1 = serviceClient.getFileSystemClient(fileSystemName1);
    const fileSystemClient2 = serviceClient.getFileSystemClient(fileSystemName2);
    await fileSystemClient1.create({ metadata: { key: "val" } });
    await fileSystemClient2.create({ metadata: { key: "val" } });

    const iterator = serviceClient.listFileSystems({
      includeMetadata: true,
      prefix: fileSystemNamePrefix,
    });

    let fileSystemItem = getYieldedValue(await iterator.next());
    assert.isTrue(fileSystemItem.name.startsWith(fileSystemNamePrefix));
    assert.isAbove(fileSystemItem.properties.etag.length, 0);
    assert.isDefined(fileSystemItem.properties.lastModified);
    assert.isUndefined(fileSystemItem.properties.leaseDuration);
    assert.isUndefined(fileSystemItem.properties.publicAccess);
    assert.deepEqual(fileSystemItem.properties.leaseState, "available");
    assert.deepEqual(fileSystemItem.properties.leaseStatus, "unlocked");
    assert.deepEqual(fileSystemItem.metadata!.key, "val");

    fileSystemItem = getYieldedValue(await iterator.next());
    assert.isTrue(fileSystemItem.name.startsWith(fileSystemNamePrefix));
    assert.isAbove(fileSystemItem.properties.etag.length, 0);
    assert.isDefined(fileSystemItem.properties.lastModified);
    assert.isUndefined(fileSystemItem.properties.leaseDuration);
    assert.isUndefined(fileSystemItem.properties.publicAccess);
    assert.deepEqual(fileSystemItem.properties.leaseState, "available");
    assert.deepEqual(fileSystemItem.properties.leaseStatus, "unlocked");
    assert.deepEqual(fileSystemItem.metadata!.key, "val");

    await fileSystemClient1.deleteIfExists();
    await fileSystemClient2.deleteIfExists();
  });

  it("Verify PagedAsyncIterableIterator(byPage()) for ListFileSystems", async (ctx) => {
    // Skip browser mock test because of account name replacement issue with recorded requests
    if (!isNodeLike && !isLiveMode()) {
      ctx.skip();
    }

    const fileSystemClients = [];
    const serviceClient = getDataLakeServiceClient(recorder);

    const fileSystemNamePrefix = recorder.variable("filesystem4", getUniqueName("filesystem4"));

    for (let i = 0; i < 4; i++) {
      const fileSystemName = `${fileSystemNamePrefix}x${i}`;
      const fileSystemClient = serviceClient.getFileSystemClient(fileSystemName);
      await fileSystemClient.create({ metadata: { key: "val" } });
      fileSystemClients.push(fileSystemClient);
    }

    for await (const response of serviceClient
      .listFileSystems({
        includeMetadata: true,
        prefix: fileSystemNamePrefix,
      })
      .byPage({ maxPageSize: 2 })) {
      for (const filesystem of response.fileSystemItems) {
        assert.isTrue(filesystem.name.startsWith(fileSystemNamePrefix));
        assert.isAbove(filesystem.properties.etag.length, 0);
        assert.isDefined(filesystem.properties.lastModified);
        assert.isUndefined(filesystem.properties.leaseDuration);
        assert.isUndefined(filesystem.properties.publicAccess);
        assert.deepEqual(filesystem.properties.leaseState, "available");
        assert.deepEqual(filesystem.properties.leaseStatus, "unlocked");
        assert.deepEqual(filesystem.metadata!.key, "val");
      }
    }

    for (const client of fileSystemClients) {
      await client.deleteIfExists();
    }
  });

  it("Verify PagedAsyncIterableIterator(byPage() - continuationToken) for ListFileSystems", async (ctx) => {
    // Skip browser mock test because of account name replacement issue with recorded requests
    if (!isNodeLike && !isLiveMode()) {
      ctx.skip();
    }

    const fileSystemClients = [];
    const serviceClient = getDataLakeServiceClient(recorder);

    const fileSystemNamePrefix = recorder.variable("filesystem5", getUniqueName("filesystem5"));

    for (let i = 0; i < 4; i++) {
      const fileSystemName = `${fileSystemNamePrefix}x${i}`;
      const fileSystemClient = serviceClient.getFileSystemClient(fileSystemName);
      await fileSystemClient.create({ metadata: { key: "val" } });
      fileSystemClients.push(fileSystemClient);
    }

    let iter = serviceClient
      .listFileSystems({
        includeMetadata: true,
        prefix: fileSystemNamePrefix,
      })
      .byPage({ maxPageSize: 2 });
    let response = (await iter.next()).value;
    for (const filesystem of response.fileSystemItems) {
      assert.isTrue(filesystem.name.startsWith(fileSystemNamePrefix));
      assert.isAbove(filesystem.properties.etag.length, 0);
      assert.isDefined(filesystem.properties.lastModified);
      assert.isUndefined(filesystem.properties.leaseDuration);
      assert.isUndefined(filesystem.properties.publicAccess);
      assert.deepEqual(filesystem.properties.leaseState, "available");
      assert.deepEqual(filesystem.properties.leaseStatus, "unlocked");
      assert.deepEqual(filesystem.metadata!.key, "val");
    }
    // Gets next marker
    const marker = response.continuationToken;
    // Passing next marker as continuationToken
    iter = serviceClient
      .listFileSystems({
        includeMetadata: true,
        prefix: fileSystemNamePrefix,
      })
      .byPage({ continuationToken: marker, maxPageSize: 2 });
    response = (await iter.next()).value;
    // Gets 2 containers
    for (const filesystem of response.fileSystemItems) {
      assert.isTrue(filesystem.name.startsWith(fileSystemNamePrefix));
      assert.isAbove(filesystem.properties.etag.length, 0);
      assert.isDefined(filesystem.properties.lastModified);
      assert.isUndefined(filesystem.properties.leaseDuration);
      assert.isUndefined(filesystem.properties.publicAccess);
      assert.deepEqual(filesystem.properties.leaseState, "available");
      assert.deepEqual(filesystem.properties.leaseStatus, "unlocked");
      assert.deepEqual(filesystem.metadata!.key, "val");
    }

    for (const client of fileSystemClients) {
      await client.deleteIfExists();
    }
  });

  // it("createFileSystem and deleteFileSystem", async () => {
  //   const serviceClient = getDataLakeServiceClient(recorder);
  //   const fileSystemName = recorder.variable("filesystem6", getUniqueName("filesystem6"));;
  //   const access = "filesystem";
  //   const metadata = { key: "value" };

  //   const { fileSystemClient } = await serviceClient.createFileSystem(fileSystemName, {
  //     access,
  //     metadata
  //   });
  //   const result = await fileSystemClient.getProperties();
  //   assert.deepEqual(result.blobPublicAccess, access);
  //   assert.deepEqual(result.metadata, metadata);

  //   await serviceClient.deleteFileSystem(fileSystemName);
  //   try {
  //     await fileSystemClient.getProperties();
  //     assert.fail(
  //       "Expecting an error in getting properties from a deleted block blob but didn't get one."
  //     );
  //   } catch (error) {
  //     assert.strictEqual(error.statusCode as number, 404);
  //   }
  // });

  it("getUserDelegationKey should work", async (ctx) => {
    // Try to get serviceURL object with TokenCredential
    // when DFS_ACCOUNT_TOKEN environment variable is set
    let serviceURLWithToken: DataLakeServiceClient | undefined;
    try {
      serviceURLWithToken = getTokenDataLakeServiceClient(recorder);
    } catch {
      ctx.skip();
    }

    // Requires bearer token for this case which cannot be generated in the runtime
    // Make sure this case passed in sanity test
    if (serviceURLWithToken === undefined) {
      ctx.skip();
    }

    const now = new Date(recorder.variable("now", new Date().toISOString()));
    now.setHours(now.getHours() + 1);
    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);
    const response = await serviceURLWithToken!.getUserDelegationKey(now, tmr);
    assert.notDeepEqual(response.value, undefined);
    assert.notDeepEqual(response.signedVersion, undefined);
    assert.notDeepEqual(response.signedTenantId, undefined);
    assert.notDeepEqual(response.signedStartsOn, undefined);
    assert.notDeepEqual(response.signedService, undefined);
    assert.notDeepEqual(response.signedObjectId, undefined);
    assert.notDeepEqual(response.signedExpiresOn, undefined);
  });

  it("can be created from SASConnString", async () => {
    const newClient = DataLakeServiceClient.fromConnectionString(
      getSASConnectionStringFromEnvironment(),
      {
        retryOptions: {
          maxTries: 1,
        },
      },
    );
    configureStorageClient(recorder, newClient);

    const listIter = newClient.listFileSystems();
    await listIter.next();
    assert.include(newClient.url, "dfs");
  });

  it("renameFileSystem should work", async (ctx) => {
    // Turn on this case when the Container Rename feature is ready in the service side.
    ctx.skip();

    const serviceClient = getDataLakeServiceClient(recorder);
    const fileSystemName = recorder.variable("filesystem", getUniqueName("filesystem"));
    const fileSystemClient = serviceClient.getFileSystemClient(fileSystemName);
    await fileSystemClient.create();

    const newFileSystemName = recorder.variable("newfilesystem", getUniqueName("newfilesystem"));
    // const renameRes = await serviceClient.renameFileSystem(fileSystemName, newFileSystemName);
    // @ts-expect-error does not exist
    const renameRes = await serviceClient["renameFileSystem"](fileSystemName, newFileSystemName);

    const newFileSystemClient = serviceClient.getFileSystemClient(newFileSystemName);
    assert.deepStrictEqual(newFileSystemClient, renameRes.fileSystemClient);
    await newFileSystemClient.getProperties();

    await newFileSystemClient.delete();
  });

  it("renameFileSystem should work with source lease", async (ctx) => {
    // Turn on this case when the Container Rename feature is ready in the service side.
    ctx.skip();

    const serviceClient = getDataLakeServiceClient(recorder);
    const fileSystemName = recorder.variable("filesystem", getUniqueName("filesystem"));
    const fileSystemClient = serviceClient.getFileSystemClient(fileSystemName);
    await fileSystemClient.create();

    const leaseClient = fileSystemClient.getDataLakeLeaseClient();
    await leaseClient.acquireLease(-1);

    const newFileSystemName = recorder.variable("newfilesystem", getUniqueName("newfilesystem"));
    // const renameRes = await serviceClient.renameFileSystem(fileSystemName, newFileSystemName, {
    // @ts-expect-error does not exist
    const renameRes = await serviceClient["renameFileSystem"](fileSystemName, newFileSystemName, {
      sourceCondition: { leaseId: leaseClient.leaseId },
    });

    const newFileSystemClient = serviceClient.getFileSystemClient(newFileSystemName);
    assert.deepStrictEqual(newFileSystemClient, renameRes.fileSystemClient);
    await newFileSystemClient.getProperties();

    await newFileSystemClient.deleteIfExists();
  });

  it("undelete and list deleted file system should work", async (ctx) => {
    let serviceClient: DataLakeServiceClient;
    try {
      serviceClient = getGenericDataLakeServiceClient(recorder, "DFS_SOFT_DELETE_");
    } catch (err: any) {
      ctx.skip();
      return;
    }

    const fileSystemName = recorder.variable("filesystem", getUniqueName("filesystem"));
    const fileSystemClient = serviceClient.getFileSystemClient(fileSystemName);
    await fileSystemClient.create();

    const metadata = { a: "a" };
    await fileSystemClient.setMetadata(metadata);

    await fileSystemClient.delete();
    await delay(30 * 1000);

    let listed = false;
    for await (const fileSystemItem of serviceClient.listFileSystems({
      includeDeleted: true,
      includeMetadata: true,
    })) {
      if (fileSystemItem.deleted && fileSystemItem.name === fileSystemName) {
        listed = true;
        // verify list container response
        assert.isDefined(fileSystemItem.versionId);
        assert.isDefined(fileSystemItem.deleted);
        assert.isDefined(fileSystemItem.properties.deletedOn);
        assert.isDefined(fileSystemItem.properties.remainingRetentionDays);
        assert.deepStrictEqual(fileSystemItem.metadata, metadata);

        const restoreRes = await serviceClient.undeleteFileSystem(
          fileSystemName,
          fileSystemItem.versionId!,
        );
        assert.equal(restoreRes.fileSystemClient.name, fileSystemName);
        await restoreRes.fileSystemClient.delete();
        break;
      }
    }
    assert.isTrue(listed);
  });

  it("ListFileSystems returns hasBlobLevelImmutableStorage", async () => {
    const serviceClient = getDataLakeServiceClient(recorder);
    const fileSystemName = recorder.variable("filesystem", getUniqueName("filesystem"));
    const fileSystemClient = serviceClient.getFileSystemClient(fileSystemName);
    await fileSystemClient.create();

    try {
      let found = false;
      for await (const fileSystemItem of serviceClient.listFileSystems({
        prefix: fileSystemName,
      })) {
        if (fileSystemItem.name === fileSystemName) {
          found = true;
          assert.strictEqual(fileSystemItem.properties.hasBlobLevelImmutableStorage, false);
          assert.notProperty(fileSystemItem.properties, "isBlobLevelImmutableStorageEnabled");
        }
      }
      assert.isTrue(found);

      const page = (await serviceClient.listFileSystems({ prefix: fileSystemName }).byPage().next())
        .value as ServiceListFileSystemsSegmentResponse;
      const item = page.fileSystemItems.find((fs) => fs.name === fileSystemName);
      assert.isDefined(item);
      assert.strictEqual(item!.properties.hasBlobLevelImmutableStorage, false);
      assert.notProperty(item!.properties, "isBlobLevelImmutableStorageEnabled");
    } finally {
      await fileSystemClient.deleteIfExists();
    }
  });
});
