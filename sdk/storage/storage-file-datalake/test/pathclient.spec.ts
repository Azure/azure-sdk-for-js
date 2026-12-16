// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { isNodeLike } from "@azure/core-util";
import { createHttpHeaders } from "@azure/core-rest-pipeline";
import { toHttpHeadersLike } from "@azure/storage-common/compatibility";
import type { Recorder } from "@azure-tools/test-recorder";
import { isPlaybackMode, delay } from "@azure-tools/test-recorder";

import type {
  DataLakeDirectoryClient,
  DataLakeFileSystemClient,
  FileSetExpiryOptions,
  HttpOperationResponse,
  IHttpClient,
  WebResource,
} from "../src/index.js";
import { AnonymousCredential, DataLakeFileClient, newPipeline } from "../src/index.js";
import { toPermissionsString } from "../src/transforms.js";
import {
  bodyToString,
  createAndStartRecorder,
  getDataLakeServiceClient,
  getEncryptionScope,
  getUniqueName,
  sleep,
} from "./utils/index.js";
import { Test_CPK_INFO } from "./utils/fakeTestSecrets.js";
import { describe, it, assert, expect, vi, beforeEach, afterEach } from "vitest";
import { toSupportTracing } from "@azure-tools/test-utils-vitest";
import type { OperationOptions } from "@azure/core-client";

expect.extend({ toSupportTracing });

describe("DataLakePathClient", () => {
  let fileSystemName: string;
  let fileSystemClient: DataLakeFileSystemClient;
  let fileName: string;
  let fileClient: DataLakeFileClient;
  const content = "Hello World";

  let recorder: Recorder;

  beforeEach(async (ctx) => {
    recorder = await createAndStartRecorder(ctx);
    const serviceClient = getDataLakeServiceClient(recorder);
    fileSystemName = recorder.variable("filesystem", getUniqueName("filesystem"));
    fileSystemClient = serviceClient.getFileSystemClient(fileSystemName);
    await fileSystemClient.createIfNotExists();
    fileName = recorder.variable("file", getUniqueName("file"));
    fileClient = fileSystemClient.getFileClient(fileName);
    await fileClient.create();
    await fileClient.append(content, 0, content.length);
    await fileClient.flush(content.length);
  });

  afterEach(async () => {
    await fileSystemClient.deleteIfExists();
    await recorder.stop();
  });

  it("DataLakeFileClient getSystemProperties", async () => {
    const testFileName = recorder.variable("testfile", getUniqueName("testfile"));
    const testFileClient = fileSystemClient.getFileClient(testFileName);

    await testFileClient.create();
    const systemProperties = await testFileClient.getSystemProperties();
    const properties = await testFileClient.getProperties();
    assert.deepEqual(systemProperties.permissions, properties.permissions);
    assert.deepEqual(systemProperties.owner, properties.owner);
    assert.deepEqual(systemProperties.group, properties.group);
    assert.deepEqual(systemProperties.etag, properties.etag);
    assert.deepEqual(systemProperties.contentLength, properties.contentLength);
    assert.deepEqual(systemProperties.isDirectory, false);

    const pathClient = fileSystemClient.getDirectoryClient(testFileName);
    const fileProperties = await pathClient.getSystemProperties();
    assert.deepEqual(fileProperties.permissions, properties.permissions);
    assert.deepEqual(fileProperties.owner, properties.owner);
    assert.deepEqual(fileProperties.group, properties.group);
    assert.deepEqual(fileProperties.etag, properties.etag);
    assert.deepEqual(fileProperties.contentLength, properties.contentLength);
    assert.deepEqual(fileProperties.isDirectory, false);
  });

  it("DataLakeDirectoryClient getSystemProperties", async () => {
    const testDirName = recorder.variable("testdir", getUniqueName("testdir"));
    const testDirClient = fileSystemClient.getDirectoryClient(testDirName);

    await testDirClient.create();
    const systemProperties = await testDirClient.getSystemProperties();
    const properties = await testDirClient.getProperties();
    assert.deepEqual(systemProperties.permissions, properties.permissions);
    assert.deepEqual(systemProperties.owner, properties.owner);
    assert.deepEqual(systemProperties.group, properties.group);
    assert.deepEqual(systemProperties.etag, properties.etag);
    assert.deepEqual(systemProperties.contentLength, properties.contentLength);
    assert.deepEqual(systemProperties.isDirectory, true);

    const pathClient = fileSystemClient.getDirectoryClient(testDirName);
    const pathProperties = await pathClient.getSystemProperties();
    assert.deepEqual(pathProperties.permissions, properties.permissions);
    assert.deepEqual(pathProperties.owner, properties.owner);
    assert.deepEqual(pathProperties.group, properties.group);
    assert.deepEqual(pathProperties.etag, properties.etag);
    assert.deepEqual(pathProperties.contentLength, properties.contentLength);
    assert.deepEqual(pathProperties.isDirectory, true);
  });

  // Skip the case util the feature is enabled in service
  it.skip("DataLakeFileClient setTags & getTags", async () => {
    const testFileName = recorder.variable("testfile", getUniqueName("testfile"));
    const testFileClient = fileSystemClient.getFileClient(testFileName);
    const tags = {
      tag1: "val1",
      tag2: "val2",
    };
    await testFileClient.create();
    await testFileClient.setTags(tags);
    const getTagsResponse = await testFileClient.getTags();
    assert.deepStrictEqual(getTagsResponse.tags, tags);
  });

  it("DataLakeFileClient create file path with directory dots", async () => {
    const fileBaseName = recorder.variable("filename", getUniqueName("filename"));
    const fileNameWithDots = "./adir/../anotherdir/.././" + fileBaseName;

    const fileClientWithDirDots = fileSystemClient.getFileClient(fileNameWithDots);
    await fileClientWithDirDots.create();

    let foundFile: boolean = false;
    for await (const listedFile of fileSystemClient.listPaths()) {
      if (listedFile.name === fileBaseName && !listedFile.isDirectory) {
        foundFile = true;
      }
    }

    assert.isTrue(foundFile, "The file should have been created.");
  });

  it("DataLakeDirectoryClient create directory path with directory dots", async () => {
    const subDirName = recorder.variable("dirname", getUniqueName("dirname"));
    const subDirNameWithDots = "./adir/.././anotherdir/.././" + subDirName;
    const subDirClient = fileSystemClient.getDirectoryClient(subDirNameWithDots);
    await subDirClient.create();

    let foundSubDir: boolean = false;

    for await (const listedFile of fileSystemClient.listPaths()) {
      if (listedFile.name === subDirName && listedFile.isDirectory) {
        foundSubDir = true;
      }
    }

    assert.isTrue(foundSubDir, "The directory should have been created.");
  });

  it("DataLakeFileClient create file path with directory dots under a dir", async () => {
    const dirName = recorder.variable("dirname", getUniqueName("dirname"));
    const dirClient = fileSystemClient.getDirectoryClient(dirName);
    await dirClient.create();

    const fileBaseName = recorder.variable("filename", getUniqueName("filename"));
    const fileNameWithDots = "./adir/../anotherdir/.././" + fileBaseName;

    const fileClientWithDirDots = dirClient.getFileClient(fileNameWithDots);
    await fileClientWithDirDots.create();

    let foundFile: boolean = false;
    for await (const listedFile of fileSystemClient.listPaths({ path: dirName })) {
      if (listedFile.name === `${dirName}/${fileBaseName}` && !listedFile.isDirectory) {
        foundFile = true;
      }
    }

    assert.isTrue(foundFile, "The file should have been created.");

    const fileUnderRootDirBaseName = recorder.variable("filename1", getUniqueName("filename1"));
    const fileUnderRootDir = "./adir/../../anotherdir/.././" + fileUnderRootDirBaseName;

    const fileUnderRootDirClient = dirClient.getFileClient(fileUnderRootDir);
    await fileUnderRootDirClient.create();

    foundFile = false;
    for await (const listedFile of fileSystemClient.listPaths()) {
      if (listedFile.name === fileUnderRootDirBaseName && !listedFile.isDirectory) {
        foundFile = true;
      }
    }

    assert.isTrue(foundFile, "The file should have been created.");
  });

  it("DataLakeDirectoryClient create directory path with directory dots under a dir", async () => {
    const dirName = recorder.variable("dirname", getUniqueName("dirname"));
    const dirClient = fileSystemClient.getDirectoryClient(dirName);
    await dirClient.create();

    const subDirBaseName = recorder.variable("subdirname", getUniqueName("subdirname"));
    const subDirNameWithDots = "./adir/../anotherdir/.././" + subDirBaseName;

    const dirClientWithDirDots = dirClient.getSubdirectoryClient(subDirNameWithDots);
    await dirClientWithDirDots.create();

    let foundSubDir: boolean = false;
    for await (const listedFile of fileSystemClient.listPaths({ path: dirName })) {
      if (listedFile.name === `${dirName}/${subDirBaseName}` && listedFile.isDirectory) {
        foundSubDir = true;
      }
    }

    assert.isTrue(foundSubDir, "The directory should have been created.");

    const dirUnderRootDirBaseName = recorder.variable("subdirname1", getUniqueName("subdirname1"));
    const dirUnderRootDir = "./adir/../../anotherdir/.././" + dirUnderRootDirBaseName;

    const fileUnderRootDirClient = dirClient.getSubdirectoryClient(dirUnderRootDir);
    await fileUnderRootDirClient.create();

    foundSubDir = false;
    for await (const listedFile of fileSystemClient.listPaths()) {
      if (listedFile.name === dirUnderRootDirBaseName && listedFile.isDirectory) {
        foundSubDir = true;
      }
    }

    assert.isTrue(foundSubDir, "The directory should have been created.");
  });

  it("DataLakeFileClient create with meta data", async () => {
    const testFileName = recorder.variable("testfile", getUniqueName("testfile"));
    const testFileClient = fileSystemClient.getFileClient(testFileName);
    const metadata = {
      a: "a",
      b: "b",
    };

    await testFileClient.create({ metadata: metadata });
    const result = await testFileClient.getProperties();
    assert.deepStrictEqual(result.metadata, metadata);
  });

  it("DataLakeFileClient create with permission and umark", async () => {
    const testFileName = recorder.variable("testfile", getUniqueName("testfile"));
    const testFileClient = fileSystemClient.getFileClient(testFileName);
    const permissionString = "0777";
    const umask = "0057";

    await testFileClient.create({ permissions: permissionString, umask: umask });
    const result = await testFileClient.getAccessControl();
    const permissions = {
      owner: {
        read: true,
        write: true,
        execute: true,
      },
      group: {
        read: false,
        write: true,
        execute: false,
      },
      other: {
        read: false,
        write: false,
        execute: false,
      },
      stickyBit: false,
      extendedAcls: false,
    };
    assert.deepEqual(result.permissions, permissions);
  });

  it("DataLakeFileClient create with headers", async () => {
    const testFileName = recorder.variable("testfile", getUniqueName("testfile"));
    const testFileClient = fileSystemClient.getFileClient(testFileName);
    const httpHeader = {
      cacheControl: "control",
      contentEncoding: "encoding",
      contentLanguage: "language",
      contentDisposition: "disposition",
      contentType: "type/subtype",
    };

    await testFileClient.create({ pathHttpHeaders: httpHeader });
    const result = await testFileClient.getProperties();
    assert.equal(result.cacheControl, httpHeader.cacheControl);
    assert.equal(result.contentEncoding, httpHeader.contentEncoding);
    assert.equal(result.contentLanguage, httpHeader.contentLanguage);
    assert.equal(result.contentDisposition, httpHeader.contentDisposition);
    assert.equal(result.contentType, httpHeader.contentType);
  });

  it("DataLakeFileClient create with leaseId", async () => {
    const testFileName = recorder.variable("testfile", getUniqueName("testfile"));
    const testFileClient = fileSystemClient.getFileClient(testFileName);
    const leaseId = "25180729-00c9-42b0-938b-ecabce67a007";
    const leaseDuration = 20;

    await testFileClient.create({ proposedLeaseId: leaseId, leaseDuration: leaseDuration });
    const result = await testFileClient.getProperties();
    assert.equal(result.leaseDuration, "fixed");
    assert.equal(result.leaseState, "leased");
    assert.equal(result.leaseStatus, "locked");
  });

  it("DataLakeFileClient create with relative expiry", async () => {
    const testFileName = recorder.variable("testfile", getUniqueName("testfile"));
    const testFileClient = fileSystemClient.getFileClient(testFileName);
    const timeToExpireInMs = 60 * 60 * 1000; // 1hour
    await testFileClient.create({ expiresOn: timeToExpireInMs });
    const result = await testFileClient.getProperties();
    assert.equal(result.createdOn!.getTime() + 1000 * 3600, result.expiresOn!.getTime());
  });

  it("DataLakeFileClient create with absolute expiry", async () => {
    const now = new Date(recorder.variable("now", new Date().toISOString())); // Flaky workaround for the recording to work.
    const delta = 20 * 1000;
    const expiresOn = new Date(now.getTime() + delta);

    const testFileName = recorder.variable("testfile", getUniqueName("testfile"));
    const testFileClient = fileSystemClient.getFileClient(testFileName);
    await testFileClient.create({ expiresOn: expiresOn });

    const result = await testFileClient.getProperties();
    const recordedExpiresOn = new Date(expiresOn.getTime());
    recordedExpiresOn.setMilliseconds(0); // milliseconds dropped
    assert.equal(result.expiresOn?.getTime(), recordedExpiresOn.getTime());

    await delay(delta);
    assert.isFalse(await testFileClient.exists());
  });

  it("DataLakeFileClient create with all parameters", async () => {
    const metadata = {
      a: "a",
      b: "b",
    };

    const permissionString = "0777";
    const umask = "0057";

    const httpHeader = {
      cacheControl: "control",
      contentEncoding: "encoding",
      contentLanguage: "language",
      contentDisposition: "disposition",
      contentType: "type/subtype",
    };
    const leaseId = "25180729-00c9-42b0-938b-ecabce67a007";
    const leaseDuration = 20;

    const timeToExpireInMs = 60 * 1000; // 60s

    const testFileName = recorder.variable("testfile", getUniqueName("testfile"));
    const encryptionContext = "EncryptionContext";
    const testFileClient = fileSystemClient.getFileClient(testFileName);
    await testFileClient.create({
      metadata: metadata,
      permissions: permissionString,
      umask: umask,
      pathHttpHeaders: httpHeader,
      proposedLeaseId: leaseId,
      leaseDuration: leaseDuration,
      expiresOn: timeToExpireInMs,
      encryptionContext,
    });

    const permissions = {
      owner: {
        read: true,
        write: true,
        execute: true,
      },
      group: {
        read: false,
        write: true,
        execute: false,
      },
      other: {
        read: false,
        write: false,
        execute: false,
      },
      stickyBit: false,
      extendedAcls: false,
    };

    const result = await testFileClient.getProperties();
    assert.deepStrictEqual(result.metadata, metadata);
    assert.equal(result.createdOn!.getTime() + 1000 * 60, result.expiresOn!.getTime());
    assert.equal(result.leaseDuration, "fixed");
    assert.equal(result.leaseState, "leased");
    assert.equal(result.leaseStatus, "locked");
    assert.equal(result.cacheControl, httpHeader.cacheControl);
    assert.equal(result.contentEncoding, httpHeader.contentEncoding);
    assert.equal(result.contentLanguage, httpHeader.contentLanguage);
    assert.equal(result.contentDisposition, httpHeader.contentDisposition);
    assert.equal(result.contentType, httpHeader.contentType);
    assert.equal(result.encryptionContext, encryptionContext);
    assert.deepEqual(result.permissions, permissions);
    const aclResult = await testFileClient.getAccessControl();
    assert.deepEqual(aclResult.permissions, permissions);
  });

  it("DataLakeFileClient createIfNotExists with default parameters", async () => {
    const testFileName = recorder.variable("testfile", getUniqueName("testfile"));
    const testFileClient = fileSystemClient.getFileClient(testFileName);

    await testFileClient.createIfNotExists();
    assert.isTrue(await testFileClient.exists());
  });

  it("DataLakeFileClient createIfNotExists with meta data", async () => {
    const testFileName = recorder.variable("testfile", getUniqueName("testfile"));
    const testFileClient = fileSystemClient.getFileClient(testFileName);
    const metadata = {
      a: "a",
      b: "b",
    };

    await testFileClient.createIfNotExists({ metadata: metadata });
    const result = await testFileClient.getProperties();
    assert.deepStrictEqual(result.metadata, metadata);
  });

  it("DataLakeFileClient createIfNotExists with permission and umark", async () => {
    const testFileName = recorder.variable("testfile", getUniqueName("testfile"));
    const testFileClient = fileSystemClient.getFileClient(testFileName);
    const permissionString = "0777";
    const umask = "0057";

    await testFileClient.createIfNotExists({ permissions: permissionString, umask: umask });
    const result = await testFileClient.getAccessControl();
    const permissions = {
      owner: {
        read: true,
        write: true,
        execute: true,
      },
      group: {
        read: false,
        write: true,
        execute: false,
      },
      other: {
        read: false,
        write: false,
        execute: false,
      },
      stickyBit: false,
      extendedAcls: false,
    };
    assert.deepEqual(result.permissions, permissions);
  });

  it("DataLakeFileClient createIfNotExists with headers", async () => {
    const testFileName = recorder.variable("testfile", getUniqueName("testfile"));
    const testFileClient = fileSystemClient.getFileClient(testFileName);
    const httpHeader = {
      cacheControl: "control",
      contentEncoding: "encoding",
      contentLanguage: "language",
      contentDisposition: "disposition",
      contentType: "type/subtype",
    };

    await testFileClient.createIfNotExists({ pathHttpHeaders: httpHeader });
    const result = await testFileClient.getProperties();
    assert.equal(result.cacheControl, httpHeader.cacheControl);
    assert.equal(result.contentEncoding, httpHeader.contentEncoding);
    assert.equal(result.contentLanguage, httpHeader.contentLanguage);
    assert.equal(result.contentDisposition, httpHeader.contentDisposition);
    assert.equal(result.contentType, httpHeader.contentType);
  });

  it("DataLakeFileClient createIfNotExists with leaseId", async () => {
    const testFileName = recorder.variable("testfile", getUniqueName("testfile"));
    const testFileClient = fileSystemClient.getFileClient(testFileName);
    const leaseId = "25180729-00c9-42b0-938b-ecabce67a007";
    const leaseDuration = 20;

    await testFileClient.createIfNotExists({
      proposedLeaseId: leaseId,
      leaseDuration: leaseDuration,
    });
    const result = await testFileClient.getProperties();
    assert.equal(result.leaseDuration, "fixed");
    assert.equal(result.leaseState, "leased");
    assert.equal(result.leaseStatus, "locked");
  });

  it("DataLakeFileClient createIfNotExists with relative expiry", async () => {
    const testFileName = recorder.variable("testfile", getUniqueName("testfile"));
    const testFileClient = fileSystemClient.getFileClient(testFileName);
    const timeToExpireInMs = 60 * 60 * 1000; // 1hour
    await testFileClient.createIfNotExists({ expiresOn: timeToExpireInMs });
    const result = await testFileClient.getProperties();
    assert.equal(result.createdOn!.getTime() + 1000 * 3600, result.expiresOn!.getTime());
  });

  it("DataLakeFileClient createIfNotExists with absolute expiry", async () => {
    const now = new Date(recorder.variable("now", new Date().toISOString()));
    const delta = 20 * 1000;
    const expiresOn = new Date(now.getTime() + delta);

    const testFileName = recorder.variable("testfile", getUniqueName("testfile"));
    const testFileClient = fileSystemClient.getFileClient(testFileName);
    await testFileClient.createIfNotExists({ expiresOn: expiresOn });

    const result = await testFileClient.getProperties();
    const recordedExpiresOn = new Date(expiresOn.getTime());
    recordedExpiresOn.setMilliseconds(0); // milliseconds dropped
    assert.equal(result.expiresOn?.getTime(), recordedExpiresOn.getTime());

    await delay(delta);
    assert.isFalse(await testFileClient.exists());
  });

  it("DataLakeFileClient createIfNotExist with encryption context", async () => {
    const testFileName = recorder.variable("testfile", getUniqueName("testfile"));
    const encryptionContext = "EncryptionContext";
    const testFileClient = fileSystemClient.getFileClient(testFileName);
    await testFileClient.createIfNotExists({ encryptionContext: encryptionContext });

    const result = await testFileClient.getProperties();
    assert.equal(result.encryptionContext, encryptionContext);
  });

  it("DataLakeDirectoryClient create with default parameters", async () => {
    const testDirName = recorder.variable("testdir", getUniqueName("testdir"));
    const testdirClient = fileSystemClient.getDirectoryClient(testDirName);
    await testdirClient.create();
    assert.isTrue(await testdirClient.exists());
  });

  it("DataLakeDirectoryClient create with  encryption context", async () => {
    const testDirName = recorder.variable("testdir", getUniqueName("testdir"));
    const testdirClient = fileSystemClient.getDirectoryClient(testDirName);
    const encryptionContext = "EncryptionContext";
    await testdirClient.create({ encryptionContext: encryptionContext });
    const properties = await testdirClient.getProperties();
    assert.equal(properties.encryptionContext, encryptionContext);
  });

  it("DataLakeDirectoryClient create with meta data", async () => {
    const testDirName = recorder.variable("testdir", getUniqueName("testdir"));
    const testDirClient = fileSystemClient.getDirectoryClient(testDirName);
    const metadata = {
      a: "a",
      b: "b",
    };

    await testDirClient.create({ metadata: metadata });
    const result = await testDirClient.getProperties();
    assert.deepStrictEqual(result.metadata, {
      ...metadata,
      hdi_isfolder: "true",
    });
  });

  it("DataLakeDirectoryClient create with permission and umark", async () => {
    const testDirName = recorder.variable("testdir", getUniqueName("testdir"));
    const testDirClient = fileSystemClient.getDirectoryClient(testDirName);
    const permissionString = "0777";
    const umask = "0057";

    await testDirClient.create({ permissions: permissionString, umask: umask });
    const result = await testDirClient.getAccessControl();
    const permissions = {
      owner: {
        read: true,
        write: true,
        execute: true,
      },
      group: {
        read: false,
        write: true,
        execute: false,
      },
      other: {
        read: false,
        write: false,
        execute: false,
      },
      stickyBit: false,
      extendedAcls: false,
    };
    assert.deepEqual(result.permissions, permissions);
  });

  it("DataLakeDirectoryClient create with headers", async () => {
    const testDirName = recorder.variable("testdir", getUniqueName("testdir"));
    const testDirClient = fileSystemClient.getDirectoryClient(testDirName);
    const httpHeader = {
      cacheControl: "control",
      contentEncoding: "encoding",
      contentLanguage: "language",
      contentDisposition: "disposition",
      contentType: "type/subtype",
    };

    await testDirClient.create({ pathHttpHeaders: httpHeader });
    const result = await testDirClient.getProperties();
    assert.equal(result.cacheControl, httpHeader.cacheControl);
    assert.equal(result.contentEncoding, httpHeader.contentEncoding);
    assert.equal(result.contentLanguage, httpHeader.contentLanguage);
    assert.equal(result.contentDisposition, httpHeader.contentDisposition);
    assert.equal(result.contentType, httpHeader.contentType);
  });

  it("DataLakeDirectoryClient create with leaseId", async () => {
    const testDirName = recorder.variable("testdir", getUniqueName("testdir"));
    const testDirClient = fileSystemClient.getDirectoryClient(testDirName);
    const leaseId = "25180729-00c9-42b0-938b-ecabce67a007";
    const leaseDuration = 20;

    await testDirClient.create({ proposedLeaseId: leaseId, leaseDuration: leaseDuration });
    const result = await testDirClient.getProperties();
    assert.equal(result.leaseDuration, "fixed");
    assert.equal(result.leaseState, "leased");
    assert.equal(result.leaseStatus, "locked");
  });

  it("DataLakeDirectoryClient create with all parameters", async () => {
    const metadata = {
      a: "a",
      b: "b",
    };

    const permissionString = "0777";
    const umask = "0057";

    const httpHeader = {
      cacheControl: "control",
      contentEncoding: "encoding",
      contentLanguage: "language",
      contentDisposition: "disposition",
      contentType: "type/subtype",
    };
    const leaseId = "25180729-00c9-42b0-938b-ecabce67a007";
    const leaseDuration = 20;

    const testDirName = recorder.variable("testdir", getUniqueName("testdir"));
    const testDirClient = fileSystemClient.getFileClient(testDirName);
    await testDirClient.create({
      metadata: metadata,
      permissions: permissionString,
      umask: umask,
      pathHttpHeaders: httpHeader,
      proposedLeaseId: leaseId,
      leaseDuration: leaseDuration,
    });

    const result = await testDirClient.getProperties();
    assert.deepStrictEqual(result.metadata, metadata);
    assert.equal(result.leaseDuration, "fixed");
    assert.equal(result.leaseState, "leased");
    assert.equal(result.leaseStatus, "locked");
    assert.equal(result.cacheControl, httpHeader.cacheControl);
    assert.equal(result.contentEncoding, httpHeader.contentEncoding);
    assert.equal(result.contentLanguage, httpHeader.contentLanguage);
    assert.equal(result.contentDisposition, httpHeader.contentDisposition);
    assert.equal(result.contentType, httpHeader.contentType);
    const permissions = {
      owner: {
        read: true,
        write: true,
        execute: true,
      },
      group: {
        read: false,
        write: true,
        execute: false,
      },
      other: {
        read: false,
        write: false,
        execute: false,
      },
      stickyBit: false,
      extendedAcls: false,
    };
    assert.deepEqual(result.permissions, permissions);

    const aclResult = await testDirClient.getAccessControl();
    assert.deepEqual(aclResult.permissions, permissions);
  });

  it("DataLakeDirectoryClient create with relative expiry", async () => {
    const testDirName = recorder.variable("testdir", getUniqueName("testdir"));
    const testDirClient = fileSystemClient.getDirectoryClient(testDirName);
    const timeToExpireInMs = 60 * 60 * 1000; // 1hour
    try {
      await testDirClient.create({ expiresOn: timeToExpireInMs });
      assert.fail("Creating directory with expiry should fail.");
    } catch (error) {
      assert.include((error as any).message, "Set Expiry is not supported for a directory");
    }
  });

  it("DataLakeDirectoryClient create with absolute expiry", async () => {
    const now = new Date(recorder.variable("now", new Date().toISOString()));
    const delta = 20 * 1000;
    const expiresOn = new Date(now.getTime() + delta);

    const testDirName = recorder.variable("testdir", getUniqueName("testdir"));
    const testDirClient = fileSystemClient.getDirectoryClient(testDirName);

    try {
      await testDirClient.create({ expiresOn });
      assert.fail("Creating directory with expiry should fail.");
    } catch (error) {
      assert.include((error as any).message, "Set Expiry is not supported for a directory");
    }
  });

  it("DataLakeDirectoryClient createIfNotExists with default parameters", async () => {
    const testDirName = recorder.variable("testdir", getUniqueName("testdir"));
    const testdirClient = fileSystemClient.getDirectoryClient(testDirName);
    await testdirClient.createIfNotExists();
    assert.isTrue(await testdirClient.exists());
  });

  it("DataLakeDirectoryClient createIfNotExists with meta data", async () => {
    const testDirName = recorder.variable("testdir", getUniqueName("testdir"));
    const testDirClient = fileSystemClient.getDirectoryClient(testDirName);
    const metadata = {
      a: "a",
      b: "b",
    };

    await testDirClient.createIfNotExists({ metadata: metadata });
    const result = await testDirClient.getProperties();
    assert.deepStrictEqual(result.metadata, {
      ...metadata,
      hdi_isfolder: "true",
    });
  });

  it("DataLakeDirectoryClient createIfNotExists with permission and umark", async () => {
    const testDirName = recorder.variable("testdir", getUniqueName("testdir"));
    const testDirClient = fileSystemClient.getDirectoryClient(testDirName);
    const permissionString = "0777";
    const umask = "0057";

    await testDirClient.createIfNotExists({ permissions: permissionString, umask: umask });
    const result = await testDirClient.getAccessControl();
    const permissions = {
      owner: {
        read: true,
        write: true,
        execute: true,
      },
      group: {
        read: false,
        write: true,
        execute: false,
      },
      other: {
        read: false,
        write: false,
        execute: false,
      },
      stickyBit: false,
      extendedAcls: false,
    };
    assert.deepEqual(result.permissions, permissions);
  });

  it("DataLakeDirectoryClient createIfNotExists with headers", async () => {
    const testDirName = recorder.variable("testdir", getUniqueName("testdir"));
    const testDirClient = fileSystemClient.getDirectoryClient(testDirName);
    const httpHeader = {
      cacheControl: "control",
      contentEncoding: "encoding",
      contentLanguage: "language",
      contentDisposition: "disposition",
      contentType: "type/subtype",
    };

    await testDirClient.createIfNotExists({ pathHttpHeaders: httpHeader });
    const result = await testDirClient.getProperties();
    assert.equal(result.cacheControl, httpHeader.cacheControl);
    assert.equal(result.contentEncoding, httpHeader.contentEncoding);
    assert.equal(result.contentLanguage, httpHeader.contentLanguage);
    assert.equal(result.contentDisposition, httpHeader.contentDisposition);
    assert.equal(result.contentType, httpHeader.contentType);
  });

  it("DataLakeDirectoryClient createIfNotExists with leaseId", async () => {
    const testDirName = recorder.variable("testdir", getUniqueName("testdir"));
    const testDirClient = fileSystemClient.getDirectoryClient(testDirName);
    const leaseId = "25180729-00c9-42b0-938b-ecabce67a007";
    const leaseDuration = 20;

    await testDirClient.createIfNotExists({
      proposedLeaseId: leaseId,
      leaseDuration: leaseDuration,
    });
    const result = await testDirClient.getProperties();
    assert.equal(result.leaseDuration, "fixed");
    assert.equal(result.leaseState, "leased");
    assert.equal(result.leaseStatus, "locked");
  });

  it("DataLakeDirectoryClient createIfNotExists with relative expiry", async () => {
    const testDirName = recorder.variable("testdir", getUniqueName("testdir"));
    const testDirClient = fileSystemClient.getDirectoryClient(testDirName);
    const timeToExpireInMs = 60 * 60 * 1000; // 1hour
    try {
      await testDirClient.createIfNotExists({ expiresOn: timeToExpireInMs });
      assert.fail("Creating directory with expiry should fail.");
    } catch (error) {
      assert.include((error as any).message, "Set Expiry is not supported for a directory");
    }
  });

  it("DataLakeDirectoryClient createIfNotExists with absolute expiry", async () => {
    const now = new Date(recorder.variable("now", new Date().toISOString()));
    const delta = 20 * 1000;
    const expiresOn = new Date(now.getTime() + delta);

    const testDirName = recorder.variable("testdir", getUniqueName("testdir"));
    const testDirClient = fileSystemClient.getDirectoryClient(testDirName);

    try {
      await testDirClient.createIfNotExists({ expiresOn: expiresOn });
      assert.fail("Creating directory with expiry should fail.");
    } catch (error) {
      assert.include((error as any).message, "Set Expiry is not supported for a directory");
    }
  });

  it("read with with default parameters", async () => {
    const result = await fileClient.read();
    assert.deepStrictEqual(await bodyToString(result, content.length), content);
  });

  it("read a file with encryption context set", async () => {
    const testFileName = recorder.variable("file1", getUniqueName("file1"));
    const testFileClient = fileSystemClient.getFileClient(testFileName);
    const encryptionContext = "EncryptionContext";
    await testFileClient.create({ encryptionContext: encryptionContext });
    await testFileClient.append(content, 0, content.length);
    await testFileClient.flush(content.length);
    const result = await testFileClient.read();
    assert.equal(result.encryptionContext, encryptionContext);
    assert.deepStrictEqual(await bodyToString(result, content.length), content);
    assert.exists(result.createdOn);
  });

  it("read a file with permissions set", async () => {
    const testFileName = recorder.variable("file1", getUniqueName("file1"));
    const testFileClient = fileSystemClient.getFileClient(testFileName);
    const permissionString = "0777";
    const umask = "0057";
    await testFileClient.create({ permissions: permissionString, umask: umask });
    await testFileClient.append(content, 0, content.length);
    await testFileClient.flush(content.length);
    const result = await testFileClient.read();
    const permissions = {
      owner: {
        read: true,
        write: true,
        execute: true,
      },
      group: {
        read: false,
        write: true,
        execute: false,
      },
      other: {
        read: false,
        write: false,
        execute: false,
      },
      stickyBit: false,
      extendedAcls: false,
    };
    assert.deepEqual(result.permissions, permissions);
    assert.deepStrictEqual(await bodyToString(result, content.length), content);
    assert.exists(result.createdOn);
  });
  it("read should not have aborted error after read finishes", async () => {
    const aborter = new AbortController();
    const result = await fileClient.read(0, undefined, { abortSignal: aborter.signal });
    assert.deepStrictEqual(await bodyToString(result, content.length), content);
    aborter.abort();
  });

  it("read all parameters set", async () => {
    // For browser scenario, please ensure CORS settings exposed headers: content-md5,x-ms-content-crc64
    // So JS can get contentCrc64 and contentMD5.
    const result1 = await fileClient.read(0, 1, {
      rangeGetContentCrc64: true,
    });
    assert.isDefined(result1.clientRequestId);
    // assert.isDefined(result1.contentCrc64!);
    assert.deepStrictEqual(await bodyToString(result1, 1), content[0]);
    assert.isDefined(result1.clientRequestId);

    const result2 = await fileClient.read(1, 1, {
      rangeGetContentMD5: true,
    });
    assert.isDefined(result2.clientRequestId);
    // assert.isDefined(result2.contentMD5!);

    let exceptionCaught = false;
    try {
      await fileClient.read(2, 1, {
        rangeGetContentMD5: true,
        rangeGetContentCrc64: true,
      });
    } catch (err: any) {
      exceptionCaught = true;
    }
    assert.isDefined(exceptionCaught);
  });

  it("setMetadata with new metadata set", async () => {
    const metadata = {
      a: "a",
      b: "b",
    };
    await fileClient.setMetadata(metadata);
    const result = await fileClient.getProperties();
    assert.deepStrictEqual(result.metadata, metadata);
  });

  it("setMetadata with cleaning up metadata", async () => {
    const metadata = {
      a: "a",
      b: "b",
    };
    await fileClient.setMetadata(metadata);
    const result = await fileClient.getProperties();
    assert.deepStrictEqual(result.metadata, metadata);

    await fileClient.setMetadata();
    const result2 = await fileClient.getProperties();
    assert.deepStrictEqual(result2.metadata, {});
  });

  it("setHttpHeaders with default parameters", async () => {
    await fileClient.setHttpHeaders({});
    const result = await fileClient.getProperties();

    assert.isDefined(result.lastModified);
    assert.deepStrictEqual(result.metadata, {});
    assert.isUndefined(result.cacheControl);
    assert.isUndefined(result.contentType);
    assert.isUndefined(result.contentMD5);
    assert.isUndefined(result.contentEncoding);
    assert.isUndefined(result.contentLanguage);
    assert.isUndefined(result.contentDisposition);
  });

  it("setHttpHeaders with all parameters set", async () => {
    const headers = {
      cacheControl: "cacheControl",
      contentDisposition: "contentDisposition",
      contentEncoding: "contentEncoding",
      contentLanguage: "contentLanguage",
      contentMD5: isNodeLike ? Buffer.from([1, 2, 3, 4]) : new Uint8Array([1, 2, 3, 4]),
      contentType: "contentType",
    };
    await fileClient.setHttpHeaders(headers);
    const result = await fileClient.getProperties();
    assert.isDefined(result.date);

    assert.isDefined(result.lastModified);
    assert.deepStrictEqual(result.metadata, {});
    assert.deepStrictEqual(result.cacheControl, headers.cacheControl);
    assert.deepStrictEqual(result.contentType, headers.contentType);
    assert.deepStrictEqual(result.contentMD5, headers.contentMD5);
    assert.deepStrictEqual(result.contentEncoding, headers.contentEncoding);
    assert.deepStrictEqual(result.contentLanguage, headers.contentLanguage);
    assert.deepStrictEqual(result.contentDisposition, headers.contentDisposition);
  });

  it("delete", async () => {
    await fileClient.delete();
  });

  it("read with default parameters and tracing", async () => {
    await expect(async (options: OperationOptions) => {
      const result = await fileClient.read(undefined, undefined, options);
      assert.deepStrictEqual(await bodyToString(result, content.length), content);
    }).toSupportTracing(["DataLakeFileClient-read"]);
  });

  it("verify fileName and fileSystemName passed to the client", async () => {
    const accountName = "myaccount";
    const path = "file/part/1.txt";
    const newClient = new DataLakeFileClient(
      `https://${accountName}.dfs.core.windows.net/` + fileSystemName + "/" + path,
    );
    assert.equal(
      newClient.fileSystemName,
      fileSystemName,
      "File system name is not the same as the one provided.",
    );
    assert.equal(newClient.name, path, "File name is not the same as the one provided.");
    assert.equal(
      newClient.accountName,
      accountName,
      "Account name is not the same as the one provided.",
    );
  });

  it("append with acquire lease", async () => {
    const body = "HelloWorld";

    const tempFileName = recorder.variable("tempfile2", getUniqueName("tempfile2"));
    const tempFileClient = fileSystemClient.getFileClient(tempFileName);
    const leaseId = "ca761232ed4211cebacd00aa0057b223";

    await tempFileClient.create();

    await tempFileClient.append(body, 0, body.length, {
      proposedLeaseId: leaseId,
      leaseDurationInSeconds: 15,
      leaseAction: "acquire",
    });

    let gotError = false;
    try {
      await tempFileClient.append(body, body.length, body.length, {
        flush: true,
      });
    } catch (err) {
      gotError = true;
      assert.isTrue(
        (err as any).message.startsWith(
          "There is currently a lease on the resource and no lease ID was specified in the request.",
        ),
      );
    }
    assert.isTrue(
      gotError,
      "Should throw out an exception to write to a leased file without lease id",
    );

    await tempFileClient.append(body, body.length, body.length, {
      conditions: {
        leaseId: leaseId,
      },
      flush: true,
    });

    const properties = await tempFileClient.getProperties();
    assert.equal(properties.contentLength, body.length * 2);
    assert.equal(properties.leaseState, "leased");
    assert.equal(properties.leaseDuration, "fixed");
    assert.equal(properties.leaseStatus, "locked");

    await tempFileClient.delete(false, {
      conditions: {
        leaseId: leaseId,
      },
    });
  });

  it("append with auto-renew lease", async () => {
    const body = "HelloWorld";

    const tempFileName = recorder.variable("tempfile2", getUniqueName("tempfile2"));
    const tempFileClient = fileSystemClient.getFileClient(tempFileName);
    const leaseId = "ca761232ed4211cebacd00aa0057b223";

    await tempFileClient.create({
      proposedLeaseId: leaseId,
      leaseDuration: 15,
    });

    const properties = await tempFileClient.getProperties();
    assert.equal(properties.leaseState, "leased");
    assert.equal(properties.leaseDuration, "fixed");
    assert.equal(properties.leaseStatus, "locked");

    if (!isPlaybackMode()) {
      await sleep(15);
    }
    await tempFileClient.append(body, 0, body.length, {
      conditions: { leaseId: leaseId },
      leaseDurationInSeconds: 15,
      leaseAction: "auto-renew",
    });

    let gotError = false;
    try {
      await tempFileClient.append(body, body.length, body.length, {
        flush: true,
      });
    } catch (err) {
      gotError = true;
      assert.isTrue(
        (err as any).message.startsWith(
          "There is currently a lease on the resource and no lease ID was specified in the request.",
        ),
      );
    }
    assert.isTrue(
      gotError,
      "Should throw out an exception to write to a leased file without lease id",
    );

    await tempFileClient.delete(false, {
      conditions: {
        leaseId: leaseId,
      },
    });
  });

  it("append with release lease", async () => {
    const body = "HelloWorld";

    const tempFileName = recorder.variable("tempfile2", getUniqueName("tempfile2"));
    const tempFileClient = fileSystemClient.getFileClient(tempFileName);
    const leaseId = "ca761232ed4211cebacd00aa0057b223";

    await tempFileClient.create({
      proposedLeaseId: leaseId,
      leaseDuration: 15,
    });

    await tempFileClient.append(body, 0, body.length, {
      conditions: { leaseId: leaseId },
    });

    await tempFileClient.append(body, body.length, body.length, {
      conditions: { leaseId: leaseId },
      leaseAction: "release",
      flush: true,
    });

    const properties = await tempFileClient.getProperties();
    assert.equal(properties.leaseState, "available");
    assert.equal(properties.leaseStatus, "unlocked");

    await tempFileClient.delete();
  });

  it("flush with acquire lease", async () => {
    const body = "HelloWorld";

    const tempFileName = recorder.variable("tempfile2", getUniqueName("tempfile2"));
    const tempFileClient = fileSystemClient.getFileClient(tempFileName);
    const leaseId = "ca761232ed4211cebacd00aa0057b223";

    await tempFileClient.create();

    await tempFileClient.append(body, 0, body.length);
    await tempFileClient.append(body, body.length, body.length);

    await tempFileClient.flush(body.length * 2, {
      proposedLeaseId: leaseId,
      leaseDurationInSeconds: 15,
      leaseAction: "acquire",
    });

    let gotError = false;
    try {
      await tempFileClient.delete();
    } catch (err) {
      gotError = true;
      assert.isTrue(
        (err as any).message.startsWith(
          "There is currently a lease on the resource and no lease ID was specified in the request.",
        ),
      );
    }
    assert.isTrue(
      gotError,
      "Should throw out an exception to write to a leased file without lease id",
    );

    const properties = await tempFileClient.getProperties();
    assert.equal(properties.contentLength, body.length * 2);
    assert.equal(properties.leaseState, "leased");
    assert.equal(properties.leaseDuration, "fixed");
    assert.equal(properties.leaseStatus, "locked");

    await tempFileClient.delete(false, {
      conditions: {
        leaseId: leaseId,
      },
    });
  });

  it("flush with auto-renew lease", async () => {
    const body = "HelloWorld";

    const tempFileName = recorder.variable("tempfile2", getUniqueName("tempfile2"));
    const tempFileClient = fileSystemClient.getFileClient(tempFileName);
    const leaseId = "ca761232ed4211cebacd00aa0057b223";

    await tempFileClient.create({
      proposedLeaseId: leaseId,
      leaseDuration: 15,
    });

    await tempFileClient.append(body, 0, body.length, {
      conditions: { leaseId: leaseId },
    });
    await tempFileClient.append(body, body.length, body.length, {
      conditions: { leaseId: leaseId },
    });

    if (!isPlaybackMode()) {
      await sleep(15);
    }

    await tempFileClient.flush(body.length * 2, {
      conditions: { leaseId: leaseId },
      leaseDurationInSeconds: 15,
      leaseAction: "auto-renew",
    });

    let gotError = false;
    try {
      await tempFileClient.delete();
    } catch (err) {
      gotError = true;
      assert.isTrue(
        (err as any).message.startsWith(
          "There is currently a lease on the resource and no lease ID was specified in the request.",
        ),
      );
    }
    assert.isTrue(
      gotError,
      "Should throw out an exception to write to a leased file without lease id",
    );

    const properties = await tempFileClient.getProperties();
    assert.equal(properties.contentLength, body.length * 2);
    assert.equal(properties.leaseState, "leased");
    assert.equal(properties.leaseDuration, "fixed");
    assert.equal(properties.leaseStatus, "locked");

    await tempFileClient.delete(false, {
      conditions: {
        leaseId: leaseId,
      },
    });
  });

  it("flush with release lease", async () => {
    const body = "HelloWorld";

    const tempFileName = recorder.variable("tempfile2", getUniqueName("tempfile2"));
    const tempFileClient = fileSystemClient.getFileClient(tempFileName);
    const leaseId = "ca761232ed4211cebacd00aa0057b223";

    await tempFileClient.create({
      proposedLeaseId: leaseId,
      leaseDuration: 15,
    });

    await tempFileClient.append(body, 0, body.length, {
      conditions: { leaseId: leaseId },
    });
    await tempFileClient.append(body, body.length, body.length, {
      conditions: { leaseId: leaseId },
    });

    await tempFileClient.flush(body.length * 2, {
      conditions: { leaseId: leaseId },
      leaseAction: "release",
    });

    const properties = await tempFileClient.getProperties();
    assert.equal(properties.leaseState, "available");
    assert.equal(properties.leaseStatus, "unlocked");

    await tempFileClient.delete();
  });

  it("append with flush should work", async () => {
    const body = "HelloWorld";
    const bodyMD5 = new Uint8Array([
      104, 225, 9, 240, 244, 12, 167, 42, 21, 224, 92, 194, 39, 134, 248, 230,
    ]);

    const tempFileName = recorder.variable("tempfile2", getUniqueName("tempfile2"));
    const tempFileClient = fileSystemClient.getFileClient(tempFileName);

    await tempFileClient.create();

    await tempFileClient.append(body, 0, body.length, {
      transactionalContentMD5: bodyMD5,
    });
    await tempFileClient.append(body, body.length, body.length, {
      transactionalContentMD5: bodyMD5,
    });
    await tempFileClient.append(body, body.length * 2, body.length, {
      transactionalContentMD5: bodyMD5,
      flush: true,
    });

    const properties = await tempFileClient.getProperties();
    assert.deepStrictEqual(properties.contentLength, body.length * 3);

    await tempFileClient.delete();
  });

  it("append & flush should work", async () => {
    const body = "HelloWorld";
    const bodyMD5 = new Uint8Array([
      104, 225, 9, 240, 244, 12, 167, 42, 21, 224, 92, 194, 39, 134, 248, 230,
    ]);

    const tempFileName = recorder.variable("tempfile2", getUniqueName("tempfile2"));
    const tempFileClient = fileSystemClient.getFileClient(tempFileName);

    await tempFileClient.create();

    await tempFileClient.append(body, 0, body.length, {
      transactionalContentMD5: bodyMD5,
    });
    await tempFileClient.append(body, body.length, body.length, {
      transactionalContentMD5: bodyMD5,
    });
    await tempFileClient.append(body, body.length * 2, body.length, {
      transactionalContentMD5: bodyMD5,
    });

    await tempFileClient.flush(body.length * 3);

    const properties = await tempFileClient.getProperties();
    assert.deepStrictEqual(properties.contentLength, body.length * 3);

    await tempFileClient.delete();
  });

  it("append & flush should work with all parameters", async () => {
    const body = "HelloWorld";
    const bodyMD5 = new Uint8Array([
      104, 225, 9, 240, 244, 12, 167, 42, 21, 224, 92, 194, 39, 134, 248, 230,
    ]);

    const tempFileName = recorder.variable("tempfile2", getUniqueName("tempfile2"));
    const tempFileClient = fileSystemClient.getFileClient(tempFileName);

    const permissions = {
      owner: { read: false, write: false, execute: false },
      group: { read: false, write: false, execute: false },
      other: { read: false, write: false, execute: false },
      stickyBit: false,
      extendedAcls: false,
    };
    const permissionsString = toPermissionsString(permissions);
    const metadata = {
      a: "val-a",
      b: "val-b",
    };
    let pathHttpHeaders = {
      cacheControl: "cacheControl",
      contentEncoding: "contentEncoding",
      contentLanguage: "contentLanguage",
      contentDisposition: "contentDisposition",
      contentType: "contentType",
    };
    await tempFileClient.create({
      permissions: permissionsString,
      metadata,
      umask: "0000",
      pathHttpHeaders,
    });

    let properties = await tempFileClient.getProperties();
    assert.deepStrictEqual(properties.contentLength, 0);
    assert.deepStrictEqual(properties.cacheControl, pathHttpHeaders.cacheControl);
    assert.deepStrictEqual(properties.contentEncoding, pathHttpHeaders.contentEncoding);
    assert.deepStrictEqual(properties.contentLanguage, pathHttpHeaders.contentLanguage);
    assert.deepStrictEqual(properties.contentDisposition, pathHttpHeaders.contentDisposition);
    assert.deepStrictEqual(properties.contentType, pathHttpHeaders.contentType);
    assert.deepStrictEqual(properties.metadata, metadata);

    const acl = await tempFileClient.getAccessControl();
    assert.deepStrictEqual(acl.permissions, permissions);

    await tempFileClient.append(body, 0, body.length, {
      transactionalContentMD5: bodyMD5,
    });
    await tempFileClient.append(body, body.length, body.length, {
      transactionalContentMD5: bodyMD5,
    });
    await tempFileClient.append(body, body.length * 2, body.length, {
      transactionalContentMD5: bodyMD5,
    });

    pathHttpHeaders = {
      cacheControl: "cacheControl2",
      contentEncoding: "contentEncoding2",
      contentLanguage: "contentLanguage2",
      contentDisposition: "contentDisposition2",
      contentType: "contentType2",
    };
    await tempFileClient.flush(body.length * 3, {
      retainUncommittedData: true,
      close: true,
      pathHttpHeaders,
    });

    properties = await tempFileClient.getProperties();
    assert.deepStrictEqual(properties.contentLength, body.length * 3);
    assert.deepStrictEqual(properties.cacheControl, pathHttpHeaders.cacheControl);
    assert.deepStrictEqual(properties.contentEncoding, pathHttpHeaders.contentEncoding);
    assert.deepStrictEqual(properties.contentLanguage, pathHttpHeaders.contentLanguage);
    assert.deepStrictEqual(properties.contentDisposition, pathHttpHeaders.contentDisposition);
    assert.deepStrictEqual(properties.contentType, pathHttpHeaders.contentType);
    assert.deepStrictEqual(properties.metadata, metadata);

    await tempFileClient.delete();
  });

  it("append with incorrect MD5 should fail", async () => {
    const body = "HelloWorld";
    const bodyMD5 = new Uint8Array([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16]);
    const tempFileName = recorder.variable("tempfile3", getUniqueName("tempfile3"));
    const tempFileClient = fileSystemClient.getFileClient(tempFileName);

    await tempFileClient.create();
    try {
      await tempFileClient.append(body, 0, body.length, {
        transactionalContentMD5: bodyMD5,
      });
      assert.fail("Appending with incorrect MD5 should fail.");
    } catch (error) {
      assert.include(
        (error as any).message,
        "The MD5 value specified in the request did not match with the MD5 value calculated by the server",
      );
    }

    const properties = await tempFileClient.getProperties();
    assert.deepStrictEqual(properties.contentLength, 0);

    await tempFileClient.delete();
  });

  it("exists returns true on an existing file", async () => {
    const result = await fileClient.exists();
    assert.isTrue(result, "exists() should return true for an existing file");
  });

  it("exists returns false on non-existing file or directory", async () => {
    const newFileClient = fileSystemClient.getFileClient(
      recorder.variable("newFile", getUniqueName("newFile")),
    );
    const result = await newFileClient.exists();
    assert.strictEqual(result, false, "exists() should return false for a non-existing file");

    const newDirectoryClient = fileSystemClient.getDirectoryClient(
      recorder.variable("newDirectory", getUniqueName("newDirectory")),
    );
    const dirResult = await newDirectoryClient.exists();
    assert.strictEqual(
      dirResult,
      false,
      "exists() should return false for a non-existing directory",
    );
  });

  it("DataLakeDirectoryClient-createIfNotExists", async () => {
    const directoryName = recorder.variable("dir", getUniqueName("dir"));
    const directoryClient = fileSystemClient.getDirectoryClient(directoryName);
    const res = await directoryClient.createIfNotExists();
    assert.isTrue(res.succeeded);

    const res2 = await directoryClient.createIfNotExists();
    assert.isFalse(res2.succeeded);
    assert.equal(res2.errorCode, "PathAlreadyExists");
  });

  it("DataLakeFileClient-createIfNotExists", async () => {
    const res = await fileClient.createIfNotExists();
    assert.isFalse(res.succeeded);
    assert.equal(res.errorCode, "PathAlreadyExists");
  });

  it("DataLakePathClient-deleteIfExists", async () => {
    const directoryName = recorder.variable("dir", getUniqueName("dir"));
    const directoryClient = fileSystemClient.getDirectoryClient(directoryName);
    const res = await directoryClient.deleteIfExists();
    assert.isFalse(res.succeeded);
    assert.equal(res.errorCode, "PathNotFound");

    await directoryClient.create();
    const res2 = await directoryClient.deleteIfExists();
    assert.isTrue(res2.succeeded);
  });

  it("DataLakePathClient-deleteIfExists when parent not exists", async () => {
    const directoryName = recorder.variable("dir", getUniqueName("dir"));
    const directoryClient = fileSystemClient.getDirectoryClient(directoryName);
    const newFileClient = directoryClient.getFileClient(fileName);
    const res2 = await newFileClient.deleteIfExists();
    assert.isFalse(res2.succeeded);
    assert.deepStrictEqual(res2.errorCode, "PathNotFound");
  });

  it("set expiry - NeverExpire", async () => {
    await fileClient.setExpiry("NeverExpire");
    const getRes = await fileClient.getProperties();
    assert.equal(getRes.expiresOn, undefined);
  });

  it("set expiry - Absolute", async () => {
    const now = new Date(recorder.variable("now", new Date().toISOString())); // Flaky workaround for the recording to work.
    const delta = 5 * 1000;
    const expiresOn = new Date(now.getTime() + delta);
    vi.useFakeTimers();
    vi.setSystemTime(now);
    let setExpiryPromise: Promise<unknown>;
    try {
      setExpiryPromise = fileClient.setExpiry("Absolute", { expiresOn });
    } finally {
      vi.useRealTimers();
    }
    await setExpiryPromise;

    const getRes = await fileClient.getProperties();
    const recordedExpiresOn = new Date(expiresOn.getTime());
    recordedExpiresOn.setMilliseconds(0); // milliseconds dropped
    assert.equal(getRes.expiresOn?.getTime(), recordedExpiresOn.getTime());

    await delay(delta);
    assert.isFalse(await fileClient.exists());
  });

  it("set expiry - RelativeToNow", async () => {
    const delta = 1000;
    await fileClient.setExpiry("RelativeToNow", { timeToExpireInMs: delta });

    await delay(delta);
    assert.isFalse(await fileClient.exists());
  });

  it("set expiry - RelativeToCreation", async () => {
    const delta = 1000 * 3600 + 0.12;
    await fileClient.setExpiry("RelativeToCreation", { timeToExpireInMs: delta });

    const getRes = await fileClient.getProperties();
    assert.equal(getRes.expiresOn?.getTime(), getRes.createdOn!.getTime() + Math.round(delta));
  });

  it("set expiry - override", async () => {
    const delta = 1000 * 3600;
    await fileClient.setExpiry("RelativeToCreation", { timeToExpireInMs: delta });

    const getRes = await fileClient.getProperties();
    assert.equal(getRes.expiresOn?.getTime(), getRes.createdOn!.getTime() + delta);

    await fileClient.setExpiry("NeverExpire");
    const getRes2 = await fileClient.getProperties();
    assert.equal(getRes2.expiresOn, undefined);
  });

  it("set expiry - with leaseId", async () => {
    const guid = "ca761232ed4211cebacd00aa0057b223";
    const leaseClient = fileClient.getDataLakeLeaseClient(guid);
    await leaseClient.acquireLease(30);

    try {
      const delta = 1000 * 3600;
      await fileClient.setExpiry("RelativeToCreation", {
        timeToExpireInMs: delta,
        conditions: { leaseId: leaseClient.leaseId },
      });

      const getRes = await fileClient.getProperties();
      assert.equal(getRes.expiresOn?.getTime(), getRes.createdOn!.getTime() + delta);
    } finally {
      await leaseClient.releaseLease();
    }
  });

  it("set expiry - leased file without leaseId fails", async () => {
    const guid = "ca761232ed4211cebacd00aa0057b223";
    const leaseClient = fileClient.getDataLakeLeaseClient(guid);
    await leaseClient.acquireLease(30);

    try {
      let errThrown = false;
      try {
        await fileClient.setExpiry("RelativeToCreation", { timeToExpireInMs: 1000 * 3600 });
      } catch (err: any) {
        errThrown = true;
        assert.equal(err.statusCode, 412);
        assert.equal(err.details?.errorCode, "LeaseIdMissing");
      }
      assert.isTrue(errThrown, "Expected setExpiry to fail with LeaseIdMissing");
    } finally {
      await leaseClient.releaseLease();
    }
  });

  it("set expiry - leased file with mismatched leaseId fails", async () => {
    const guid = "ca761232ed4211cebacd00aa0057b223";
    const mismatchGuid = "3c7e72ebb4304526bc53d8ecef03798f";
    const leaseClient = fileClient.getDataLakeLeaseClient(guid);
    await leaseClient.acquireLease(30);

    try {
      let errThrown = false;
      try {
        await fileClient.setExpiry("RelativeToCreation", {
          timeToExpireInMs: 1000 * 3600,
          conditions: { leaseId: mismatchGuid },
        });
      } catch (err: any) {
        errThrown = true;
        assert.equal(err.statusCode, 412);
        assert.equal(err.details?.errorCode, "LeaseIdMismatchWithBlobOperation");
      }
      assert.isTrue(errThrown, "Expected setExpiry to fail with LeaseIdMismatchWithBlobOperation");
    } finally {
      await leaseClient.releaseLease();
    }
  });
});

describe("DataLakePathClient with CPK", () => {
  let fileSystemName: string;
  let fileSystemClient: DataLakeFileSystemClient;
  let fileName: string;
  let dirName: string;
  let fileClient: DataLakeFileClient;
  let dirClient: DataLakeDirectoryClient;
  const content = "Hello World";

  let recorder: Recorder;

  beforeEach(async (ctx) => {
    recorder = await createAndStartRecorder(ctx);
    const serviceClient = getDataLakeServiceClient(recorder);
    fileSystemName = recorder.variable("filesystem", getUniqueName("filesystem"));
    fileSystemClient = serviceClient.getFileSystemClient(fileSystemName);
    await fileSystemClient.createIfNotExists();
    fileName = recorder.variable("file", getUniqueName("file"));
    fileClient = fileSystemClient.getFileClient(fileName);
    dirName = recorder.variable("dir", getUniqueName("dir"));
    dirClient = fileSystemClient.getDirectoryClient(dirName);
  });

  afterEach(async () => {
    await fileSystemClient.deleteIfExists();
    await recorder.stop();
  });

  it("file create, append, flush and read with cpk", async () => {
    await fileClient.create({
      customerProvidedKey: Test_CPK_INFO,
    });
    await fileClient.append(content, 0, content.length, {
      customerProvidedKey: Test_CPK_INFO,
    });
    await fileClient.flush(content.length, {
      customerProvidedKey: Test_CPK_INFO,
    });

    const result = await fileClient.read(0, undefined, {
      customerProvidedKey: Test_CPK_INFO,
    });
    assert.deepStrictEqual(await bodyToString(result, content.length), content);
  });

  it("file getProperties with CPK", async () => {
    await fileClient.create({
      customerProvidedKey: Test_CPK_INFO,
    });

    const result = await fileClient.getProperties({
      customerProvidedKey: Test_CPK_INFO,
    });

    assert.equal(result.contentLength, 0);
  });

  it("file getProperties without CPK on a file with CPK", async () => {
    await fileClient.create({
      customerProvidedKey: Test_CPK_INFO,
    });

    let gotError = false;
    try {
      await fileClient.getProperties();
    } catch (err: any) {
      gotError = true;
      assert.equal((err as any).statusCode, 409);
    }

    assert.isTrue(gotError, "Should got an error");
  });

  it("file getProperties with CPK on a file without CPK", async () => {
    await fileClient.create();

    let gotError = false;

    try {
      await fileClient.getProperties({
        customerProvidedKey: Test_CPK_INFO,
      });
    } catch (err: any) {
      gotError = true;
      assert.equal((err as any).statusCode, 409);
    }

    assert.isTrue(gotError, "Should got an error");
  });

  it("file exists with CPK", async () => {
    await fileClient.create({
      customerProvidedKey: Test_CPK_INFO,
    });

    assert.isTrue(
      await fileClient.exists({
        customerProvidedKey: Test_CPK_INFO,
      }),
    );
  });

  it("file exists with CPK on a file without CPK", async () => {
    await fileClient.create();

    assert.isTrue(
      await fileClient.exists({
        customerProvidedKey: Test_CPK_INFO,
      }),
    );
  });

  it("file exists without CPK on a file with CPK", async () => {
    await fileClient.create({
      customerProvidedKey: Test_CPK_INFO,
    });

    assert.isTrue(await fileClient.exists());
  });

  it("file append with cpk to a file without CPK", async () => {
    await fileClient.create();

    let gotError = false;

    try {
      await fileClient.append(content, 0, content.length, {
        customerProvidedKey: Test_CPK_INFO,
      });
    } catch (err: any) {
      gotError = true;
      assert.equal((err as any).statusCode, 409);
    }

    assert.isTrue(gotError, "Should got an error");
  });

  it("file append without cpk to a file with CPK", async () => {
    await fileClient.create({
      customerProvidedKey: Test_CPK_INFO,
    });

    let gotError = false;
    try {
      await fileClient.append(content, 0, content.length);
    } catch (err: any) {
      gotError = true;
      assert.equal((err as any).statusCode, 409);
    }

    assert.isTrue(gotError, "Should got an error");
  });

  it("file flush with cpk to a file without CPK", async () => {
    await fileClient.create();
    await fileClient.append(content, 0, content.length);

    let gotError = false;
    try {
      await fileClient.flush(content.length, {
        customerProvidedKey: Test_CPK_INFO,
      });
    } catch (err: any) {
      gotError = true;
      assert.equal((err as any).statusCode, 409);
    }
    assert.isTrue(gotError, "Should got an error");
  });

  it("file flush without cpk to a file with CPK", async () => {
    await fileClient.create({
      customerProvidedKey: Test_CPK_INFO,
    });
    await fileClient.append(content, 0, content.length, {
      customerProvidedKey: Test_CPK_INFO,
    });

    let gotError = false;
    try {
      await fileClient.flush(content.length);
    } catch (err: any) {
      gotError = true;
      assert.equal((err as any).statusCode, 409);
    }
    assert.isTrue(gotError, "Should got an error");
  });

  it("file read without cpk to a file with CPK", async () => {
    await fileClient.create({
      customerProvidedKey: Test_CPK_INFO,
    });
    await fileClient.append(content, 0, content.length, {
      customerProvidedKey: Test_CPK_INFO,
    });
    await fileClient.flush(content.length, {
      customerProvidedKey: Test_CPK_INFO,
    });

    let gotError = false;
    try {
      await fileClient.read(0, undefined);
    } catch (err: any) {
      gotError = true;
      assert.equal((err as any).statusCode, 409);
    }
    assert.isTrue(gotError, "Should got an error");
  });

  it("file read with cpk to a file without CPK", async () => {
    await fileClient.create();
    await fileClient.append(content, 0, content.length);
    await fileClient.flush(content.length);

    let gotError = false;
    try {
      await fileClient.read(0, undefined, {
        customerProvidedKey: Test_CPK_INFO,
      });
    } catch (err: any) {
      gotError = true;
      assert.equal((err as any).statusCode, 409);
    }

    assert.isTrue(gotError, "Should got an error");
  });

  it("file setMetadata with CPK", async () => {
    await fileClient.create({
      customerProvidedKey: Test_CPK_INFO,
    });

    const metadata = {
      a: "a",
      b: "b",
    };
    await fileClient.setMetadata(metadata, {
      customerProvidedKey: Test_CPK_INFO,
    });
    const result = await fileClient.getProperties({
      customerProvidedKey: Test_CPK_INFO,
    });
    assert.deepStrictEqual(result.metadata, metadata);
  });

  it("file setMetadata without cpk to a file with CPK", async () => {
    await fileClient.create({
      customerProvidedKey: Test_CPK_INFO,
    });

    let gotError = false;
    try {
      await fileClient.setMetadata({});
    } catch (err: any) {
      gotError = true;
      assert.equal((err as any).statusCode, 409);
    }
    assert.isTrue(gotError, "Should got an error");
  });

  it("file setMetadata with cpk to a file without CPK", async () => {
    await fileClient.create();

    let gotError = false;
    try {
      await fileClient.setMetadata(
        {},
        {
          customerProvidedKey: Test_CPK_INFO,
        },
      );
    } catch (err: any) {
      gotError = true;
      assert.equal((err as any).statusCode, 409);
    }
    assert.isTrue(gotError, "Should got an error");
  });

  it("directory create and getProperties with CPK", async () => {
    await dirClient.create({
      customerProvidedKey: Test_CPK_INFO,
    });
    await dirClient.getProperties({
      customerProvidedKey: Test_CPK_INFO,
    });
  });

  it("directory getProperties with CPK on a directory without CPK", async () => {
    await dirClient.create();

    let gotError = false;
    try {
      await dirClient.getProperties({
        customerProvidedKey: Test_CPK_INFO,
      });
    } catch (err: any) {
      gotError = true;
      assert.equal((err as any).statusCode, 409);
    }
    assert.isTrue(gotError, "Should got an error");
  });

  it("directory getProperties without CPK on a directory with CPK", async () => {
    await dirClient.create({
      customerProvidedKey: Test_CPK_INFO,
    });

    let gotError = false;
    try {
      await dirClient.getProperties();
    } catch (err: any) {
      gotError = true;
      assert.equal((err as any).statusCode, 409);
    }
    assert.isTrue(gotError, "Should got an error");
  });

  it("directory exists with CPK", async () => {
    await dirClient.create({
      customerProvidedKey: Test_CPK_INFO,
    });
    assert.isTrue(
      await dirClient.exists({
        customerProvidedKey: Test_CPK_INFO,
      }),
    );
  });

  it("directory exists with CPK on a directory without CPK", async () => {
    await dirClient.create();
    assert.isTrue(
      await dirClient.exists({
        customerProvidedKey: Test_CPK_INFO,
      }),
    );
  });

  it("directory exists without CPK on a directory with CPK", async () => {
    await dirClient.create({
      customerProvidedKey: Test_CPK_INFO,
    });

    assert.isTrue(await dirClient.exists());
  });

  it("directory setMetadata with CPK", async () => {
    await dirClient.create({
      customerProvidedKey: Test_CPK_INFO,
    });

    const metadata = {
      a: "a",
      b: "b",
    };
    await dirClient.setMetadata(metadata, {
      customerProvidedKey: Test_CPK_INFO,
    });
    const result = await dirClient.getProperties({
      customerProvidedKey: Test_CPK_INFO,
    });
    assert.deepStrictEqual(result.metadata, {
      ...metadata,
      hdi_isfolder: "true",
    });
  });

  it("directory setMetadata without cpk to a directory with CPK", async () => {
    await dirClient.create({
      customerProvidedKey: Test_CPK_INFO,
    });

    let gotError = false;
    try {
      await dirClient.setMetadata({});
    } catch (err: any) {
      gotError = true;
      assert.equal((err as any).statusCode, 409);
    }
    assert.isTrue(gotError, "Should got an error");
  });

  it("directory setMetadata with cpk to a directory without CPK", async () => {
    await dirClient.create();

    let gotError = false;
    try {
      await dirClient.setMetadata(
        {},
        {
          customerProvidedKey: Test_CPK_INFO,
        },
      );
    } catch (err: any) {
      gotError = true;
      assert.equal((err as any).statusCode, 409);
    }
    assert.isTrue(gotError, "Should got an error");
  });
});

describe("DataLakePathClient - Encryption Scope", () => {
  let fileSystemName: string;
  let fileSystemClient: DataLakeFileSystemClient;
  let encryptionScopeName: string;

  let recorder: Recorder;

  beforeEach(async (ctx) => {
    try {
      encryptionScopeName = getEncryptionScope();
    } catch {
      ctx.skip();
    }

    recorder = await createAndStartRecorder(ctx);
    const serviceClient = getDataLakeServiceClient(recorder);
    fileSystemName = recorder.variable("filesystem", getUniqueName("filesystem"));
    fileSystemClient = serviceClient.getFileSystemClient(fileSystemName);
    await fileSystemClient.createIfNotExists({
      fileSystemEncryptionScope: {
        defaultEncryptionScope: encryptionScopeName,
        preventEncryptionScopeOverride: true,
      },
    });
  });

  afterEach(async () => {
    await fileSystemClient?.deleteIfExists();
    if (recorder) {
      await recorder.stop();
    }
  });

  it("DataLakeFileClient - getProperties should return Encryption Scope", async () => {
    const fileName = recorder.variable("file", getUniqueName("file"));
    const fileClient = fileSystemClient.getFileClient(fileName);
    await fileClient.create();
    const result = await fileClient.getProperties();
    assert.equal(result.encryptionScope, encryptionScopeName);
  });

  it("DataLakeDirectoryClient - getProperties should return Encryption Scope", async () => {
    const dirName = recorder.variable("dir", getUniqueName("dir"));
    const dirClient = fileSystemClient.getDirectoryClient(dirName);
    await dirClient.create();
    const result = await dirClient.getProperties();
    assert.equal(result.encryptionScope, encryptionScopeName);
  });
});

describe("DataLakeFileClient.setExpiry lease header", () => {
  function createCapturingClient(): {
    client: DataLakeFileClient;
    requests: WebResource[];
  } {
    const requests: WebResource[] = [];
    const httpClient: IHttpClient = {
      sendRequest: async (request: WebResource): Promise<HttpOperationResponse> => {
        requests.push(request);
        return {
          request,
          status: 200,
          headers: toHttpHeadersLike(createHttpHeaders()),
        };
      },
    };
    const client = new DataLakeFileClient(
      "https://account.dfs.core.windows.net/filesystem/file",
      newPipeline(new AnonymousCredential(), { httpClient, retryOptions: { maxTries: 1 } }),
    );
    return { client, requests };
  }

  it("sends x-ms-lease-id header when conditions.leaseId is provided without mutating options", async () => {
    const { client, requests } = createCapturingClient();
    const leaseId = "ca761232ed4211cebacd00aa0057b223";
    const options: FileSetExpiryOptions = { conditions: { leaseId } };
    const snapshot = structuredClone(options);

    await client.setExpiry("NeverExpire", options);

    assert.equal(requests.length, 1);
    assert.equal(requests[0].headers.get("x-ms-lease-id"), leaseId);
    assert.equal(requests[0].headers.get("x-ms-expiry-option"), "NeverExpire");
    assert.deepStrictEqual(options, snapshot);
  });

  it("omits x-ms-lease-id header when conditions or leaseId is undefined", async () => {
    const { client, requests } = createCapturingClient();

    await client.setExpiry("NeverExpire");
    await client.setExpiry("NeverExpire", null as unknown as FileSetExpiryOptions);
    await client.setExpiry("NeverExpire", {});
    await client.setExpiry("NeverExpire", { conditions: {} });
    await client.setExpiry("NeverExpire", { conditions: { leaseId: undefined } });

    assert.equal(requests.length, 5);
    for (const req of requests) {
      assert.isUndefined(req.headers.get("x-ms-lease-id"));
    }
  });

  it("sends empty x-ms-lease-id header when conditions.leaseId is empty string", async () => {
    const { client, requests } = createCapturingClient();

    await client.setExpiry("NeverExpire", { conditions: { leaseId: "" } });

    assert.equal(requests.length, 1);
    assert.equal(requests[0].headers.get("x-ms-lease-id"), "");
  });

  it("preserves caller requestOptions headers and overrides duplicate-cased x-ms-lease-id", async () => {
    const { client, requests } = createCapturingClient();
    const leaseId = "ca761232ed4211cebacd00aa0057b223";

    await client.setExpiry("RelativeToNow", {
      timeToExpireInMs: 5000,
      conditions: { leaseId },
      requestOptions: {
        headers: {
          "x-custom-header": "keep-me",
          "X-Ms-Expiry-Time": "1000",
          "x-ms-expiry-time": "5000",
          "x-ms-lease-id": "lower-stale",
          "X-Ms-Lease-Id": "mixed-stale",
        },
      },
    } as FileSetExpiryOptions);

    await client.setExpiry("NeverExpire", {
      conditions: { leaseId: "" },
      requestOptions: {
        headers: {
          "X-Ms-Lease-Id": "mixed-stale",
          "x-ms-lease-id": "lower-stale",
        },
      },
    } as FileSetExpiryOptions);

    assert.equal(requests.length, 2);
    assert.equal(requests[0].headers.get("x-ms-lease-id"), leaseId);
    assert.equal(requests[0].headers.get("x-custom-header"), "keep-me");
    assert.equal(requests[0].headers.get("x-ms-expiry-time"), "1000");
    assert.equal(requests[1].headers.get("x-ms-lease-id"), "");
  });
});
