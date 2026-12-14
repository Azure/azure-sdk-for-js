// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { AnonymousCredential, StorageSharedKeyCredential } from "@azure/storage-common";
import type { Tags, UserDelegationKey, BlobImmutabilityPolicyMode } from "../../src/index.js";
import {
  AccountSASPermissions,
  AccountSASResourceTypes,
  AccountSASServices,
  BlobSASPermissions,
  ContainerSASPermissions,
  ContainerClient,
  generateAccountSASQueryParameters,
  generateBlobSASQueryParameters,
  PageBlobClient,
  BlobServiceClient,
  newPipeline,
  BlobClient,
  SASProtocol,
  BlobBatch,
  AppendBlobClient,
  BlockBlobClient,
} from "../../src/index.js";
import {
  base64encode,
  configureBlobStorageClient,
  createAndStartRecorder,
  customizeRequestPolicy,
  getBSU,
  getEncryptionScope_1,
  getImmutableContainerName,
  getSignatureFromSasUrl,
  getTokenBSUWithDefaultCredential,
  getUniqueName,
  recorderEnvSetup,
  uriSanitizers,
} from "../utils/index.js";
import { delay, isLiveMode, Recorder, env } from "@azure-tools/test-recorder";
import { SERVICE_VERSION } from "../../src/utils/constants.js";
import { describe, it, assert, beforeEach, afterEach } from "vitest";
import { createTestCredential } from "@azure-tools/test-credential";
import { UserDelegationKeyCredential } from "@azure/storage-common";
import { Pipeline } from "@azure/core-rest-pipeline";

describe("Shared Access Signature (SAS) generation Node.js only", () => {
  let recorder: Recorder;
  const AZURE_TEST_TENANT_ID = "72f988bf-86f1-41af-91ab-2d7cd011db47";

  let blobServiceClient: BlobServiceClient;
  beforeEach(async (ctx) => {
    recorder = new Recorder(ctx);
    await recorder.start(recorderEnvSetup);
    await recorder.addSanitizers(
      { uriSanitizers, removeHeaderSanitizer: { headersForRemoval: ["x-ms-copy-source"] } },
      ["playback", "record"],
    );
    await recorder.setMatcher("CustomDefaultMatcher", {
      excludedHeaders: ["Accept"],
      ignoreQueryOrdering: true,
    });
    blobServiceClient = getBSU(recorder);
  });

  afterEach(async () => {
    await recorder.stop();
  });

  it("generateAccountSASQueryParameters should work", async () => {
    const now = new Date(recorder.variable("now", new Date().toISOString()));
    now.setMinutes(now.getMinutes() - 5); // Skip clock skew with server

    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setFullYear(tmr.getFullYear() + 1);

    const sharedKeyCredential = blobServiceClient.credential as StorageSharedKeyCredential;

    const sas = generateAccountSASQueryParameters(
      {
        expiresOn: tmr,
        // ipRange: {
        //   start: "0000:0000:0000:0000:0000:000:000:0000",
        //   end: "ffff:ffff:ffff:ffff:ffff:fff:fff:ffff",
        // },
        permissions: AccountSASPermissions.parse("rwdlacup"),
        protocol: SASProtocol.HttpsAndHttp,
        resourceTypes: AccountSASResourceTypes.parse("sco").toString(),
        services: AccountSASServices.parse("btqf").toString(),
        startsOn: now,
        version: "2016-05-31",
      },
      sharedKeyCredential,
    ).toString();

    const sasClient = `${blobServiceClient.url}?${sas}`;
    const serviceClientWithSAS = new BlobServiceClient(sasClient, newPipeline());
    configureBlobStorageClient(recorder, serviceClientWithSAS);
    await serviceClientWithSAS.getAccountInfo();
  });

  it("generateAccountSASQueryParameters should work with permanentDelete permission", async () => {
    const now = new Date(recorder.variable("now", new Date().toISOString()));
    now.setMinutes(now.getMinutes() - 5); // Skip clock skew with server

    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);

    const sharedKeyCredential = blobServiceClient.credential as StorageSharedKeyCredential;

    const sas = generateAccountSASQueryParameters(
      {
        expiresOn: tmr,
        // ipRange: {
        //   start: "0000:0000:0000:0000:0000:000:000:0000",
        //   end: "ffff:ffff:ffff:ffff:ffff:fff:fff:ffff",
        // },
        permissions: AccountSASPermissions.parse("rwdlacupy"),
        protocol: SASProtocol.HttpsAndHttp,
        resourceTypes: AccountSASResourceTypes.parse("sco").toString(),
        services: AccountSASServices.parse("btqf").toString(),
        startsOn: now,
      },
      sharedKeyCredential,
    ).toString();

    const sasClient = `${blobServiceClient.url}?${sas}`;
    const serviceClientWithSAS = new BlobServiceClient(sasClient, newPipeline());
    configureBlobStorageClient(recorder, serviceClientWithSAS);
    const containerName = recorder.variable("container", getUniqueName("container"));
    const containerClient = serviceClientWithSAS.getContainerClient(containerName);
    await containerClient.create();
    const blobName = recorder.variable("blobname", getUniqueName("blobname"));
    const appendBlobClient = containerClient.getAppendBlobClient(blobName);
    await appendBlobClient.create();
    await appendBlobClient.delete();
  });

  it("generateAccountSASQueryParameters should not work with invalid permission", async () => {
    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);

    const sharedKeyCredential = blobServiceClient.credential as StorageSharedKeyCredential;

    const sas = generateAccountSASQueryParameters(
      {
        expiresOn: tmr,
        permissions: AccountSASPermissions.parse("wdlcup"),
        resourceTypes: AccountSASResourceTypes.parse("sco").toString(),
        services: AccountSASServices.parse("btqf").toString(),
      },
      sharedKeyCredential,
    ).toString();

    const sasClient = `${blobServiceClient.url}?${sas}`;
    const serviceClientWithSAS = new BlobServiceClient(
      sasClient,
      newPipeline(new AnonymousCredential()),
    );
    configureBlobStorageClient(recorder, serviceClientWithSAS);

    let error;
    try {
      await serviceClientWithSAS.getProperties();
    } catch (err: any) {
      error = err;
    }

    assert.isDefined(error);
  });

  it("generateAccountSASQueryParameters should not work with invalid service", async () => {
    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);

    const sharedKeyCredential = blobServiceClient.credential as StorageSharedKeyCredential;

    const sas = generateAccountSASQueryParameters(
      {
        expiresOn: tmr,
        permissions: AccountSASPermissions.parse("rwdlacup"),
        resourceTypes: AccountSASResourceTypes.parse("sco").toString(),
        services: AccountSASServices.parse("tqf").toString(),
      },
      sharedKeyCredential,
    ).toString();

    const sasClient = `${blobServiceClient.url}?${sas}`;
    const serviceClientWithSAS = new BlobServiceClient(
      sasClient,
      newPipeline(new AnonymousCredential()),
    );
    configureBlobStorageClient(recorder, serviceClientWithSAS);

    let error;
    try {
      await serviceClientWithSAS.getProperties();
    } catch (err: any) {
      error = err;
    }

    assert.isDefined(error);
  });

  it("generateAccountSASQueryParameters should not work with invalid resource type", async () => {
    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);

    const sharedKeyCredential = blobServiceClient.credential as StorageSharedKeyCredential;

    const sas = generateAccountSASQueryParameters(
      {
        expiresOn: tmr,
        // ipRange: {
        //   start: "0000:0000:0000:0000:0000:000:000:0000",
        //   end: "ffff:ffff:ffff:ffff:ffff:fff:fff:ffff",
        // },
        permissions: AccountSASPermissions.parse("rwdlacup"),
        protocol: SASProtocol.HttpsAndHttp,
        resourceTypes: AccountSASResourceTypes.parse("co").toString(),
        services: AccountSASServices.parse("btqf").toString(),
        version: "2016-05-31",
      },
      sharedKeyCredential,
    ).toString();

    const sasClient = `${blobServiceClient.url}?${sas}`;
    const serviceClientWithSAS = new BlobServiceClient(
      sasClient,
      newPipeline(new AnonymousCredential()),
    );
    configureBlobStorageClient(recorder, serviceClientWithSAS);

    let error;
    try {
      await serviceClientWithSAS.getProperties();
    } catch (err: any) {
      error = err;
    }

    assert.isDefined(error);
  });

  it("generateAccountSASQueryParameters should work with encryption scope", async (ctx) => {
    let encryptionScopeName: string;
    try {
      encryptionScopeName = getEncryptionScope_1();
    } catch {
      ctx.skip();
      return;
    }

    const now = new Date(recorder.variable("now", new Date().toISOString()));
    now.setMinutes(now.getMinutes() - 5); // Skip clock skew with server

    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);

    const sharedKeyCredential = blobServiceClient.credential as StorageSharedKeyCredential;

    const sas = generateAccountSASQueryParameters(
      {
        expiresOn: tmr,
        // ipRange: {
        //   start: "0000:0000:0000:0000:0000:000:000:0000",
        //   end: "ffff:ffff:ffff:ffff:ffff:fff:fff:ffff",
        // },
        permissions: AccountSASPermissions.parse("rwdlacup"),
        protocol: SASProtocol.HttpsAndHttp,
        resourceTypes: AccountSASResourceTypes.parse("sco").toString(),
        services: AccountSASServices.parse("btqf").toString(),
        startsOn: now,
        encryptionScope: encryptionScopeName,
      },
      sharedKeyCredential,
    ).toString();

    const sasClient = `${blobServiceClient.url}?${sas}`;
    const serviceClientWithSAS = new BlobServiceClient(sasClient, newPipeline());
    configureBlobStorageClient(recorder, serviceClientWithSAS);

    const containerName = recorder.variable("container", getUniqueName("container"));
    const containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();

    const appendBlobName = recorder.variable("appendblob", getUniqueName("appendblob"));
    const appendBlobClient = serviceClientWithSAS
      .getContainerClient(containerName)
      .getAppendBlobClient(appendBlobName);
    await appendBlobClient.create({
      encryptionScope: encryptionScopeName,
    });

    await containerClient.delete();
  });

  it("generateBlobSASQueryParameters should work for container", async () => {
    const now = new Date(recorder.variable("now", new Date().toISOString()));
    now.setMinutes(now.getMinutes() - 5); // Skip clock skew with server

    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);

    const sharedKeyCredential = blobServiceClient.credential as StorageSharedKeyCredential;

    const containerName = recorder.variable("container", getUniqueName("container"));
    const containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();

    const containerSAS = generateBlobSASQueryParameters(
      {
        containerName: containerClient.containerName,
        expiresOn: tmr,
        // ipRange: {
        //   start: "0000:0000:0000:0000:0000:000:000:0000",
        //   end: "ffff:ffff:ffff:ffff:ffff:fff:fff:ffff",
        // },
        permissions: ContainerSASPermissions.parse("racwdl"),
        protocol: SASProtocol.HttpsAndHttp,
        startsOn: now,
        version: "2016-05-31",
      },
      sharedKeyCredential,
    );

    const sasClient = `${containerClient.url}?${containerSAS}`;
    const containerClientWithSAS = new ContainerClient(
      sasClient,
      newPipeline(new AnonymousCredential()),
    );
    configureBlobStorageClient(recorder, containerClientWithSAS);

    const result = (await containerClientWithSAS.listBlobsFlat().byPage().next()).value;
    assert.isAbove(result.serviceEndpoint.length, 0);
    assert.deepStrictEqual(result.continuationToken, "");
    await containerClient.delete();
  });

  it("generateBlobSASQueryParameters should work for virtual directory", async () => {
    const now = new Date(recorder.variable("now", new Date().toISOString()));
    now.setMinutes(now.getMinutes() - 5); // Skip clock skew with server

    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);

    const sharedKeyCredential = blobServiceClient.credential as StorageSharedKeyCredential;

    const containerName = recorder.variable("container", getUniqueName("container"));
    const containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();

    const dirName =
      recorder.variable("dir1", getUniqueName("dir1")) +
      "/" +
      recorder.variable("dir2", getUniqueName("dir2"));
    const dirClient = containerClient.getBlobClient(dirName);

    const versions = ["2020-02-10", "2020-12-06", SERVICE_VERSION];
    const blobName = recorder.variable("blob", getUniqueName("blob"));

    for (let i = 0; i < versions.length; ++i) {
      const blobSAS = generateBlobSASQueryParameters(
        {
          containerName: containerClient.containerName,
          blobName: dirName,
          isDirectory: true,
          expiresOn: tmr,
          permissions: ContainerSASPermissions.parse("racwd"),
          protocol: SASProtocol.HttpsAndHttp,
          startsOn: now,
          version: versions[i],
        },
        sharedKeyCredential,
      );

      const sasClient = `${dirClient.url}?${blobSAS}`;
      const dirClientWithSAS = new AppendBlobClient(
        sasClient,
        newPipeline(new AnonymousCredential()),
      );
      configureBlobStorageClient(recorder, dirClientWithSAS);
      await dirClientWithSAS.createIfNotExists();

      const blobClient = containerClient.getBlobClient(dirName + "/" + blobName);
      const blobClientWithSAS = new AppendBlobClient(
        `${blobClient.url}?${blobSAS}`,
        newPipeline(new AnonymousCredential()),
      );
      configureBlobStorageClient(recorder, blobClientWithSAS);
      await blobClientWithSAS.createIfNotExists();
      await blobClientWithSAS.appendBlock("hello", 5);
    }
    await containerClient.delete();
  });

  it("stageBlock with create permission should work", async () => {
    const now = new Date(recorder.variable("now", new Date().toISOString()));
    now.setMinutes(now.getMinutes() - 5); // Skip clock skew with server

    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);

    const sharedKeyCredential = blobServiceClient.credential as StorageSharedKeyCredential;

    const containerName = recorder.variable("container", getUniqueName("container"));
    const containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();
    const blobName = recorder.variable("blob", getUniqueName("blob"));

    const blobSAS = generateBlobSASQueryParameters(
      {
        containerName: containerClient.containerName,
        blobName: blobName,
        isDirectory: true,
        expiresOn: tmr,
        permissions: ContainerSASPermissions.parse("c"),
        protocol: SASProtocol.HttpsAndHttp,
        startsOn: now,
      },
      sharedKeyCredential,
    );

    const blobClient = containerClient.getBlobClient(blobName);
    const blobClientWithSAS = new BlockBlobClient(
      `${blobClient.url}?${blobSAS}`,
      newPipeline(new AnonymousCredential()),
    );
    configureBlobStorageClient(recorder, blobClientWithSAS);
    const body = "HelloWorld";
    await blobClientWithSAS.stageBlock(base64encode("1"), body, body.length);
    await blobClientWithSAS.stageBlock(base64encode("2"), body, body.length);

    await blobClientWithSAS.commitBlockList([base64encode("1"), base64encode("2")]);
    await containerClient.delete();
  });

  it("stageBlockFromURL with create permission should work", async () => {
    const now = new Date(recorder.variable("now", new Date().toISOString()));
    now.setMinutes(now.getMinutes() - 5); // Skip clock skew with server

    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);

    const sharedKeyCredential = blobServiceClient.credential as StorageSharedKeyCredential;

    const containerName = recorder.variable("container", getUniqueName("container"));
    const containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();
    const sourceBlobName = recorder.variable("sourceblob", getUniqueName("sourceblob"));
    const sourceBlobClient = containerClient.getBlockBlobClient(sourceBlobName);
    const content = "Hello, world";
    await sourceBlobClient.upload(content, content.length);

    const sourceBlobSAS = generateBlobSASQueryParameters(
      {
        containerName: containerClient.containerName,
        blobName: sourceBlobName,
        expiresOn: tmr,
        permissions: ContainerSASPermissions.parse("r"),
        protocol: SASProtocol.HttpsAndHttp,
        startsOn: now,
      },
      sharedKeyCredential,
    );

    const sourceBlobUrl = `${sourceBlobClient.url}?${sourceBlobSAS}`;

    const blobName = recorder.variable("blob", getUniqueName("blob"));
    const blobClient = containerClient.getBlobClient(blobName);

    const blobSAS = generateBlobSASQueryParameters(
      {
        containerName: containerClient.containerName,
        blobName: blobName,
        expiresOn: tmr,
        permissions: ContainerSASPermissions.parse("c"),
        protocol: SASProtocol.HttpsAndHttp,
        startsOn: now,
      },
      sharedKeyCredential,
    );

    const blobClientWithSAS = new BlockBlobClient(
      `${blobClient.url}?${blobSAS}`,
      newPipeline(new AnonymousCredential()),
    );
    configureBlobStorageClient(recorder, blobClientWithSAS);
    await blobClientWithSAS.stageBlockFromURL(base64encode("1"), sourceBlobUrl);
    await blobClientWithSAS.commitBlockList([base64encode("1")]);
    await containerClient.delete();
  });

  it("generateBlobSASQueryParameters should work with encryption scope for container", async (ctx) => {
    let encryptionScopeName: string;
    try {
      encryptionScopeName = getEncryptionScope_1();
    } catch {
      ctx.skip();
      return;
    }

    const now = new Date(recorder.variable("now", new Date().toISOString()));
    now.setMinutes(now.getMinutes() - 5); // Skip clock skew with server

    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);

    const sharedKeyCredential = blobServiceClient.credential as StorageSharedKeyCredential;

    const containerName = recorder.variable("container", getUniqueName("container"));
    const containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();

    const containerSAS = generateBlobSASQueryParameters(
      {
        containerName: containerClient.containerName,
        expiresOn: tmr,
        // ipRange: {
        //   start: "0000:0000:0000:0000:0000:000:000:0000",
        //   end: "ffff:ffff:ffff:ffff:ffff:fff:fff:ffff",
        // },
        permissions: ContainerSASPermissions.parse("racwdl"),
        protocol: SASProtocol.HttpsAndHttp,
        startsOn: now,
        version: "2020-12-06",
        encryptionScope: encryptionScopeName,
      },
      sharedKeyCredential,
    );

    const sasClient = `${containerClient.url}?${containerSAS}`;
    const containerClientWithSAS = new ContainerClient(
      sasClient,
      newPipeline(new AnonymousCredential()),
    );
    configureBlobStorageClient(recorder, containerClientWithSAS);

    const appendBlobName = recorder.variable("appendblob", getUniqueName("appendblob"));
    const appendBlobClient = containerClientWithSAS.getAppendBlobClient(appendBlobName);
    await appendBlobClient.create({
      encryptionScope: encryptionScopeName,
    });
    await containerClient.delete();
  });

  it("generateBlobSASQueryParameters should work for blob with previous API version", async () => {
    const now = new Date(recorder.variable("now", new Date().toISOString()));
    now.setMinutes(now.getMinutes() - 5); // Skip clock skew with server

    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);

    const sharedKeyCredential = blobServiceClient.credential as StorageSharedKeyCredential;

    const containerName = recorder.variable("container", getUniqueName("container"));
    const containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();
    const blobName = recorder.variable("blob", getUniqueName("blob"));
    const blobClient = containerClient.getPageBlobClient(blobName);
    await blobClient.create(1024, {
      blobHTTPHeaders: {
        blobContentType: "content-type-original",
      },
    });

    const blobSAS = generateBlobSASQueryParameters(
      {
        blobName: blobClient.name,
        cacheControl: "cache-control-override",
        containerName: blobClient.containerName,
        contentDisposition: "content-disposition-override",
        contentEncoding: "content-encoding-override",
        contentLanguage: "content-language-override",
        contentType: "content-type-override",
        expiresOn: tmr,
        // ipRange: {
        //   start: "0000:0000:0000:0000:0000:000:000:0000",
        //   end: "ffff:ffff:ffff:ffff:ffff:fff:fff:ffff",
        // },
        permissions: BlobSASPermissions.parse("racwd"),
        protocol: SASProtocol.HttpsAndHttp,
        startsOn: now,
        version: "2016-05-31",
      },
      sharedKeyCredential,
    );

    const sasClient = `${blobClient.url}?${blobSAS}`;
    const blobClientWithSAS = new PageBlobClient(sasClient, newPipeline(new AnonymousCredential()));
    configureBlobStorageClient(recorder, blobClientWithSAS);

    const properties = await blobClientWithSAS.getProperties();
    assert.equal(properties.cacheControl, "cache-control-override");
    assert.equal(properties.contentDisposition, "content-disposition-override");
    assert.equal(properties.contentEncoding, "content-encoding-override");
    assert.equal(properties.contentLanguage, "content-language-override");
    assert.equal(properties.contentType, "content-type-override");

    await containerClient.delete();
  });

  it("generateBlobSASQueryParameters should work for blob", async () => {
    const now = new Date(recorder.variable("now", new Date().toISOString()));
    now.setMinutes(now.getMinutes() - 5); // Skip clock skew with server

    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);

    const sharedKeyCredential = blobServiceClient.credential as StorageSharedKeyCredential;

    const containerName = recorder.variable("container", getUniqueName("container"));
    const containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();

    const blobName = recorder.variable("blob", getUniqueName("blob"));
    const blobClient = containerClient.getPageBlobClient(blobName);
    await blobClient.create(1024, {
      blobHTTPHeaders: {
        blobContentType: "content-type-original",
      },
    });

    const blobSAS = generateBlobSASQueryParameters(
      {
        blobName: blobClient.name,
        cacheControl: "cache-control-override",
        containerName: blobClient.containerName,
        contentDisposition: "content-disposition-override",
        contentEncoding: "content-encoding-override",
        contentLanguage: "content-language-override",
        contentType: "content-type-override",
        expiresOn: tmr,
        // ipRange: {
        //   start: "0000:0000:0000:0000:0000:000:000:0000",
        //   end: "ffff:ffff:ffff:ffff:ffff:fff:fff:ffff",
        // },
        permissions: BlobSASPermissions.parse("racwd"),
        protocol: SASProtocol.HttpsAndHttp,
        startsOn: now,
      },
      sharedKeyCredential,
    );

    const sasURL = `${blobClient.url}?${blobSAS}`;
    const blobClientWithSAS = new PageBlobClient(sasURL, newPipeline(new AnonymousCredential()));
    configureBlobStorageClient(recorder, blobClientWithSAS);

    const properties = await blobClientWithSAS.getProperties();
    assert.equal(properties.cacheControl, "cache-control-override");
    assert.equal(properties.contentDisposition, "content-disposition-override");
    assert.equal(properties.contentEncoding, "content-encoding-override");
    assert.equal(properties.contentLanguage, "content-language-override");
    assert.equal(properties.contentType, "content-type-override");

    await containerClient.delete();
  });

  it("generateBlobSASQueryParameters should work for blob with permanentDelete permission", async () => {
    const now = new Date(recorder.variable("now", new Date().toISOString()));
    now.setMinutes(now.getMinutes() - 5); // Skip clock skew with server

    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);

    const sharedKeyCredential = blobServiceClient.credential as StorageSharedKeyCredential;

    const containerName = recorder.variable("container", getUniqueName("container"));
    const containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();

    const blobName = recorder.variable("blob", getUniqueName("blob"));
    const blobClient = containerClient.getPageBlobClient(blobName);
    await blobClient.create(1024);

    const blobSAS = generateBlobSASQueryParameters(
      {
        blobName: blobClient.name,
        containerName: blobClient.containerName,
        expiresOn: tmr,
        // ipRange: {
        //   start: "0000:0000:0000:0000:0000:000:000:0000",
        //   end: "ffff:ffff:ffff:ffff:ffff:fff:fff:ffff",
        // },
        permissions: BlobSASPermissions.parse("racwdy"),
        protocol: SASProtocol.HttpsAndHttp,
        startsOn: now,
      },
      sharedKeyCredential,
    );

    const sasURL = `${blobClient.url}?${blobSAS}`;
    const blobClientWithSAS = new PageBlobClient(sasURL, newPipeline(new AnonymousCredential()));
    configureBlobStorageClient(recorder, blobClientWithSAS);
    await blobClientWithSAS.delete();

    await containerClient.delete();
  });

  it("generateBlobSASQueryParameters should work with encryption scope for blob", async (ctx) => {
    let encryptionScopeName: string;
    try {
      encryptionScopeName = getEncryptionScope_1();
    } catch {
      ctx.skip();
      return;
    }

    const now = new Date(recorder.variable("now", new Date().toISOString()));
    now.setMinutes(now.getMinutes() - 5); // Skip clock skew with server

    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);

    const sharedKeyCredential = blobServiceClient.credential as StorageSharedKeyCredential;

    const containerName = recorder.variable("container", getUniqueName("container"));
    const containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();

    const blobName = recorder.variable("blob", getUniqueName("blob"));
    const blobClient = containerClient.getPageBlobClient(blobName);

    const blobSAS = generateBlobSASQueryParameters(
      {
        blobName: blobClient.name,
        cacheControl: "cache-control-override",
        containerName: blobClient.containerName,
        contentDisposition: "content-disposition-override",
        contentEncoding: "content-encoding-override",
        contentLanguage: "content-language-override",
        contentType: "content-type-override",
        expiresOn: tmr,
        // ipRange: {
        //   start: "0000:0000:0000:0000:0000:000:000:0000",
        //   end: "ffff:ffff:ffff:ffff:ffff:fff:fff:ffff",
        // },
        permissions: BlobSASPermissions.parse("racwd"),
        protocol: SASProtocol.HttpsAndHttp,
        startsOn: now,
      },
      sharedKeyCredential,
    );

    const sasURL = `${blobClient.url}?${blobSAS}`;
    const blobClientWithSAS = new PageBlobClient(sasURL, newPipeline(new AnonymousCredential()));
    configureBlobStorageClient(recorder, blobClientWithSAS);
    await blobClientWithSAS.create(1024, {
      blobHTTPHeaders: {
        blobContentType: "content-type-original",
      },
      encryptionScope: encryptionScopeName,
    });

    const properties = await blobClientWithSAS.getProperties();
    assert.equal(properties.cacheControl, "cache-control-override");
    assert.equal(properties.contentDisposition, "content-disposition-override");
    assert.equal(properties.contentEncoding, "content-encoding-override");
    assert.equal(properties.contentLanguage, "content-language-override");
    assert.equal(properties.contentType, "content-type-override");

    await containerClient.delete();
  });

  it("generateBlobSASQueryParameters should work for blob tags", async () => {
    const now = new Date(recorder.variable("now", new Date().toISOString()));
    now.setMinutes(now.getMinutes() - 5); // Skip clock skew with server

    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);

    const sharedKeyCredential = blobServiceClient.credential as StorageSharedKeyCredential;

    const containerName = recorder.variable("container", getUniqueName("container"));
    const containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();

    const blobName = recorder.variable("blob", getUniqueName("blob"));
    const blobClient = containerClient.getPageBlobClient(blobName);
    await blobClient.create(1024, {
      blobHTTPHeaders: {
        blobContentType: "content-type-original",
      },
    });

    const blobSAS = generateBlobSASQueryParameters(
      {
        blobName: blobClient.name,
        cacheControl: "cache-control-override",
        containerName: blobClient.containerName,
        contentDisposition: "content-disposition-override",
        contentEncoding: "content-encoding-override",
        contentLanguage: "content-language-override",
        contentType: "content-type-override",
        expiresOn: tmr,
        // ipRange: {
        //   start: "0000:0000:0000:0000:0000:000:000:0000",
        //   end: "ffff:ffff:ffff:ffff:ffff:fff:fff:ffff",
        // },
        permissions: BlobSASPermissions.parse("racwdt"),
        protocol: SASProtocol.HttpsAndHttp,
        startsOn: now,
      },
      sharedKeyCredential,
    );

    const sasURL = `${blobClient.url}?${blobSAS}`;
    const blobClientWithSAS = new PageBlobClient(sasURL, newPipeline(new AnonymousCredential()));
    configureBlobStorageClient(recorder, blobClientWithSAS);

    const tags = {
      tag1: "val1",
      tag2: "val2",
    };
    await blobClientWithSAS.setTags(tags);

    const properties = await blobClientWithSAS.getProperties();
    assert.equal(properties.cacheControl, "cache-control-override");
    assert.equal(properties.contentDisposition, "content-disposition-override");
    assert.equal(properties.contentEncoding, "content-encoding-override");
    assert.equal(properties.contentLanguage, "content-language-override");
    assert.equal(properties.contentType, "content-type-override");

    await containerClient.delete();
  });

  it("generateBlobSASQueryParameters should work for container for blob tags", async () => {
    const now = new Date(recorder.variable("now", new Date().toISOString()));
    now.setMinutes(now.getMinutes() - 5); // Skip clock skew with server

    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);

    const sharedKeyCredential = blobServiceClient.credential as StorageSharedKeyCredential;

    const containerName = recorder.variable("container", getUniqueName("container"));
    const containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();

    const blobName = recorder.variable("blob", getUniqueName("blob"));
    const blobClient = containerClient.getPageBlobClient(blobName);
    await blobClient.create(1024, {
      blobHTTPHeaders: {
        blobContentType: "content-type-original",
      },
    });

    const blobSAS = generateBlobSASQueryParameters(
      {
        cacheControl: "cache-control-override",
        containerName: blobClient.containerName,
        contentDisposition: "content-disposition-override",
        contentEncoding: "content-encoding-override",
        contentLanguage: "content-language-override",
        contentType: "content-type-override",
        expiresOn: tmr,
        // ipRange: {
        //   start: "0000:0000:0000:0000:0000:000:000:0000",
        //   end: "ffff:ffff:ffff:ffff:ffff:fff:fff:ffff",
        // },
        permissions: BlobSASPermissions.parse("racwdt"),
        protocol: SASProtocol.HttpsAndHttp,
        startsOn: now,
      },
      sharedKeyCredential,
    );

    const sasURL = `${blobClient.url}?${blobSAS}`;
    const blobClientWithSAS = new PageBlobClient(sasURL, newPipeline(new AnonymousCredential()));
    configureBlobStorageClient(recorder, blobClientWithSAS);

    const tags = {
      tag1: "val1",
      tag2: "val2",
    };
    await blobClientWithSAS.setTags(tags);

    const properties = await blobClientWithSAS.getProperties();
    assert.equal(properties.cacheControl, "cache-control-override");
    assert.equal(properties.contentDisposition, "content-disposition-override");
    assert.equal(properties.contentEncoding, "content-encoding-override");
    assert.equal(properties.contentLanguage, "content-language-override");
    assert.equal(properties.contentType, "content-type-override");

    await containerClient.delete();
  });

  it("generateBlobSASQueryParameters should work for blob snapshot", async () => {
    const now = new Date(recorder.variable("now", new Date().toISOString()));
    now.setMinutes(now.getMinutes() - 5); // Skip clock skew with server

    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);

    const sharedKeyCredential = blobServiceClient.credential as StorageSharedKeyCredential;

    const containerName = recorder.variable("container", getUniqueName("container"));
    const containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();

    const blobName = recorder.variable("blob", getUniqueName("blob"));
    const blobClient = containerClient.getPageBlobClient(blobName);
    await blobClient.create(1024, {
      blobHTTPHeaders: {
        blobContentType: "content-type-original",
      },
    });

    const response = await blobClient.createSnapshot();

    const blobSAS = generateBlobSASQueryParameters(
      {
        blobName: blobClient.name,
        cacheControl: "cache-control-override",
        containerName: blobClient.containerName,
        contentDisposition: "content-disposition-override",
        contentEncoding: "content-encoding-override",
        contentLanguage: "content-language-override",
        contentType: "content-type-override",
        expiresOn: tmr,
        // ipRange: {
        //   start: "0000:0000:0000:0000:0000:000:000:0000",
        //   end: "ffff:ffff:ffff:ffff:ffff:fff:fff:ffff",
        // },
        permissions: BlobSASPermissions.parse("racwd"),
        protocol: SASProtocol.HttpsAndHttp,
        startsOn: now,
        snapshotTime: response.snapshot,
      },
      sharedKeyCredential,
    );

    const sasURL = `${blobClient.withSnapshot(response.snapshot!).url}&${blobSAS}`;
    const blobClientWithSAS = new PageBlobClient(sasURL, newPipeline(new AnonymousCredential()));
    configureBlobStorageClient(recorder, blobClientWithSAS);

    const properties = await blobClientWithSAS.getProperties();
    assert.equal(properties.cacheControl, "cache-control-override");
    assert.equal(properties.contentDisposition, "content-disposition-override");
    assert.equal(properties.contentEncoding, "content-encoding-override");
    assert.equal(properties.contentLanguage, "content-language-override");
    assert.equal(properties.contentType, "content-type-override");

    await containerClient.delete();
  });

  it("generateBlobSASQueryParameters should work for blob snapshot with permanentDelete permission", async () => {
    const now = new Date(recorder.variable("now", new Date().toISOString()));
    now.setMinutes(now.getMinutes() - 5); // Skip clock skew with server

    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);

    const sharedKeyCredential = blobServiceClient.credential as StorageSharedKeyCredential;

    const containerName = recorder.variable("container", getUniqueName("container"));
    const containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();

    const blobName = recorder.variable("blob", getUniqueName("blob"));
    const blobClient = containerClient.getPageBlobClient(blobName);
    await blobClient.create(1024);

    const response = await blobClient.createSnapshot();

    const blobSAS = generateBlobSASQueryParameters(
      {
        blobName: blobClient.name,
        cacheControl: "cache-control-override",
        containerName: blobClient.containerName,
        contentDisposition: "content-disposition-override",
        contentEncoding: "content-encoding-override",
        contentLanguage: "content-language-override",
        contentType: "content-type-override",
        expiresOn: tmr,
        // ipRange: {
        //   start: "0000:0000:0000:0000:0000:000:000:0000",
        //   end: "ffff:ffff:ffff:ffff:ffff:fff:fff:ffff",
        // },
        permissions: BlobSASPermissions.parse("racwdy"),
        protocol: SASProtocol.HttpsAndHttp,
        startsOn: now,
        snapshotTime: response.snapshot,
      },
      sharedKeyCredential,
    );

    const sasURL = `${blobClient.withSnapshot(response.snapshot!).url}&${blobSAS}`;
    const blobClientWithSAS = new PageBlobClient(sasURL, newPipeline(new AnonymousCredential()));
    configureBlobStorageClient(recorder, blobClientWithSAS);

    await blobClientWithSAS.delete();
    await containerClient.delete();
  });

  it("generateBlobSASQueryParameters should work for blob with special namings", async () => {
    const now = new Date(recorder.variable("now", new Date().toISOString()));
    now.setMinutes(now.getMinutes() - 5); // Skip clock skew with server

    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);

    const sharedKeyCredential = blobServiceClient.credential as StorageSharedKeyCredential;

    const containerName = recorder.variable(
      "container-with-dash",
      getUniqueName("container-with-dash"),
    );
    const containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();

    // NOTICE: Azure Storage Server will replace "\" with "/" in the blob names
    const blobName = recorder.variable(
      "////Upper/blob/empty /adir/./adir1/../another 汉字 ру́сский язы́к ру́сский язы́к عربي/عربى にっぽんご/にほんご . special ~!@#$%^&*()_+`1234567890-={}|[]\\:\";'<>?,/'",
      getUniqueName(
        "////Upper/blob/empty /another 汉字 ру́сский язы́к ру́сский язы́к عربي/عربى にっぽんご/にほんご . special ~!@#$%^&*()_+`1234567890-={}|[]\\:\";'<>?,/'",
      ),
    );
    const blobClient = containerClient.getPageBlobClient(blobName);
    await blobClient.create(1024, {
      blobHTTPHeaders: {
        blobContentType: "content-type-original",
      },
    });
    const blobSAS = generateBlobSASQueryParameters(
      {
        blobName: blobClient.name,
        cacheControl: "cache-control-override",
        containerName: blobClient.containerName,
        contentDisposition: "content-disposition-override",
        contentEncoding: "content-encoding-override",
        contentLanguage: "content-language-override",
        contentType: "content-type-override",
        expiresOn: tmr,
        // ipRange: {
        //   start: "0000:0000:0000:0000:0000:000:000:0000",
        //   end: "ffff:ffff:ffff:ffff:ffff:fff:fff:ffff",
        // },
        permissions: BlobSASPermissions.parse("racwd"),
        protocol: SASProtocol.HttpsAndHttp,
        startsOn: now,
        version: "2016-05-31",
      },
      sharedKeyCredential,
    );

    const sasClient = `${blobClient.url}?${blobSAS}`;
    const blobClientWithSAS = new PageBlobClient(sasClient, newPipeline(new AnonymousCredential()));
    configureBlobStorageClient(recorder, blobClientWithSAS);

    const properties = await blobClientWithSAS.getProperties();
    assert.equal(properties.cacheControl, "cache-control-override");
    assert.equal(properties.contentDisposition, "content-disposition-override");
    assert.equal(properties.contentEncoding, "content-encoding-override");
    assert.equal(properties.contentLanguage, "content-language-override");
    assert.equal(properties.contentType, "content-type-override");

    await containerClient.delete();
  });

  it("generateBlobSASQueryParameters should work for blob with container SAS using access policy", async () => {
    const now = new Date(recorder.variable("now", new Date().toISOString()));
    now.setMinutes(now.getMinutes() - 5); // Skip clock skew with server

    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);

    const sharedKeyCredential = blobServiceClient.credential as StorageSharedKeyCredential;

    const containerName = recorder.variable("container", getUniqueName("container"));
    const containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();

    const blobName = recorder.variable("blob", getUniqueName("blob"));
    const blobClient = containerClient.getPageBlobClient(blobName);
    await blobClient.create(1024);

    const id = "unique-id";
    await containerClient.setAccessPolicy(undefined, [
      {
        accessPolicy: {
          expiresOn: tmr,
          startsOn: now,
        },
        id,
      },
    ]);

    /*
     * When you establish a stored access policy on a container, it may take up to 30 seconds to take effect.
     * During this interval, a shared access signature that is associated with the stored access policy will
     * fail with status code 403 (Forbidden), until the access policy becomes active.
     * More details: https://learn.microsoft.com/rest/api/storageservices/set-container-acl
     * Note: delay in recorder module only take effect in live and recording mode.
     */
    await delay(30 * 1000);

    const blobSAS = generateBlobSASQueryParameters(
      {
        containerName,
        permissions: ContainerSASPermissions.parse("racwdl"),
        identifier: id,
      },
      sharedKeyCredential,
    );

    const sasClient = `${blobClient.url}?${blobSAS}`;
    const blobClientWithSAS = new PageBlobClient(sasClient, newPipeline(new AnonymousCredential()));
    configureBlobStorageClient(recorder, blobClientWithSAS);

    await blobClientWithSAS.getProperties();
    await containerClient.delete();
  });

  it("generateBlobSASQueryParameters should work for blob with blob SAS using access policy", async () => {
    const now = new Date(recorder.variable("now", new Date().toISOString()));
    now.setMinutes(now.getMinutes() - 5); // Skip clock skew with server

    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);

    const sharedKeyCredential = blobServiceClient.credential as StorageSharedKeyCredential;

    const containerName = recorder.variable("container", getUniqueName("container"));
    const containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();

    const blobName = recorder.variable("blob", getUniqueName("blob"));
    const blobClient = containerClient.getPageBlobClient(blobName);
    await blobClient.create(1024);

    const id = "unique-id";
    await containerClient.setAccessPolicy(undefined, [
      {
        accessPolicy: {
          expiresOn: tmr,
          permissions: ContainerSASPermissions.parse("racwdl").toString(),
          startsOn: now,
        },
        id,
      },
    ]);

    /*
     * When you establish a stored access policy on a container, it may take up to 30 seconds to take effect.
     * During this interval, a shared access signature that is associated with the stored access policy will
     * fail with status code 403 (Forbidden), until the access policy becomes active.
     * More details: https://learn.microsoft.com/rest/api/storageservices/set-container-acl
     * Note: delay in recorder module only take effect in live and recording mode.
     */
    await delay(30 * 1000);

    const blobSAS = generateBlobSASQueryParameters(
      {
        blobName: blobName,
        containerName: containerName,
        identifier: id,
      },
      sharedKeyCredential,
    );

    const sasClient = `${blobClient.url}?${blobSAS}`;
    const blobClientWithSAS = new PageBlobClient(sasClient, newPipeline(new AnonymousCredential()));
    configureBlobStorageClient(recorder, blobClientWithSAS);

    await blobClientWithSAS.getProperties();
    await containerClient.delete();
  });

  it("GenerateUserDelegationSAS should work for container with all configurations", async (ctx) => {
    // Try to get BlobServiceClient object with DefaultCredential
    // when AZURE_CLIENT_ID, AZURE_TENANT_ID, AZURE_CLIENT_SECRET environment variables are set
    let blobServiceClientWithToken: BlobServiceClient;
    try {
      blobServiceClientWithToken = getTokenBSUWithDefaultCredential(recorder);
    } catch {
      // Requires bearer token for this case which cannot be generated in the runtime
      // Make sure this case passed in sanity test
      ctx.skip();
    }

    const now = new Date(recorder.variable("now", new Date().toISOString()));
    now.setHours(now.getHours() - 1);
    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);
    const userDelegationKey = await blobServiceClientWithToken!.getUserDelegationKey(now, tmr);

    const sharedKeyCredential = blobServiceClient.credential as StorageSharedKeyCredential;

    const accountName = sharedKeyCredential.accountName;

    const containerName = recorder.variable("container", getUniqueName("container"));
    const containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();

    const containerSAS = generateBlobSASQueryParameters(
      {
        containerName: containerClient.containerName,
        expiresOn: tmr,
        // ipRange: {
        //   start: "0000:0000:0000:0000:0000:000:000:0000",
        //   end: "ffff:ffff:ffff:ffff:ffff:fff:fff:ffff",
        // },
        permissions: ContainerSASPermissions.parse("racwdl"),
        protocol: SASProtocol.HttpsAndHttp,
        startsOn: now,
        version: SERVICE_VERSION,
      },
      userDelegationKey,
      accountName,
    );

    const sasClient = `${containerClient.url}?${containerSAS}`;
    const containerClientWithSAS = new ContainerClient(
      sasClient,
      newPipeline(new AnonymousCredential()),
    );
    configureBlobStorageClient(recorder, containerClientWithSAS);

    const result = (await containerClientWithSAS.listBlobsFlat().byPage().next()).value;
    assert.isAbove(result.serviceEndpoint.length, 0);
    assert.deepStrictEqual(result.continuationToken, "");
    await containerClient.delete();
  });

  it("GenerateUserDelegationSAS should work for virtual directory", async (ctx) => {
    // Try to get BlobServiceClient object with DefaultCredential
    // when AZURE_CLIENT_ID, AZURE_TENANT_ID, AZURE_CLIENT_SECRET environment variables are set
    let blobServiceClientWithToken: BlobServiceClient;
    try {
      blobServiceClientWithToken = getTokenBSUWithDefaultCredential(recorder);
    } catch {
      // Requires bearer token for this case which cannot be generated in the runtime
      // Make sure this case passed in sanity test
      ctx.skip();
    }

    const now = new Date(recorder.variable("now", new Date().toISOString()));
    now.setHours(now.getHours() - 1);
    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);
    const userDelegationKey = await blobServiceClientWithToken!.getUserDelegationKey(now, tmr);

    const sharedKeyCredential = blobServiceClient.credential as StorageSharedKeyCredential;

    const accountName = sharedKeyCredential.accountName;

    const containerName = recorder.variable("container", getUniqueName("container"));
    const containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();

    const dirName = recorder.variable("dir", getUniqueName("dir"));
    const dirClient = containerClient.getBlobClient(dirName);

    const versions = ["2020-02-10", "2020-12-06", "2025-07-05", "2026-04-06", SERVICE_VERSION];
    const blobName = recorder.variable("blob", getUniqueName("blob"));

    for (let i = 0; i < versions.length; ++i) {
      const blobSAS = generateBlobSASQueryParameters(
        {
          containerName: containerClient.containerName,
          expiresOn: tmr,
          // ipRange: {
          //   start: "0000:0000:0000:0000:0000:000:000:0000",
          //   end: "ffff:ffff:ffff:ffff:ffff:fff:fff:ffff",
          // },
          permissions: ContainerSASPermissions.parse("racwd"),
          protocol: SASProtocol.HttpsAndHttp,
          startsOn: now,
          version: versions[i],
        },
        userDelegationKey,
        accountName,
      );

      const sasClient = `${dirClient.url}?${blobSAS}`;
      const dirClientWithSAS = new AppendBlobClient(
        sasClient,
        newPipeline(new AnonymousCredential()),
      );
      configureBlobStorageClient(recorder, dirClientWithSAS);
      await dirClientWithSAS.createIfNotExists();

      const blobClient = containerClient.getBlobClient(dirName + "/" + blobName);
      const blobClientWithSAS = new AppendBlobClient(
        `${blobClient.url}?${blobSAS}`,
        newPipeline(new AnonymousCredential()),
      );
      configureBlobStorageClient(recorder, blobClientWithSAS);
      await blobClientWithSAS.createIfNotExists();
      await blobClientWithSAS.appendBlock("hello", 5);
    }

    await containerClient.delete();
  });

  it("GenerateUserDelegationSAS should work for container with minimum parameters", async (ctx) => {
    // Try to get BlobServiceClient object with DefaultCredential
    // when AZURE_CLIENT_ID, AZURE_TENANT_ID, AZURE_CLIENT_SECRET environment variables are set
    let blobServiceClientWithToken: BlobServiceClient;
    try {
      blobServiceClientWithToken = getTokenBSUWithDefaultCredential(recorder);
    } catch {
      // Requires bearer token for this case which cannot be generated in the runtime
      // Make sure this case passed in sanity test
      ctx.skip();
    }

    const now = new Date(recorder.variable("now", new Date().toISOString()));
    now.setHours(now.getHours() - 1);
    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);
    const userDelegationKey = await blobServiceClientWithToken!.getUserDelegationKey(now, tmr);

    const sharedKeyCredential = blobServiceClient.credential as StorageSharedKeyCredential;

    const accountName = sharedKeyCredential.accountName;

    const containerName = recorder.variable("container", getUniqueName("container"));
    const containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();

    const containerSAS = generateBlobSASQueryParameters(
      {
        containerName: containerClient.containerName,
        expiresOn: tmr,
        permissions: ContainerSASPermissions.parse("racwdl"),
      },
      userDelegationKey,
      accountName,
    );

    const sasClient = `${containerClient.url}?${containerSAS}`;
    const containerClientWithSAS = new ContainerClient(
      sasClient,
      newPipeline(new AnonymousCredential()),
    );
    configureBlobStorageClient(recorder, containerClientWithSAS);

    const result = (await containerClientWithSAS.listBlobsFlat().byPage().next()).value;
    assert.isAbove(result.serviceEndpoint.length, 0);
    assert.deepStrictEqual(result.continuationToken, "");
    await containerClient.delete();
  });

  function parseJwt(token: string) {
    return JSON.parse(Buffer.from(token.split(".")[1], "base64").toString());
  }

  it("GenerateUserDelegationSAS with skuoid should work for container", async (ctx) => {
    if (!isLiveMode()) {
      // The token is sanitized in recording, we cannot get the object id from it.
      ctx.skip();
    }

    // Try to get BlobServiceClient object with DefaultCredential
    // when AZURE_CLIENT_ID, AZURE_TENANT_ID, AZURE_CLIENT_SECRET environment variables are set
    let blobServiceClientWithToken: BlobServiceClient;
    try {
      blobServiceClientWithToken = getTokenBSUWithDefaultCredential(recorder);
    } catch {
      // Requires bearer token for this case which cannot be generated in the runtime
      // Make sure this case passed in sanity test
      ctx.skip();
    }
    const credential = createTestCredential();
    const token = (await credential.getToken("https://storage.azure.com/.default"))?.token;
    const jwtObj = parseJwt(token!);

    const now = new Date(recorder.variable("now", new Date().toISOString()));
    now.setHours(now.getHours() - 1);
    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);
    const userDelegationKey = await blobServiceClientWithToken!.getUserDelegationKey(now, tmr);

    const sharedKeyCredential = blobServiceClient.credential as StorageSharedKeyCredential;

    const accountName = sharedKeyCredential.accountName;

    const containerName = recorder.variable("container", getUniqueName("container"));
    const containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();

    const containerSAS = generateBlobSASQueryParameters(
      {
        containerName: containerClient.containerName,
        expiresOn: tmr,
        // ipRange: {
        //   start: "0000:0000:0000:0000:0000:000:000:0000",
        //   end: "ffff:ffff:ffff:ffff:ffff:fff:fff:ffff",
        // },
        permissions: ContainerSASPermissions.parse("racwdl"),
        protocol: SASProtocol.HttpsAndHttp,
        startsOn: now,
        version: SERVICE_VERSION,
        delegatedUserObjectId: jwtObj.oid,
      },
      userDelegationKey,
      accountName,
    );

    const sasClient = `${containerClient.url}?${containerSAS}`;
    const containerClientWithSAS = new ContainerClient(sasClient, newPipeline(credential));
    configureBlobStorageClient(recorder, containerClientWithSAS);

    const result = (await containerClientWithSAS.listBlobsFlat().byPage().next()).value;
    assert.ok(result.serviceEndpoint.length > 0);
    assert.deepStrictEqual(result.continuationToken, "");
    await containerClient.delete();
  });

  // Service hasn't supported this feature yet.
  it.skip("GenerateUserDelegationSAS with skutid should work for container", async (ctx) => {
    if (!isLiveMode()) {
      // The token is sanitized in recording, we cannot get the object id from it.
      ctx.skip();
    }

    // Try to get BlobServiceClient object with DefaultCredential
    // when AZURE_CLIENT_ID, AZURE_TENANT_ID, AZURE_CLIENT_SECRET environment variables are set
    let blobServiceClientWithToken: BlobServiceClient;
    try {
      blobServiceClientWithToken = getTokenBSUWithDefaultCredential(recorder);
    } catch {
      // Requires bearer token for this case which cannot be generated in the runtime
      // Make sure this case passed in sanity test
      ctx.skip();
    }
    const credential = createTestCredential();
    const token = (await credential.getToken("https://storage.azure.com/.default"))?.token;
    const jwtObj = parseJwt(token!);

    const now = new Date(recorder.variable("now", new Date().toISOString()));
    now.setHours(now.getHours() - 1);
    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);
    const userDelegationKey = await blobServiceClientWithToken!.getUserDelegationKey({
      delegatedUserTenantId: AZURE_TEST_TENANT_ID,
      startsOn: now,
      expiresOn: tmr,
    });

    const sharedKeyCredential = blobServiceClient.credential as StorageSharedKeyCredential;

    const accountName = sharedKeyCredential.accountName;

    const containerName = recorder.variable("container", getUniqueName("container"));
    const containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();

    const containerSAS = generateBlobSASQueryParameters(
      {
        containerName: containerClient.containerName,
        expiresOn: tmr,
        // ipRange: {
        //   start: "0000:0000:0000:0000:0000:000:000:0000",
        //   end: "ffff:ffff:ffff:ffff:ffff:fff:fff:ffff",
        // },
        permissions: ContainerSASPermissions.parse("racwdl"),
        protocol: SASProtocol.HttpsAndHttp,
        startsOn: now,
        version: "2025-07-05",
        delegatedUserObjectId: jwtObj.oid,
      },
      userDelegationKey,
      accountName,
    );

    const sasClient = `${containerClient.url}?${containerSAS}`;
    const containerClientWithSAS = new ContainerClient(sasClient, newPipeline(credential));
    configureBlobStorageClient(recorder, containerClientWithSAS);

    const result = (await containerClientWithSAS.listBlobsFlat().byPage().next()).value;
    assert.ok(result.serviceEndpoint.length > 0);
    assert.deepStrictEqual(result.continuationToken, "");
    await containerClient.delete();
  });

  it("GenerateUserDelegationSAS with request headers should work for container", async (ctx) => {
    if (!isLiveMode()) {
      // The token is sanitized in recording, we cannot get the object id from it.
      ctx.skip();
    }

    // Try to get BlobServiceClient object with DefaultCredential
    // when AZURE_CLIENT_ID, AZURE_TENANT_ID, AZURE_CLIENT_SECRET environment variables are set
    let blobServiceClientWithToken: BlobServiceClient;
    try {
      blobServiceClientWithToken = getTokenBSUWithDefaultCredential(recorder);
    } catch {
      // Requires bearer token for this case which cannot be generated in the runtime
      // Make sure this case passed in sanity test
      ctx.skip();
    }

    const now = new Date(recorder.variable("now", new Date().toISOString()));
    now.setHours(now.getHours() - 1);
    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);
    const userDelegationKey = await blobServiceClientWithToken!.getUserDelegationKey(now, tmr);

    const sharedKeyCredential = blobServiceClient.credential as StorageSharedKeyCredential;

    const accountName = sharedKeyCredential.accountName;

    const containerName = recorder.variable("container", getUniqueName("container"));
    const containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();

    const content = "Hello World";
    const blockBlobName = recorder.variable("blockblob", getUniqueName("blockblob"));
    const blockBlobClient = containerClient.getBlockBlobClient(blockBlobName);
    await blockBlobClient.upload(content, content.length);

    const containerSAS = generateBlobSASQueryParameters(
      {
        containerName: containerClient.containerName,
        expiresOn: tmr,
        // ipRange: {
        //   start: "0000:0000:0000:0000:0000:000:000:0000",
        //   end: "ffff:ffff:ffff:ffff:ffff:fff:fff:ffff",
        // },
        permissions: ContainerSASPermissions.parse("racwdl"),
        requestHeaders: {
          header1: "value1",
        },
        requestQueryParameters: {
          query1: "value1",
        },
      },
      userDelegationKey,
      accountName,
    );

    const sasClient = `${blockBlobClient.url}?${containerSAS}`;
    const blobClientWithSAS = new BlobClient(sasClient, newPipeline());

    const customizeRequestHeaders = customizeRequestPolicy((request) => {
      request.headers.set("header1", "value1");
      const urlParsed = new URL(request.url);
      urlParsed.searchParams.set("query1", "value1");
      request.url = urlParsed.toString();
    });

    const pipeline: Pipeline = (blobClientWithSAS as any).storageClientContext.client.pipeline;
    pipeline.addPolicy(customizeRequestHeaders, { afterPhase: "Retry" });

    configureBlobStorageClient(recorder, blobClientWithSAS);

    await blobClientWithSAS.getProperties();
    await containerClient.delete();
  });

  it("GenerateUserDelegationSAS should work for blob", async (ctx) => {
    // Try to get blobServiceClient object with DefaultCredential
    // when AZURE_CLIENT_ID, AZURE_TENANT_ID, AZURE_CLIENT_SECRET environment variables are set
    let blobServiceClientWithToken: BlobServiceClient;
    try {
      blobServiceClientWithToken = getTokenBSUWithDefaultCredential(recorder);
    } catch {
      // Requires bearer token for this case which cannot be generated in the runtime
      // Make sure this case passed in sanity test
      ctx.skip();
    }

    const now = new Date(recorder.variable("now", new Date().toISOString()));
    now.setHours(now.getHours() - 1);
    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);
    const userDelegationKey = await blobServiceClientWithToken!.getUserDelegationKey(now, tmr);

    const sharedKeyCredential = blobServiceClient.credential as StorageSharedKeyCredential;

    const accountName = sharedKeyCredential.accountName;

    const containerName = recorder.variable("container", getUniqueName("container"));
    const containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();

    const blobName = recorder.variable("blob", getUniqueName("blob"));
    const blobClient = containerClient.getPageBlobClient(blobName);
    await blobClient.create(1024, {
      blobHTTPHeaders: {
        blobContentType: "content-type-original",
      },
    });

    const blobSAS = generateBlobSASQueryParameters(
      {
        blobName: blobClient.name,
        cacheControl: "cache-control-override",
        containerName: blobClient.containerName,
        contentDisposition: "content-disposition-override",
        contentEncoding: "content-encoding-override",
        contentLanguage: "content-language-override",
        contentType: "content-type-override",
        expiresOn: tmr,
        // ipRange: {
        //   start: "0000:0000:0000:0000:0000:000:000:0000",
        //   end: "ffff:ffff:ffff:ffff:ffff:fff:fff:ffff",
        // },
        permissions: BlobSASPermissions.parse("racwd"),
        protocol: SASProtocol.HttpsAndHttp,
        startsOn: now,
      },
      userDelegationKey,
      accountName,
    );

    const sasClient = `${blobClient.url}?${blobSAS}`;
    const blobClientWithSAS = new PageBlobClient(sasClient, newPipeline(new AnonymousCredential()));
    configureBlobStorageClient(recorder, blobClientWithSAS);

    const properties = await blobClientWithSAS.getProperties();
    assert.equal(properties.cacheControl, "cache-control-override");
    assert.equal(properties.contentDisposition, "content-disposition-override");
    assert.equal(properties.contentEncoding, "content-encoding-override");
    assert.equal(properties.contentLanguage, "content-language-override");
    assert.equal(properties.contentType, "content-type-override");

    await containerClient.delete();
  });

  it("GenerateUserDelegationSAS with skuoid should work for blob", async (ctx) => {
    if (!isLiveMode()) {
      // The token is sanitized in recording, we cannot get the object id from it.
      ctx.skip();
    }

    // Try to get blobServiceClient object with DefaultCredential
    // when AZURE_CLIENT_ID, AZURE_TENANT_ID, AZURE_CLIENT_SECRET environment variables are set
    let blobServiceClientWithToken: BlobServiceClient;
    try {
      blobServiceClientWithToken = getTokenBSUWithDefaultCredential(recorder);
    } catch {
      // Requires bearer token for this case which cannot be generated in the runtime
      // Make sure this case passed in sanity test
      ctx.skip();
    }
    const credential = createTestCredential();
    const token = (await credential.getToken("https://storage.azure.com/.default"))?.token;
    const jwtObj = parseJwt(token!);

    const now = new Date(recorder.variable("now", new Date().toISOString()));
    now.setHours(now.getHours() - 1);
    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);
    const userDelegationKey = await blobServiceClientWithToken!.getUserDelegationKey(now, tmr);

    const sharedKeyCredential = blobServiceClient.credential as StorageSharedKeyCredential;

    const accountName = sharedKeyCredential.accountName;

    const containerName = recorder.variable("container", getUniqueName("container"));
    const containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();

    const blobName = recorder.variable("blob", getUniqueName("blob"));
    const blobClient = containerClient.getPageBlobClient(blobName);
    await blobClient.create(1024, {
      blobHTTPHeaders: {
        blobContentType: "content-type-original",
      },
    });

    const blobSAS = generateBlobSASQueryParameters(
      {
        blobName: blobClient.name,
        cacheControl: "cache-control-override",
        containerName: blobClient.containerName,
        contentDisposition: "content-disposition-override",
        contentEncoding: "content-encoding-override",
        contentLanguage: "content-language-override",
        contentType: "content-type-override",
        expiresOn: tmr,
        // ipRange: {
        //   start: "0000:0000:0000:0000:0000:000:000:0000",
        //   end: "ffff:ffff:ffff:ffff:ffff:fff:fff:ffff",
        // },
        permissions: BlobSASPermissions.parse("racwd"),
        protocol: SASProtocol.HttpsAndHttp,
        startsOn: now,
        delegatedUserObjectId: jwtObj.oid,
        version: "2025-07-05",
      },
      userDelegationKey,
      accountName,
    );

    const sasClient = `${blobClient.url}?${blobSAS}`;
    const blobClientWithSAS = new BlobClient(sasClient, newPipeline(credential));
    configureBlobStorageClient(recorder, blobClientWithSAS);

    const properties = await blobClientWithSAS.getProperties();
    assert.equal(properties.cacheControl, "cache-control-override");
    assert.equal(properties.contentDisposition, "content-disposition-override");
    assert.equal(properties.contentEncoding, "content-encoding-override");
    assert.equal(properties.contentLanguage, "content-language-override");
    assert.equal(properties.contentType, "content-type-override");

    await containerClient.delete();
  });

  it("GenerateUserDelegationSAS should work for blob with permanentDelete permssion", async (ctx) => {
    // Try to get blobServiceClient object with DefaultCredential
    // when AZURE_CLIENT_ID, AZURE_TENANT_ID, AZURE_CLIENT_SECRET environment variables are set
    let blobServiceClientWithToken: BlobServiceClient;
    try {
      blobServiceClientWithToken = getTokenBSUWithDefaultCredential(recorder);
    } catch {
      // Requires bearer token for this case which cannot be generated in the runtime
      // Make sure this case passed in sanity test
      ctx.skip();
    }

    const now = new Date(recorder.variable("now", new Date().toISOString()));
    now.setHours(now.getHours() - 1);
    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);
    const userDelegationKey = await blobServiceClientWithToken!.getUserDelegationKey(now, tmr);

    const sharedKeyCredential = blobServiceClient.credential as StorageSharedKeyCredential;

    const accountName = sharedKeyCredential.accountName;

    const containerName = recorder.variable("container", getUniqueName("container"));
    const containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();

    const blobName = recorder.variable("blob", getUniqueName("blob"));
    const blobClient = containerClient.getPageBlobClient(blobName);
    await blobClient.create(1024, {
      blobHTTPHeaders: {
        blobContentType: "content-type-original",
      },
    });

    const blobSAS = generateBlobSASQueryParameters(
      {
        blobName: blobClient.name,
        cacheControl: "cache-control-override",
        containerName: blobClient.containerName,
        contentDisposition: "content-disposition-override",
        contentEncoding: "content-encoding-override",
        contentLanguage: "content-language-override",
        contentType: "content-type-override",
        expiresOn: tmr,
        // ipRange: {
        //   start: "0000:0000:0000:0000:0000:000:000:0000",
        //   end: "ffff:ffff:ffff:ffff:ffff:fff:fff:ffff",
        // },
        permissions: BlobSASPermissions.parse("racwdy"),
        protocol: SASProtocol.HttpsAndHttp,
        startsOn: now,
      },
      userDelegationKey,
      accountName,
    );

    const sasClient = `${blobClient.url}?${blobSAS}`;
    const blobClientWithSAS = new PageBlobClient(sasClient, newPipeline(new AnonymousCredential()));
    configureBlobStorageClient(recorder, blobClientWithSAS);

    await blobClientWithSAS.delete();
    await containerClient.delete();
  });

  it("GenerateUserDelegationSAS should work with encryption scope for blob", async (ctx) => {
    // Try to get blobServiceClient object with DefaultCredential
    // when AZURE_CLIENT_ID, AZURE_TENANT_ID, AZURE_CLIENT_SECRET environment variables are set
    let blobServiceClientWithToken: BlobServiceClient;
    try {
      blobServiceClientWithToken = getTokenBSUWithDefaultCredential(recorder);
    } catch {
      // Requires bearer token for this case which cannot be generated in the runtime
      // Make sure this case passed in sanity test
      ctx.skip();
    }

    let encryptionScopeName: string;
    try {
      encryptionScopeName = getEncryptionScope_1();
    } catch {
      ctx.skip();
      return;
    }

    const now = new Date(recorder.variable("now", new Date().toISOString()));
    now.setHours(now.getHours() - 1);
    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);
    const userDelegationKey = await blobServiceClientWithToken!.getUserDelegationKey(now, tmr);

    const sharedKeyCredential = blobServiceClient.credential as StorageSharedKeyCredential;

    const accountName = sharedKeyCredential.accountName;

    const containerName = recorder.variable("container", getUniqueName("container"));
    const containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();

    const blobName = recorder.variable("blob", getUniqueName("blob"));
    const blobClient = containerClient.getPageBlobClient(blobName);

    const blobSAS = generateBlobSASQueryParameters(
      {
        blobName: blobClient.name,
        cacheControl: "cache-control-override",
        containerName: blobClient.containerName,
        contentDisposition: "content-disposition-override",
        contentEncoding: "content-encoding-override",
        contentLanguage: "content-language-override",
        contentType: "content-type-override",
        expiresOn: tmr,
        // ipRange: {
        //   start: "0000:0000:0000:0000:0000:000:000:0000",
        //   end: "ffff:ffff:ffff:ffff:ffff:fff:fff:ffff",
        // },
        permissions: BlobSASPermissions.parse("racwdy"),
        protocol: SASProtocol.HttpsAndHttp,
        startsOn: now,
        encryptionScope: encryptionScopeName,
      },
      userDelegationKey,
      accountName,
    );

    const sasClient = `${blobClient.url}?${blobSAS}`;
    const blobClientWithSAS = new PageBlobClient(sasClient, newPipeline(new AnonymousCredential()));
    configureBlobStorageClient(recorder, blobClientWithSAS);
    await blobClientWithSAS.create(1024, {
      encryptionScope: encryptionScopeName,
    });

    await blobClientWithSAS.delete();
    await containerClient.delete();
  });

  it("GenerateUserDelegationSAS should work for blob snapshot", async (ctx) => {
    // Try to get blobServiceClient object with DefaultCredential
    // when AZURE_CLIENT_ID, AZURE_TENANT_ID, AZURE_CLIENT_SECRET environment variables are set
    let blobServiceClientWithToken: BlobServiceClient;
    try {
      blobServiceClientWithToken = getTokenBSUWithDefaultCredential(recorder);
    } catch {
      // Requires bearer token for this case which cannot be generated in the runtime
      // Make sure this case passed in sanity test
      ctx.skip();
    }

    const now = new Date(recorder.variable("now", new Date().toISOString()));
    now.setHours(now.getHours() - 1);
    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);
    const userDelegationKey = await blobServiceClientWithToken!.getUserDelegationKey(now, tmr);

    const sharedKeyCredential = blobServiceClient.credential as StorageSharedKeyCredential;

    const accountName = sharedKeyCredential.accountName;

    const containerName = recorder.variable("container", getUniqueName("container"));
    const containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();

    const blobName = recorder.variable("blob", getUniqueName("blob"));
    const blobClient = containerClient.getPageBlobClient(blobName);
    await blobClient.create(1024, {
      blobHTTPHeaders: {
        blobContentType: "content-type-original",
      },
    });

    const response = await blobClient.createSnapshot();

    const blobSAS = generateBlobSASQueryParameters(
      {
        blobName: blobClient.name,
        cacheControl: "cache-control-override",
        containerName: blobClient.containerName,
        contentDisposition: "content-disposition-override",
        contentEncoding: "content-encoding-override",
        contentLanguage: "content-language-override",
        contentType: "content-type-override",
        expiresOn: tmr,
        // ipRange: {
        //   start: "0000:0000:0000:0000:0000:000:000:0000",
        //   end: "ffff:ffff:ffff:ffff:ffff:fff:fff:ffff",
        // },
        permissions: BlobSASPermissions.parse("racwd"),
        protocol: SASProtocol.HttpsAndHttp,
        startsOn: now,
        snapshotTime: response.snapshot,
      },
      userDelegationKey,
      accountName,
    );

    const sasURL = `${blobClient.withSnapshot(response.snapshot!).url}&${blobSAS}`;
    const blobClientWithSAS = new PageBlobClient(sasURL, newPipeline(new AnonymousCredential()));
    configureBlobStorageClient(recorder, blobClientWithSAS);

    const properties = await blobClientWithSAS.getProperties();
    assert.equal(properties.cacheControl, "cache-control-override");
    assert.equal(properties.contentDisposition, "content-disposition-override");
    assert.equal(properties.contentEncoding, "content-encoding-override");
    assert.equal(properties.contentLanguage, "content-language-override");
    assert.equal(properties.contentType, "content-type-override");

    await containerClient.delete();
  });

  it("GenerateUserDelegationSAS should work with permanentDelete permission for blob snapshot", async (ctx) => {
    // Try to get blobServiceClient object with DefaultCredential
    // when AZURE_CLIENT_ID, AZURE_TENANT_ID, AZURE_CLIENT_SECRET environment variables are set
    let blobServiceClientWithToken: BlobServiceClient;
    try {
      blobServiceClientWithToken = getTokenBSUWithDefaultCredential(recorder);
    } catch {
      // Requires bearer token for this case which cannot be generated in the runtime
      // Make sure this case passed in sanity test
      ctx.skip();
    }

    const now = new Date(recorder.variable("now", new Date().toISOString()));
    now.setHours(now.getHours() - 1);
    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);
    const userDelegationKey = await blobServiceClientWithToken!.getUserDelegationKey(now, tmr);

    const sharedKeyCredential = blobServiceClient.credential as StorageSharedKeyCredential;

    const accountName = sharedKeyCredential.accountName;

    const containerName = recorder.variable("container", getUniqueName("container"));
    const containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();

    const blobName = recorder.variable("blob", getUniqueName("blob"));
    const blobClient = containerClient.getPageBlobClient(blobName);
    await blobClient.create(1024, {
      blobHTTPHeaders: {
        blobContentType: "content-type-original",
      },
    });

    const response = await blobClient.createSnapshot();

    const blobSAS = generateBlobSASQueryParameters(
      {
        blobName: blobClient.name,
        containerName: blobClient.containerName,
        expiresOn: tmr,
        // ipRange: {
        //   start: "0000:0000:0000:0000:0000:000:000:0000",
        //   end: "ffff:ffff:ffff:ffff:ffff:fff:fff:ffff",
        // },
        permissions: BlobSASPermissions.parse("racwdy"),
        protocol: SASProtocol.HttpsAndHttp,
        startsOn: now,
        snapshotTime: response.snapshot,
      },
      userDelegationKey,
      accountName,
    );

    const sasURL = `${blobClient.withSnapshot(response.snapshot!).url}&${blobSAS}`;
    const blobClientWithSAS = new PageBlobClient(sasURL, newPipeline(new AnonymousCredential()));
    configureBlobStorageClient(recorder, blobClientWithSAS);

    await blobClientWithSAS.delete();
    await containerClient.delete();
  });

  it("generateAccountSASQueryParameters should work for blob version delete", async () => {
    // create versions
    const containerName = recorder.variable("container", getUniqueName("container"));
    const containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();
    const content = "Hello World";
    const blobName = recorder.variable("blob", getUniqueName("blob"));
    const blobClient = containerClient.getBlobClient(blobName);
    const blockBlobClient = blobClient.getBlockBlobClient();
    const uploadRes = await blockBlobClient.upload(content, content.length);
    await blockBlobClient.upload("", 0);

    // generate SAS
    const now = new Date();
    now.setMinutes(now.getMinutes() - 5); // Skip clock skew with server
    const future = new Date();
    future.setDate(future.getDate() + 1000);

    const sas = generateAccountSASQueryParameters(
      {
        expiresOn: future,
        // ipRange: {
        //   start: "0000:0000:0000:0000:0000:000:000:0000",
        //   end: "ffff:ffff:ffff:ffff:ffff:fff:fff:ffff",
        // },
        permissions: AccountSASPermissions.parse("rwdlacupx"),
        protocol: SASProtocol.HttpsAndHttp,
        resourceTypes: AccountSASResourceTypes.parse("sco").toString(),
        services: AccountSASServices.parse("btqf").toString(),
        startsOn: now,
        version: "2019-10-10",
      },
      blobServiceClient.credential as StorageSharedKeyCredential,
    ).toString();

    const sasClient = `${blobServiceClient.url}?${sas}`;
    const serviceClientWithSAS = new BlobServiceClient(
      sasClient,
      newPipeline(new AnonymousCredential()),
    );
    configureBlobStorageClient(recorder, serviceClientWithSAS);
    const containerClientWithSAS = serviceClientWithSAS.getContainerClient(containerName);
    await containerClientWithSAS.deleteBlob(blobName, { versionId: uploadRes.versionId });
    await containerClientWithSAS.delete();
  });

  it("generateAccountSASQueryParameters should work for blob version delete with permanentDelete permission", async () => {
    // create versions
    const containerName = recorder.variable("container", getUniqueName("container"));
    const containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();
    const content = "Hello World";
    const blobName = recorder.variable("blob", getUniqueName("blob"));
    const blobClient = containerClient.getBlobClient(blobName);
    const blockBlobClient = blobClient.getBlockBlobClient();
    const uploadRes = await blockBlobClient.upload(content, content.length);
    await blockBlobClient.upload("", 0);

    // generate SAS
    const now = new Date();
    now.setMinutes(now.getMinutes() - 5); // Skip clock skew with server
    const future = new Date();
    future.setDate(future.getDate() + 1000);

    const sas = generateAccountSASQueryParameters(
      {
        expiresOn: future,
        // ipRange: {
        //   start: "0000:0000:0000:0000:0000:000:000:0000",
        //   end: "ffff:ffff:ffff:ffff:ffff:fff:fff:ffff",
        // },
        permissions: AccountSASPermissions.parse("rwdlacupxy"),
        protocol: SASProtocol.HttpsAndHttp,
        resourceTypes: AccountSASResourceTypes.parse("sco").toString(),
        services: AccountSASServices.parse("btqf").toString(),
        startsOn: now,
        version: "2019-10-10",
      },
      blobServiceClient.credential as StorageSharedKeyCredential,
    ).toString();

    const sasClient = `${blobServiceClient.url}?${sas}`;
    const serviceClientWithSAS = new BlobServiceClient(
      sasClient,
      newPipeline(new AnonymousCredential()),
    );
    configureBlobStorageClient(recorder, serviceClientWithSAS);
    const containerClientWithSAS = serviceClientWithSAS.getContainerClient(containerName);
    await containerClientWithSAS.deleteBlob(blobName, { versionId: uploadRes.versionId });
    await containerClientWithSAS.delete();
  });

  it("generateBlobSASQueryParameters should work for blob version delete", async () => {
    // create versions
    const containerName = recorder.variable("container", getUniqueName("container"));
    const containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();
    const content = "Hello World";
    const blobName = recorder.variable("blob", getUniqueName("blob"));
    const blobClient = containerClient.getBlobClient(blobName);
    const blockBlobClient = blobClient.getBlockBlobClient();
    const uploadRes = await blockBlobClient.upload(content, content.length);
    await blockBlobClient.upload("", 0);

    // generate SAS
    const now = new Date(recorder.variable("now", new Date().toISOString()));
    now.setMinutes(now.getMinutes() - 5); // Skip clock skew with server
    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);

    const sharedKeyCredential = blobServiceClient.credential as StorageSharedKeyCredential;

    const blobSAS = generateBlobSASQueryParameters(
      {
        blobName: blobClient.name,
        containerName: blobClient.containerName,
        startsOn: now,
        expiresOn: tmr,
        // ipRange: {
        //   start: "0000:0000:0000:0000:0000:000:000:0000",
        //   end: "ffff:ffff:ffff:ffff:ffff:fff:fff:ffff",
        // },
        permissions: BlobSASPermissions.parse("racwdx"),
        protocol: SASProtocol.HttpsAndHttp,
        versionId: uploadRes.versionId,
      },
      sharedKeyCredential,
    );

    const sasURL = `${blobClient.withVersion(uploadRes.versionId!).url}&${blobSAS}`;
    const blobClientWithSAS = new BlobClient(sasURL, newPipeline(new AnonymousCredential()));
    configureBlobStorageClient(recorder, blobClientWithSAS);
    await blobClientWithSAS.delete();
    assert.isFalse(await blobClientWithSAS.exists());

    await containerClient.delete();
  });

  it("generateBlobSASQueryParameters should work for blob version delete with permanentDelete permission", async () => {
    // create versions
    const containerName = recorder.variable("container", getUniqueName("container"));
    const containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();
    const content = "Hello World";
    const blobName = recorder.variable("blob", getUniqueName("blob"));
    const blobClient = containerClient.getBlobClient(blobName);
    const blockBlobClient = blobClient.getBlockBlobClient();
    const uploadRes = await blockBlobClient.upload(content, content.length);
    await blockBlobClient.upload("", 0);

    // generate SAS
    const now = new Date(recorder.variable("now", new Date().toISOString()));
    now.setMinutes(now.getMinutes() - 5); // Skip clock skew with server
    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);

    const sharedKeyCredential = blobServiceClient.credential as StorageSharedKeyCredential;

    const blobSAS = generateBlobSASQueryParameters(
      {
        blobName: blobClient.name,
        containerName: blobClient.containerName,
        startsOn: now,
        expiresOn: tmr,
        // ipRange: {
        //   start: "0000:0000:0000:0000:0000:000:000:0000",
        //   end: "ffff:ffff:ffff:ffff:ffff:fff:fff:ffff",
        // },
        permissions: BlobSASPermissions.parse("racwdxy"),
        protocol: SASProtocol.HttpsAndHttp,
        versionId: uploadRes.versionId,
      },
      sharedKeyCredential,
    );

    const sasURL = `${blobClient.withVersion(uploadRes.versionId!).url}&${blobSAS}`;
    const blobClientWithSAS = new BlobClient(sasURL, newPipeline(new AnonymousCredential()));
    configureBlobStorageClient(recorder, blobClientWithSAS);
    await blobClientWithSAS.delete();
    assert.isFalse(await blobClientWithSAS.exists());

    await containerClient.delete();
  });

  it("GenerateUserDelegationSAS should work for blob version delete", async (ctx) => {
    // Try to get blobServiceClient object with DefaultCredential
    // when AZURE_CLIENT_ID, AZURE_TENANT_ID, AZURE_CLIENT_SECRET environment variables are set
    let blobServiceClientWithToken: BlobServiceClient;
    try {
      blobServiceClientWithToken = getTokenBSUWithDefaultCredential(recorder);
    } catch {
      // Requires bearer token for this case which cannot be generated in the runtime
      // Make sure this case passed in sanity test
      ctx.skip();
    }

    // create versions
    const containerName = recorder.variable("container", getUniqueName("container"));
    const containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();
    const content = "Hello World";
    const blobName = recorder.variable("blob", getUniqueName("blob"));
    const blobClient = containerClient.getBlobClient(blobName);
    const blockBlobClient = blobClient.getBlockBlobClient();
    const uploadRes = await blockBlobClient.upload(content, content.length);
    await blockBlobClient.upload("", 0);

    // generate SAS
    const now = new Date(recorder.variable("now", new Date().toISOString()));
    now.setMinutes(now.getMinutes() - 5); // Skip clock skew with server
    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);

    const sharedKeyCredential = blobServiceClient.credential as StorageSharedKeyCredential;

    const accountName = sharedKeyCredential.accountName;
    const userDelegationKey = await blobServiceClientWithToken!.getUserDelegationKey(now, tmr);

    const blobSAS = generateBlobSASQueryParameters(
      {
        blobName: blobClient.name,
        containerName: blobClient.containerName,
        startsOn: now,
        expiresOn: tmr,
        // ipRange: {
        //   start: "0000:0000:0000:0000:0000:000:000:0000",
        //   end: "ffff:ffff:ffff:ffff:ffff:fff:fff:ffff",
        // },
        permissions: BlobSASPermissions.parse("racwdx"),
        protocol: SASProtocol.HttpsAndHttp,
        versionId: uploadRes.versionId,
        version: "2019-12-12",
      },
      userDelegationKey,
      accountName,
    );

    const sasURL = `${blobClient.withVersion(uploadRes.versionId!).url}&${blobSAS}`;
    const blobClientWithSAS = new BlobClient(sasURL, newPipeline(new AnonymousCredential()));
    configureBlobStorageClient(recorder, blobClientWithSAS);
    await blobClientWithSAS.delete();
    assert.isFalse(await blobClientWithSAS.exists());

    await containerClient.delete();
  });

  it("GenerateUserDelegationSAS should work for 2020-12-06", async (ctx) => {
    // Try to get blobServiceClient object with DefaultCredential
    // when AZURE_CLIENT_ID, AZURE_TENANT_ID, AZURE_CLIENT_SECRET environment variables are set
    let blobServiceClientWithToken: BlobServiceClient;
    try {
      blobServiceClientWithToken = getTokenBSUWithDefaultCredential(recorder);
    } catch {
      // Requires bearer token for this case which cannot be generated in the runtime
      // Make sure this case passed in sanity test
      ctx.skip();
    }

    // create versions
    const containerName = recorder.variable("container", getUniqueName("container"));
    const containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();
    const content = "Hello World";
    const blobName = recorder.variable("blob", getUniqueName("blob"));
    const blobClient = containerClient.getBlobClient(blobName);
    const blockBlobClient = blobClient.getBlockBlobClient();
    const uploadRes = await blockBlobClient.upload(content, content.length);
    await blockBlobClient.upload("", 0);

    // generate SAS
    const now = new Date(recorder.variable("now", new Date().toISOString()));
    now.setMinutes(now.getMinutes() - 5); // Skip clock skew with server
    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);

    const sharedKeyCredential = blobServiceClient.credential as StorageSharedKeyCredential;

    const accountName = sharedKeyCredential.accountName;
    const userDelegationKey = await blobServiceClientWithToken!.getUserDelegationKey(now, tmr);

    const blobSAS = generateBlobSASQueryParameters(
      {
        blobName: blobClient.name,
        containerName: blobClient.containerName,
        startsOn: now,
        expiresOn: tmr,
        // ipRange: {
        //   start: "0000:0000:0000:0000:0000:000:000:0000",
        //   end: "ffff:ffff:ffff:ffff:ffff:fff:fff:ffff",
        // },
        permissions: BlobSASPermissions.parse("racwdx"),
        protocol: SASProtocol.HttpsAndHttp,
        versionId: uploadRes.versionId,
        version: "2020-12-06",
      },
      userDelegationKey,
      accountName,
    );

    const sasURL = `${blobClient.withVersion(uploadRes.versionId!).url}&${blobSAS}`;
    const blobClientWithSAS = new BlobClient(sasURL, newPipeline(new AnonymousCredential()));
    configureBlobStorageClient(recorder, blobClientWithSAS);
    await blobClientWithSAS.delete();
    assert.isFalse(await blobClientWithSAS.exists());

    await containerClient.delete();
  });

  it("GenerateUserDelegationSAS should work with permanentDelete permission for blob version delete", async (ctx) => {
    // Try to get blobServiceClient object with DefaultCredential
    // when AZURE_CLIENT_ID, AZURE_TENANT_ID, AZURE_CLIENT_SECRET environment variables are set
    let blobServiceClientWithToken: BlobServiceClient;
    try {
      blobServiceClientWithToken = getTokenBSUWithDefaultCredential(recorder);
    } catch {
      // Requires bearer token for this case which cannot be generated in the runtime
      // Make sure this case passed in sanity test
      ctx.skip();
    }

    // create versions
    const containerName = recorder.variable("container", getUniqueName("container"));
    const containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();
    const content = "Hello World";
    const blobName = recorder.variable("blob", getUniqueName("blob"));
    const blobClient = containerClient.getBlobClient(blobName);
    const blockBlobClient = blobClient.getBlockBlobClient();
    const uploadRes = await blockBlobClient.upload(content, content.length);
    await blockBlobClient.upload("", 0);

    // generate SAS
    const now = new Date(recorder.variable("now", new Date().toISOString()));
    now.setMinutes(now.getMinutes() - 5); // Skip clock skew with server
    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);

    const sharedKeyCredential = blobServiceClient.credential as StorageSharedKeyCredential;

    const accountName = sharedKeyCredential.accountName;
    const userDelegationKey = await blobServiceClientWithToken!.getUserDelegationKey(now, tmr);

    const blobSAS = generateBlobSASQueryParameters(
      {
        blobName: blobClient.name,
        containerName: blobClient.containerName,
        startsOn: now,
        expiresOn: tmr,
        // ipRange: {
        //   start: "0000:0000:0000:0000:0000:000:000:0000",
        //   end: "ffff:ffff:ffff:ffff:ffff:fff:fff:ffff",
        // },
        permissions: BlobSASPermissions.parse("racwdxy"),
        protocol: SASProtocol.HttpsAndHttp,
        versionId: uploadRes.versionId,
      },
      userDelegationKey,
      accountName,
    );

    const sasURL = `${blobClient.withVersion(uploadRes.versionId!).url}&${blobSAS}`;
    const blobClientWithSAS = new BlobClient(sasURL, newPipeline(new AnonymousCredential()));
    configureBlobStorageClient(recorder, blobClientWithSAS);
    await blobClientWithSAS.delete();
    assert.isFalse(await blobClientWithSAS.exists());

    await containerClient.delete();
  });

  it("generateBlobSASQueryParameters should work for blob version delete and blob tags", async () => {
    // create versions
    const containerName = recorder.variable("container", getUniqueName("container"));
    const containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();
    const content = "Hello World";
    const blobName = recorder.variable("blob", getUniqueName("blob"));
    const blobClient = containerClient.getBlobClient(blobName);
    const blockBlobClient = blobClient.getBlockBlobClient();
    const uploadRes = await blockBlobClient.upload(content, content.length);
    await blockBlobClient.upload("", 0);

    // generate SAS
    const now = new Date(recorder.variable("now", new Date().toISOString()));
    now.setMinutes(now.getMinutes() - 5); // Skip clock skew with server
    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);

    const sharedKeyCredential = blobServiceClient.credential as StorageSharedKeyCredential;

    const blobSAS = generateBlobSASQueryParameters(
      {
        blobName: blobClient.name,
        containerName: blobClient.containerName,
        startsOn: now,
        expiresOn: tmr,
        // ipRange: {
        //   start: "0000:0000:0000:0000:0000:000:000:0000",
        //   end: "ffff:ffff:ffff:ffff:ffff:fff:fff:ffff",
        // },
        permissions: BlobSASPermissions.parse("racwdxt"),
        protocol: SASProtocol.HttpsAndHttp,
        versionId: uploadRes.versionId,
      },
      sharedKeyCredential,
    );

    const sasURL = `${blobClient.withVersion(uploadRes.versionId!).url}&${blobSAS}`;
    const blobClientWithSAS = new BlobClient(sasURL, newPipeline(new AnonymousCredential()));
    configureBlobStorageClient(recorder, blobClientWithSAS);

    const tags = {
      tag1: "val1",
      tag2: "val2",
    };
    await blobClientWithSAS.setTags(tags);

    await blobClientWithSAS.delete();
    assert.isFalse(await blobClientWithSAS.exists());

    await containerClient.delete();
  });

  it("account SAS permission f, t for blob tags should work", async () => {
    const now = new Date(recorder.variable("now", new Date().toISOString()));
    now.setMinutes(now.getMinutes() - 5); // Skip clock skew with server
    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);

    const sharedKeyCredential = blobServiceClient.credential as StorageSharedKeyCredential;

    const sas = generateAccountSASQueryParameters(
      {
        expiresOn: tmr,
        // ipRange: {
        //   start: "0000:0000:0000:0000:0000:000:000:0000",
        //   end: "ffff:ffff:ffff:ffff:ffff:fff:fff:ffff",
        // },
        permissions: AccountSASPermissions.parse("rwdlacupft"),
        protocol: SASProtocol.HttpsAndHttp,
        resourceTypes: AccountSASResourceTypes.parse("sco").toString(),
        services: AccountSASServices.parse("btqf").toString(),
        startsOn: now,
        version: "2019-12-12",
      },
      sharedKeyCredential,
    ).toString();

    const sasClient = `${blobServiceClient.url}?${sas}`;
    const serviceClientWithSAS = new BlobServiceClient(
      sasClient,
      newPipeline(new AnonymousCredential()),
    );
    configureBlobStorageClient(recorder, serviceClientWithSAS);

    // prepare
    const containerName = recorder.variable("container1", getUniqueName("container1"));
    const containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();

    const key1 = recorder.variable("key", getUniqueName("key"));
    const key2 = recorder.variable("key2", getUniqueName("key2"));

    const blobName1 = recorder.variable("blobname1", getUniqueName("blobname1"));
    const appendBlobClient1 = containerClient.getAppendBlobClient(blobName1);
    const tags1: Tags = {};
    tags1[key1] = recorder.variable("val1", getUniqueName("val1"));
    tags1[key2] = "default";
    await appendBlobClient1.create({ tags: tags1 });

    const blobName2 = recorder.variable("blobname2", getUniqueName("blobname2"));
    const appendBlobClient2 = containerClient.getAppendBlobClient(blobName2);
    const tags2: Tags = {};
    tags2[key1] = recorder.variable("val2", getUniqueName("val2"));
    tags2[key2] = "default";
    await appendBlobClient2.create({ tags: tags2 });

    // Wait for indexing tags
    await delay(2 * 1000);

    const expectedTags1: Tags = {};
    expectedTags1[key1] = tags1[key1];
    for await (const blob of serviceClientWithSAS.findBlobsByTags(`${key1}='${tags1[key1]}'`)) {
      assert.deepStrictEqual(blob.containerName, containerName);
      assert.deepStrictEqual(blob.name, blobName1);
      assert.deepStrictEqual(blob.tags, expectedTags1);
    }
    await containerClient.delete();
  });

  it("account SAS permission x for blob version delete should work", async () => {
    const now = new Date(recorder.variable("now", new Date().toISOString()));
    now.setMinutes(now.getMinutes() - 5); // Skip clock skew with server
    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);

    const sharedKeyCredential = blobServiceClient.credential as StorageSharedKeyCredential;

    const sas = generateAccountSASQueryParameters(
      {
        expiresOn: tmr,
        // ipRange: {
        //   start: "0000:0000:0000:0000:0000:000:000:0000",
        //   end: "ffff:ffff:ffff:ffff:ffff:fff:fff:ffff",
        // },
        permissions: AccountSASPermissions.parse("rwdlacupx"),
        protocol: SASProtocol.HttpsAndHttp,
        resourceTypes: AccountSASResourceTypes.parse("sco").toString(),
        services: AccountSASServices.parse("btqf").toString(),
        startsOn: now,
        version: "2019-12-12",
      },
      sharedKeyCredential,
    ).toString();

    const sasClient = `${blobServiceClient.url}?${sas}`;
    const serviceClientWithSAS = new BlobServiceClient(
      sasClient,
      newPipeline(new AnonymousCredential()),
    );
    configureBlobStorageClient(recorder, serviceClientWithSAS);

    // create version
    const containerName = recorder.variable("container", getUniqueName("container"));
    const containerClient = serviceClientWithSAS.getContainerClient(containerName);
    await containerClient.create();
    const content = "Hello World";
    const blobName = recorder.variable("blob", getUniqueName("blob"));
    const blobClient = containerClient.getBlobClient(blobName);
    const blockBlobClient = blobClient.getBlockBlobClient();
    const uploadRes = await blockBlobClient.upload(content, content.length);
    await blockBlobClient.upload("", 0);

    const blobVersionClient = blobClient.withVersion(uploadRes.versionId!);
    await blobVersionClient.delete();
    assert.isFalse(await blobVersionClient.exists());

    await containerClient.delete();
  });

  it("SAS permission m, e for blob should work", async () => {
    const now = new Date(recorder.variable("now", new Date().toISOString()));
    now.setMinutes(now.getMinutes() - 5); // Skip clock skew with server

    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);

    const sharedKeyCredential = blobServiceClient.credential as StorageSharedKeyCredential;

    const containerName = recorder.variable("container", getUniqueName("container"));
    const containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();
    const blobName = recorder.variable("blob", getUniqueName("blob"));
    const blobClient = containerClient.getPageBlobClient(blobName);
    await blobClient.create(1024);

    const sas = generateBlobSASQueryParameters(
      {
        blobName: blobClient.name,
        containerName: blobClient.containerName,
        expiresOn: tmr,
        permissions: BlobSASPermissions.parse("racwdxtme"),
        version: "2020-02-10",
      },
      sharedKeyCredential,
    );

    const blobClientWithSAS = new BlobClient(`${blobClient.url}?${sas}`);
    configureBlobStorageClient(recorder, blobClientWithSAS);
    await blobClientWithSAS.getProperties();
  });

  it("SAS permission m, e for container should work", async () => {
    const now = new Date(recorder.variable("now", new Date().toISOString()));
    now.setMinutes(now.getMinutes() - 5); // Skip clock skew with server

    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);

    const sharedKeyCredential = blobServiceClient.credential as StorageSharedKeyCredential;

    const containerName = recorder.variable("container", getUniqueName("container"));
    const containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();

    const sas = generateBlobSASQueryParameters(
      {
        containerName: containerClient.containerName,
        expiresOn: tmr,
        permissions: ContainerSASPermissions.parse("racwdltxme"),
        version: "2020-02-10",
      },
      sharedKeyCredential,
    );

    const containerClientWithSAS = new ContainerClient(`${containerClient.url}?${sas}`);
    configureBlobStorageClient(recorder, containerClientWithSAS);
    await containerClientWithSAS.listBlobsFlat().byPage().next();
  });

  it("generateAccountSasUrl", async () => {
    const now = new Date(recorder.variable("now", new Date().toISOString()));
    now.setMinutes(now.getMinutes() - 5); // Skip clock skew with server

    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);

    const sasURL = blobServiceClient.generateAccountSasUrl(
      tmr,
      AccountSASPermissions.parse("r"),
      AccountSASResourceTypes.parse("s").toString(),
      {
        protocol: SASProtocol.HttpsAndHttp,
        // ipRange: {
        //   start: "0000:0000:0000:0000:0000:000:000:0000",
        //   end: "ffff:ffff:ffff:ffff:ffff:fff:fff:ffff",
        // },
        startsOn: now,
      },
    );
    const serviceClientWithSAS = new BlobServiceClient(sasURL);
    configureBlobStorageClient(recorder, serviceClientWithSAS);
    await serviceClientWithSAS.getAccountInfo();

    const defaultSasURL = blobServiceClient.generateAccountSasUrl();
    const serviceClientWithDefaultSAS = new BlobServiceClient(defaultSasURL);
    configureBlobStorageClient(recorder, serviceClientWithDefaultSAS);
    await serviceClientWithDefaultSAS.getProperties();
  });

  it("generateAccountSasUrl with encryption scope", async (ctx) => {
    let encryptionScopeName: string;
    try {
      encryptionScopeName = getEncryptionScope_1();
    } catch {
      ctx.skip();
      return;
    }

    const now = new Date(recorder.variable("now", new Date().toISOString()));
    now.setMinutes(now.getMinutes() - 5); // Skip clock skew with server

    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);
    const containerName = recorder.variable("container", getUniqueName("container"));
    const containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();

    const sasURL = blobServiceClient.generateAccountSasUrl(
      tmr,
      AccountSASPermissions.parse("rwdlacupx"),
      AccountSASResourceTypes.parse("sco").toString(),
      {
        protocol: SASProtocol.HttpsAndHttp,
        // ipRange: {
        //   start: "0000:0000:0000:0000:0000:000:000:0000",
        //   end: "ffff:ffff:ffff:ffff:ffff:fff:fff:ffff",
        // },
        startsOn: now,
        encryptionScope: encryptionScopeName,
      },
    );

    const serviceClientWithSAS = new BlobServiceClient(sasURL);
    configureBlobStorageClient(recorder, serviceClientWithSAS);
    const blobName = recorder.variable("appendblob", getUniqueName("appendblob"));
    const blobClientWithSAS = serviceClientWithSAS
      .getContainerClient(containerName)
      .getAppendBlobClient(blobName);
    await blobClientWithSAS.create({
      encryptionScope: encryptionScopeName,
    });

    await containerClient.delete();
  });

  it("generateAccountSasUrl with permanentDelete permission", async () => {
    const now = new Date(recorder.variable("now", new Date().toISOString()));
    now.setMinutes(now.getMinutes() - 5); // Skip clock skew with server

    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);
    const containerName = recorder.variable("container", getUniqueName("container"));
    const containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();

    const sasURL = blobServiceClient.generateAccountSasUrl(
      tmr,
      AccountSASPermissions.parse("rwdlacupxy"),
      AccountSASResourceTypes.parse("sco").toString(),
      {
        protocol: SASProtocol.HttpsAndHttp,
        // ipRange: {
        //   start: "0000:0000:0000:0000:0000:000:000:0000",
        //   end: "ffff:ffff:ffff:ffff:ffff:fff:fff:ffff",
        // },
        startsOn: now,
      },
    );

    const serviceClientWithSAS = new BlobServiceClient(sasURL);
    configureBlobStorageClient(recorder, serviceClientWithSAS);
    const blobName = recorder.variable("appendblob", getUniqueName("appendblob"));
    const blobClientWithSAS = serviceClientWithSAS
      .getContainerClient(containerName)
      .getAppendBlobClient(blobName);
    await blobClientWithSAS.create();
    await blobClientWithSAS.delete();

    await containerClient.delete();
  });

  it("ContainerClient.generateSasUrl", async () => {
    const now = new Date(recorder.variable("now", new Date().toISOString()));
    now.setMinutes(now.getMinutes() - 5); // Skip clock skew with server

    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);

    const containerName = recorder.variable("container", getUniqueName("container"));
    const containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();

    const sasURL = await containerClient.generateSasUrl({
      expiresOn: tmr,
      // ipRange: {
      //   start: "0000:0000:0000:0000:0000:000:000:0000",
      //   end: "ffff:ffff:ffff:ffff:ffff:fff:fff:ffff",
      // },
      permissions: ContainerSASPermissions.parse("racwdl"),
      protocol: SASProtocol.HttpsAndHttp,
      startsOn: now,
    });

    const containerClientWithSAS = new ContainerClient(sasURL);
    configureBlobStorageClient(recorder, containerClientWithSAS);
    const result = (await containerClientWithSAS.listBlobsFlat().byPage().next()).value;
    assert.isAbove(result.serviceEndpoint.length, 0);
    assert.deepStrictEqual(result.continuationToken, "");

    try {
      await containerClientWithSAS.generateSasUrl({});
    } catch (err: any) {
      assert.instanceOf(err, RangeError);
    }

    await containerClient.delete();
  });

  it("ContainerClient.generateSasUrl with encryption scope", async (ctx) => {
    let encryptionScopeName: string;
    try {
      encryptionScopeName = getEncryptionScope_1();
    } catch {
      ctx.skip();
      return;
    }

    const now = new Date(recorder.variable("now", new Date().toISOString()));
    now.setMinutes(now.getMinutes() - 5); // Skip clock skew with server

    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);

    const containerName = recorder.variable("container", getUniqueName("container"));
    const containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();

    const sasURL = await containerClient.generateSasUrl({
      expiresOn: tmr,
      // ipRange: {
      //   start: "0000:0000:0000:0000:0000:000:000:0000",
      //   end: "ffff:ffff:ffff:ffff:ffff:fff:fff:ffff",
      // },
      permissions: ContainerSASPermissions.parse("racwdl"),
      protocol: SASProtocol.HttpsAndHttp,
      startsOn: now,
      encryptionScope: encryptionScopeName,
    });

    const containerClientWithSAS = new ContainerClient(sasURL);
    configureBlobStorageClient(recorder, containerClientWithSAS);

    const appendBlobName = recorder.variable("appendblob", getUniqueName("appendblob"));
    const appendBlobClient = containerClientWithSAS.getAppendBlobClient(appendBlobName);
    await appendBlobClient.create({
      encryptionScope: encryptionScopeName,
    });

    await containerClient.delete();
  });

  it("ContainerClient.generateSasUrl should work with filtertag permission", async () => {
    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);

    const containerName = recorder.variable("container", getUniqueName("container"));
    const containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();

    const tags = {
      tag1: "val1",
      tag2: "val2",
    };

    const appendBlobName = recorder.variable("appendblob", getUniqueName("appendblob"));
    const appendBlobClient = containerClient.getAppendBlobClient(appendBlobName);
    await appendBlobClient.create({ tags: tags });

    // Wait for indexing tags
    await delay(2 * 1000);

    const sasURL = await containerClient.generateSasUrl({
      expiresOn: tmr,
      // ipRange: {
      //   start: "0000:0000:0000:0000:0000:000:000:0000",
      //   end: "ffff:ffff:ffff:ffff:ffff:fff:fff:ffff",
      // },
      permissions: ContainerSASPermissions.parse("racwdlf"),
      protocol: SASProtocol.HttpsAndHttp,
    });

    const containerClientWithSAS = new ContainerClient(sasURL);
    configureBlobStorageClient(recorder, containerClientWithSAS);

    const expectedTags1: Tags = {
      tag1: "val1",
    };

    for await (const blob of containerClientWithSAS.findBlobsByTags(`tag1='val1'`)) {
      assert.deepStrictEqual(blob.name, appendBlobName);
      assert.deepStrictEqual(blob.tags, expectedTags1);
      assert.deepStrictEqual(blob.tagValue, "val1");
    }

    await containerClient.delete();
  });

  it("BlobClient.generateSasUrl should work for blob", async () => {
    const now = new Date(recorder.variable("now", new Date().toISOString()));
    now.setMinutes(now.getMinutes() - 5); // Skip clock skew with server

    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);

    const containerName = recorder.variable("container", getUniqueName("container"));
    const containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();

    const blobName = recorder.variable("blob", getUniqueName("blob"));
    const blobClient = containerClient.getPageBlobClient(blobName);
    await blobClient.create(1024, {
      blobHTTPHeaders: {
        blobContentType: "content-type-original",
      },
    });

    const sasURL = await blobClient.generateSasUrl({
      cacheControl: "cache-control-override",
      contentDisposition: "content-disposition-override",
      contentEncoding: "content-encoding-override",
      contentLanguage: "content-language-override",
      contentType: "content-type-override",
      expiresOn: tmr,
      // ipRange: {
      //   start: "0000:0000:0000:0000:0000:000:000:0000",
      //   end: "ffff:ffff:ffff:ffff:ffff:fff:fff:ffff",
      // },
      permissions: BlobSASPermissions.parse("racwd"),
      protocol: SASProtocol.HttpsAndHttp,
      startsOn: now,
    });
    const blobClientWithSAS = new PageBlobClient(sasURL, newPipeline(new AnonymousCredential()));
    configureBlobStorageClient(recorder, blobClientWithSAS);

    const properties = await blobClientWithSAS.getProperties();
    assert.equal(properties.cacheControl, "cache-control-override");
    assert.equal(properties.contentDisposition, "content-disposition-override");
    assert.equal(properties.contentEncoding, "content-encoding-override");
    assert.equal(properties.contentLanguage, "content-language-override");
    assert.equal(properties.contentType, "content-type-override");

    await containerClient.delete();
  });

  it("BlobClient.generateSasUrl should work with encryption scope for blob", async (ctx) => {
    let encryptionScopeName: string;
    try {
      encryptionScopeName = getEncryptionScope_1();
    } catch {
      ctx.skip();
      return;
    }
    const now = new Date(recorder.variable("now", new Date().toISOString()));
    now.setMinutes(now.getMinutes() - 5); // Skip clock skew with server

    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);

    const containerName = recorder.variable("container", getUniqueName("container"));
    const containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();

    const blobName = recorder.variable("blob", getUniqueName("blob"));
    const blobClient = containerClient.getPageBlobClient(blobName);

    const sasURL = await blobClient.generateSasUrl({
      expiresOn: tmr,
      // ipRange: {
      //   start: "0000:0000:0000:0000:0000:000:000:0000",
      //   end: "ffff:ffff:ffff:ffff:ffff:fff:fff:ffff",
      // },
      permissions: BlobSASPermissions.parse("racwd"),
      protocol: SASProtocol.HttpsAndHttp,
      startsOn: now,
      encryptionScope: encryptionScopeName,
    });
    const blobClientWithSAS = new PageBlobClient(sasURL, newPipeline(new AnonymousCredential()));
    configureBlobStorageClient(recorder, blobClientWithSAS);

    await blobClientWithSAS.create(1024, {
      encryptionScope: encryptionScopeName,
    });

    await containerClient.delete();
  });

  it("BlobClient.generateSasUrl should work with permanentDelete permission for blob", async () => {
    const now = new Date(recorder.variable("now", new Date().toISOString()));
    now.setMinutes(now.getMinutes() - 5); // Skip clock skew with server

    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);

    const containerName = recorder.variable("container", getUniqueName("container"));
    const containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();

    const blobName = recorder.variable("blob", getUniqueName("blob"));
    const blobClient = containerClient.getPageBlobClient(blobName);

    const sasURL = await blobClient.generateSasUrl({
      expiresOn: tmr,
      // ipRange: {
      //   start: "0000:0000:0000:0000:0000:000:000:0000",
      //   end: "ffff:ffff:ffff:ffff:ffff:fff:fff:ffff",
      // },
      permissions: BlobSASPermissions.parse("racwdy"),
      protocol: SASProtocol.HttpsAndHttp,
      startsOn: now,
    });
    const blobClientWithSAS = new PageBlobClient(sasURL, newPipeline(new AnonymousCredential()));
    configureBlobStorageClient(recorder, blobClientWithSAS);

    await blobClientWithSAS.create(1024);
    await blobClientWithSAS.delete();

    await containerClient.delete();
  });

  it("BlobClient.generateSasUrl should work for blob snapshot", async () => {
    const now = new Date(recorder.variable("now", new Date().toISOString()));
    now.setMinutes(now.getMinutes() - 5); // Skip clock skew with server

    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);

    const containerName = recorder.variable("container", getUniqueName("container"));
    const containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();
    const blobName = recorder.variable("blob", getUniqueName("blob"));
    const blobClient = containerClient.getPageBlobClient(blobName);
    await blobClient.create(1024, {
      blobHTTPHeaders: {
        blobContentType: "content-type-original",
      },
    });

    const createSnapshotRes = await blobClient.createSnapshot();
    const blobClientWithSnapshot = blobClient.withSnapshot(createSnapshotRes.snapshot!);

    await blobClient.setHTTPHeaders({
      blobContentType: "content-type-original1",
    });

    const sasURL = await blobClientWithSnapshot.generateSasUrl({
      cacheControl: "cache-control-override",
      contentDisposition: "content-disposition-override",
      contentEncoding: "content-encoding-override",
      contentLanguage: "content-language-override",
      contentType: "content-type-override",
      expiresOn: tmr,
      // ipRange: {
      //   start: "0000:0000:0000:0000:0000:000:000:0000",
      //   end: "ffff:ffff:ffff:ffff:ffff:fff:fff:ffff",
      // },
      permissions: BlobSASPermissions.parse("racwd"),
      protocol: SASProtocol.HttpsAndHttp,
      startsOn: now,
    });

    const blobClientWithSnapshotAndSAS = new PageBlobClient(
      sasURL,
      newPipeline(new AnonymousCredential()),
    );
    configureBlobStorageClient(recorder, blobClientWithSnapshotAndSAS);

    const properties = await blobClientWithSnapshotAndSAS.getProperties();
    assert.equal(properties.cacheControl, "cache-control-override");
    assert.equal(properties.contentDisposition, "content-disposition-override");
    assert.equal(properties.contentEncoding, "content-encoding-override");
    assert.equal(properties.contentLanguage, "content-language-override");
    assert.equal(properties.contentType, "content-type-override");
    assert.equal(properties.etag, createSnapshotRes.etag);

    await containerClient.delete();
  });

  it("BlobClient.generateSasUrl should work for blob version", async () => {
    // create versions
    const containerName = recorder.variable("container", getUniqueName("container"));
    const containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();
    const content = "Hello World";
    const blobName = recorder.variable("blob", getUniqueName("blob"));
    const blockBlobClient = containerClient.getBlockBlobClient(blobName);
    const uploadRes = await blockBlobClient.upload(content, content.length);
    await blockBlobClient.upload("", 0);
    const blobClientWithVersion = blockBlobClient.withVersion(uploadRes.versionId!);

    // generate SAS
    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);
    const sasURL = await blobClientWithVersion.generateSasUrl({
      expiresOn: tmr,
      permissions: BlobSASPermissions.parse("racwdx"),
    });
    const blobClientWithVersionIdAndSAS = new PageBlobClient(
      sasURL,
      newPipeline(new AnonymousCredential()),
    );
    configureBlobStorageClient(recorder, blobClientWithVersionIdAndSAS);

    const properties = await blobClientWithVersionIdAndSAS.getProperties();
    assert.deepStrictEqual(properties.versionId, uploadRes.versionId);

    // delete version
    await blobClientWithVersionIdAndSAS.delete();
    assert.isFalse(await blobClientWithVersionIdAndSAS.exists());
    assert.isTrue(await blockBlobClient.exists());
    await containerClient.delete();
  });

  it("BlobClient.generateSasUrl should work for blob snapshot with permanentDelete permission", async () => {
    const now = new Date(recorder.variable("now", new Date().toISOString()));
    now.setMinutes(now.getMinutes() - 5); // Skip clock skew with server

    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);

    const containerName = recorder.variable("container", getUniqueName("container"));
    const containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();
    const blobName = recorder.variable("blob", getUniqueName("blob"));
    const blobClient = containerClient.getPageBlobClient(blobName);
    await blobClient.create(1024, {
      blobHTTPHeaders: {
        blobContentType: "content-type-original",
      },
    });

    const createSnapshotRes = await blobClient.createSnapshot();
    const blobClientWithSnapshot = blobClient.withSnapshot(createSnapshotRes.snapshot!);

    await blobClient.setHTTPHeaders({
      blobContentType: "content-type-original1",
    });

    const sasURL = await blobClientWithSnapshot.generateSasUrl({
      cacheControl: "cache-control-override",
      contentDisposition: "content-disposition-override",
      contentEncoding: "content-encoding-override",
      contentLanguage: "content-language-override",
      contentType: "content-type-override",
      expiresOn: tmr,
      // ipRange: {
      //   start: "0000:0000:0000:0000:0000:000:000:0000",
      //   end: "ffff:ffff:ffff:ffff:ffff:fff:fff:ffff",
      // },
      permissions: BlobSASPermissions.parse("racwdy"),
      protocol: SASProtocol.HttpsAndHttp,
      startsOn: now,
    });

    const blobClientWithSnapshotAndSAS = new PageBlobClient(
      sasURL,
      newPipeline(new AnonymousCredential()),
    );
    configureBlobStorageClient(recorder, blobClientWithSnapshotAndSAS);

    await blobClientWithSnapshotAndSAS.delete();
    await containerClient.delete();
  });

  it("BlobClient.generateSasUrl should work for blob version with permanentDelete permission", async () => {
    // create versions
    const containerName = recorder.variable("container", getUniqueName("container"));
    const containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();
    const content = "Hello World";
    const blobName = recorder.variable("blob", getUniqueName("blob"));
    const blockBlobClient = containerClient.getBlockBlobClient(blobName);
    const uploadRes = await blockBlobClient.upload(content, content.length);
    await blockBlobClient.upload("", 0);
    const blobClientWithVersion = blockBlobClient.withVersion(uploadRes.versionId!);

    // generate SAS
    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);
    const sasURL = await blobClientWithVersion.generateSasUrl({
      expiresOn: tmr,
      permissions: BlobSASPermissions.parse("racwdxy"),
    });
    const blobClientWithVersionIdAndSAS = new PageBlobClient(
      sasURL,
      newPipeline(new AnonymousCredential()),
    );
    configureBlobStorageClient(recorder, blobClientWithVersionIdAndSAS);

    const properties = await blobClientWithVersionIdAndSAS.getProperties();
    assert.deepStrictEqual(properties.versionId, uploadRes.versionId);

    // delete version
    await blobClientWithVersionIdAndSAS.delete();
    assert.isFalse(await blobClientWithVersionIdAndSAS.exists());
    assert.isTrue(await blockBlobClient.exists());
    await containerClient.delete();
  });

  it("BlobClient.generateSasUrl should work for blob with special namings", async () => {
    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);

    const containerName = recorder.variable(
      "container-with-dash",
      getUniqueName("container-with-dash"),
    );
    const containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();

    // NOTICE: Azure Storage Server will replace "\" with "/" in the blob names
    const blobName = recorder.variable(
      "////Upper/blob/empty /another 汉字 ру́сский язы́к ру́сский язы́к عربي/عربى にっぽんご/にほんご . special ~!@#$%^&*()_+`1234567890-={}|[]\\:\";'<>?,/'+%2F'%25%",
      getUniqueName(
        "////Upper/blob/empty /another 汉字 ру́сский язы́к ру́сский язы́к عربي/عربى にっぽんご/にほんご . special ~!@#$%^&*()_+`1234567890-={}|[]\\:\";'<>?,/'+%2F'%25%",
      ),
    );
    const blobClient = containerClient.getPageBlobClient(blobName);
    await blobClient.create(1024);

    const sasURL = await blobClient.generateSasUrl({
      expiresOn: tmr,
      permissions: BlobSASPermissions.parse("racwd"),
    });
    const blobClientWithSAS = new PageBlobClient(sasURL, newPipeline(new AnonymousCredential()));
    configureBlobStorageClient(recorder, blobClientWithSAS);
    await blobClientWithSAS.getProperties();

    await containerClient.delete();
  });

  it("SAS permission parse from raw object should work", async () => {
    const orderedBlobPermissionStr = "racwdxtme";
    const blobPermission = BlobSASPermissions.parse(orderedBlobPermissionStr);
    assert.deepStrictEqual(
      BlobSASPermissions.from(blobPermission).toString(),
      orderedBlobPermissionStr,
    );

    const orderedContainerPermissionStr = "racwdxltme";
    const containerPermission = ContainerSASPermissions.parse(orderedContainerPermissionStr);
    assert.deepStrictEqual(
      ContainerSASPermissions.from(containerPermission).toString(),
      orderedContainerPermissionStr,
    );

    const orderedAccountPermissionStr = "rwdxftlacup";
    const accountPermission = AccountSASPermissions.parse(orderedAccountPermissionStr);
    assert.deepStrictEqual(
      AccountSASPermissions.from(accountPermission).toString(),
      orderedAccountPermissionStr,
    );
  });

  it("Batch operation should work with container sas", async (ctx) => {
    if (!isLiveMode()) {
      ctx.skip();
    }

    // generate container sas
    const now = new Date(recorder.variable("now", new Date().toISOString()));
    now.setMinutes(now.getMinutes() - 5); // Skip clock skew with server
    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);

    const sharedKeyCredential = blobServiceClient.credential as StorageSharedKeyCredential;

    const containerName = recorder.variable("container", getUniqueName("container"));
    const containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();

    const containerSAS = generateBlobSASQueryParameters(
      {
        containerName: containerClient.containerName,
        expiresOn: tmr,
        permissions: ContainerSASPermissions.parse("racwdl"),
      },
      sharedKeyCredential,
    );

    const sasClient = `${containerClient.url}?${containerSAS}`;
    const containerClientWithSAS = new ContainerClient(sasClient);
    configureBlobStorageClient(recorder, containerClientWithSAS);

    // upload blobs
    const blockBlobCount = 3;
    const blockBlobClients = new Array(blockBlobCount);
    const content = "Hello World";
    for (let i = 0; i < blockBlobCount - 1; i++) {
      const tmpBlobName = `blob${i}`;
      const tmpBlockBlobClient = containerClientWithSAS.getBlockBlobClient(tmpBlobName);
      blockBlobClients[i] = tmpBlockBlobClient;
    }
    const specialBlobName = `å ä ö`;
    const tmpBlockBlobClient = containerClientWithSAS.getBlockBlobClient(specialBlobName);
    blockBlobClients[blockBlobCount - 1] = tmpBlockBlobClient;
    for (let i = 0; i < blockBlobCount; i++) {
      await blockBlobClients[i].upload(content, content.length);
    }

    // Assemble batch delete request.
    const batchDeleteRequest = new BlobBatch();
    for (let i = 0; i < blockBlobCount; i++) {
      await batchDeleteRequest.deleteBlob(blockBlobClients[i]);
    }

    // Submit batch request and verify response.
    const containerScopedBatchClient = containerClientWithSAS.getBlobBatchClient();
    const resp = await containerScopedBatchClient.submitBatch(batchDeleteRequest, {});
    assert.equal(resp.subResponses.length, blockBlobCount);
    assert.equal(resp.subResponsesSucceededCount, blockBlobCount);
    assert.equal(resp.subResponsesFailedCount, 0);

    for (let i = 0; i < blockBlobCount; i++) {
      assert.equal(resp.subResponses[i].errorCode, undefined);
      assert.equal(resp.subResponses[i].status, 202);
      assert.notStrictEqual(resp.subResponses[i].statusMessage, "");
      assert.isTrue(resp.subResponses[i].headers.contains("x-ms-request-id"));
      assert.equal(resp.subResponses[i]._request.url, blockBlobClients[i].url);
    }

    // Verify blobs deleted.
    const resp2 = (await containerClient.listBlobsFlat({}).byPage({ maxPageSize: 1 }).next()).value;
    assert.equal(resp2.segment.blobItems.length, 0);

    await containerClient.delete();
  });

  it("create container with invalid SAS should fail", async () => {
    const tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() - 1);

    const sharedKeyCredential = blobServiceClient["credential"];

    const sas = generateAccountSASQueryParameters(
      {
        expiresOn: tmr,
        // ipRange: {
        //   start: "0000:0000:0000:0000:0000:000:000:0000",
        //   end: "ffff:ffff:ffff:ffff:ffff:fff:fff:ffff",
        // },
        permissions: AccountSASPermissions.parse("rwdlacup"),
        protocol: SASProtocol.HttpsAndHttp,
        resourceTypes: AccountSASResourceTypes.parse("sco").toString(),
        services: AccountSASServices.parse("btqf").toString(),
      },
      sharedKeyCredential as StorageSharedKeyCredential,
    ).toString();

    const sasURL = `${blobServiceClient.url}?${sas}`;
    const serviceClientWithSAS = new BlobServiceClient(sasURL, newPipeline());
    configureBlobStorageClient(recorder, serviceClientWithSAS);

    const containerName = recorder.variable("container", getUniqueName("container"));
    const containerClient = serviceClientWithSAS.getContainerClient(containerName);
    try {
      await containerClient.create();
    } catch (err) {
      assert.isTrue(
        (err as any).details.additionalProperties.AuthenticationErrorDetail.startsWith(
          "Signed expiry time",
        ),
      );
    }
  });
});

describe("Generation for user delegation SAS Node.js only", () => {
  let recorder: Recorder;
  let blobServiceClient: BlobServiceClient;
  let userDelegationKey: UserDelegationKey;
  let accountName: string;
  let now: Date;
  let tmr: Date;
  let containerClient: ContainerClient;
  let blobClient: BlobClient;

  beforeEach(async (ctx) => {
    accountName = env["ACCOUNT_NAME"] ?? "";

    if (!accountName) {
      ctx.skip();
    }
    recorder = await createAndStartRecorder(ctx);
    blobServiceClient = getTokenBSUWithDefaultCredential(recorder);

    now = new Date(recorder.variable("now", new Date().toISOString()));
    now.setHours(now.getHours() - 1);
    tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 5);
    userDelegationKey = await blobServiceClient.getUserDelegationKey(now, tmr);

    const containerName = recorder.variable("container", getUniqueName("container"));
    containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();
    const content = "Hello World";
    const blobName = recorder.variable("blob", getUniqueName("blob"));
    blobClient = containerClient.getBlobClient(blobName);
    const blockBlobClient = blobClient.getBlockBlobClient();
    await blockBlobClient.upload(content, content.length);
  });

  afterEach(async () => {
    if (containerClient) {
      await containerClient.delete();
    }
    if (recorder) {
      await recorder.stop();
    }
  });

  it("user delegation SAS permission m, e for blob should work", async () => {
    const blobSAS = generateBlobSASQueryParameters(
      {
        blobName: blobClient.name,
        containerName: blobClient.containerName,
        expiresOn: tmr,
        permissions: BlobSASPermissions.parse("racwdxtme"),
        version: "2020-02-10",
      },
      userDelegationKey,
      accountName,
    );

    const blobClientWithSAS = new BlobClient(`${blobClient.url}?${blobSAS}`);
    configureBlobStorageClient(recorder, blobClientWithSAS);
    await blobClientWithSAS.getProperties();
  });

  it("SAS permission m, e for container should work", async () => {
    const sas = generateBlobSASQueryParameters(
      {
        containerName: containerClient.containerName,
        expiresOn: tmr,
        permissions: ContainerSASPermissions.parse("racwdltxme"),
        version: "2020-02-10",
      },
      userDelegationKey,
      accountName,
    );

    const containerClientWithSAS = new ContainerClient(`${containerClient.url}?${sas}`);
    configureBlobStorageClient(recorder, containerClientWithSAS);
    await containerClientWithSAS.listBlobsFlat().byPage().next();
  });

  it("saoid and scid should work", async () => {
    const guid = "b77d5205-ddb5-42e1-80ee-26c74a5e9333";
    const authorizedGuid = "b77d5205-ddb5-42e1-80ee-26c74a5e9333";
    const blobSAS = generateBlobSASQueryParameters(
      {
        blobName: blobClient.name,
        containerName: blobClient.containerName,
        expiresOn: tmr,
        permissions: BlobSASPermissions.parse("racwdxtme"),
        version: "2020-02-10",
        preauthorizedAgentObjectId: authorizedGuid,
        correlationId: guid,
      },
      userDelegationKey,
      accountName,
    );

    const blobClientWithSAS = new BlobClient(`${blobClient.url}?${blobSAS}`);
    configureBlobStorageClient(recorder, blobClientWithSAS);
    await blobClientWithSAS.getProperties();
  });
});

describe("Shared Access Signature (SAS) generation Node.js Only - ImmutabilityPolicy", () => {
  let blobServiceClient: BlobServiceClient;
  let containerName: string;
  let containerClient: ContainerClient;
  let blobName: string;
  let blobClient: BlobClient;
  const content = "Hello World";

  let recorder: Recorder;

  beforeEach(async (ctx) => {
    try {
      containerName = getImmutableContainerName();
    } catch {
      ctx.skip();
    }
    recorder = await createAndStartRecorder(ctx);
    blobServiceClient = getBSU(recorder);
    containerClient = blobServiceClient.getContainerClient(containerName);
    blobName = recorder.variable("blob", getUniqueName("blob"));
    blobClient = containerClient.getBlobClient(blobName);
  });

  afterEach(async () => {
    if (containerClient) {
      const listResult = (
        await containerClient
          .listBlobsFlat({
            includeImmutabilityPolicy: true,
          })
          .byPage()
          .next()
      ).value;

      for (let i = 0; i < listResult.segment.blobItems!.length; ++i) {
        const deleteBlobClient = containerClient.getBlobClient(
          listResult.segment.blobItems[i].name,
        );
        await deleteBlobClient.setLegalHold(false);
        await deleteBlobClient.deleteImmutabilityPolicy();
        await deleteBlobClient.delete();
      }
      if (recorder) {
        await recorder.stop();
      }
    }
  });

  it("Account sas - set immutability policy and legalhold with account SAS should work", async () => {
    const blockBlobClient = blobClient.getBlockBlobClient();
    await blockBlobClient.upload(content, content.length);

    const aDayLater = new Date(recorder.variable("aDayLater", new Date().toISOString()));
    aDayLater.setDate(aDayLater.getDate() + 1);

    const sas = generateAccountSASQueryParameters(
      {
        expiresOn: aDayLater,
        // ipRange: {
        //   start: "0000:0000:0000:0000:0000:000:000:0000",
        //   end: "ffff:ffff:ffff:ffff:ffff:fff:fff:ffff",
        // },
        permissions: AccountSASPermissions.parse("rwdlacupi"),
        protocol: SASProtocol.HttpsAndHttp,
        resourceTypes: AccountSASResourceTypes.parse("sco").toString(),
        services: AccountSASServices.parse("btqf").toString(),
        version: "2020-08-04",
      },
      blobServiceClient.credential as StorageSharedKeyCredential,
    ).toString();

    const sasClient = `${blobServiceClient.url}?${sas}`;
    const accountSASServiceClient = new BlobServiceClient(sasClient, newPipeline());
    configureBlobStorageClient(recorder, accountSASServiceClient);

    const sasBlobClient = accountSASServiceClient
      .getContainerClient(containerName)
      .getBlobClient(blobName);

    const minutesLater = new Date(recorder.variable("minutesLater", new Date().toISOString()));
    minutesLater.setMinutes(minutesLater.getMinutes() + 5);

    const result = await sasBlobClient.setImmutabilityPolicy({
      expiriesOn: minutesLater,
      policyMode: "Unlocked",
    });

    assert.isDefined(result.immutabilityPolicyExpiry);
    assert.equal(
      result.immutabilityPolicyMode,
      "unlocked" as BlobImmutabilityPolicyMode | undefined,
    );

    const setLegalHoldResult = await sasBlobClient.setLegalHold(true);
    assert.isDefined(setLegalHoldResult.legalHold);

    const propertiesResult = await blobClient.getProperties();

    assert.isDefined(propertiesResult.immutabilityPolicyExpiresOn);
    assert.equal(
      propertiesResult.immutabilityPolicyMode,
      "unlocked" as BlobImmutabilityPolicyMode | undefined,
    );
    assert.isDefined(propertiesResult.legalHold);
  });

  it("Container sas - set immutability policy and legalhold with container SAS should work", async () => {
    const blockBlobClient = blobClient.getBlockBlobClient();
    await blockBlobClient.upload(content, content.length);

    const aDayLater = new Date(recorder.variable("aDayLater", new Date().toISOString()));
    aDayLater.setDate(aDayLater.getDate() + 1);
    const containerSAS = generateBlobSASQueryParameters(
      {
        containerName: containerClient.containerName,
        expiresOn: aDayLater,
        // ipRange: {
        //   start: "0000:0000:0000:0000:0000:000:000:0000",
        //   end: "ffff:ffff:ffff:ffff:ffff:fff:fff:ffff",
        // },
        permissions: ContainerSASPermissions.parse("i"),
        protocol: SASProtocol.HttpsAndHttp,
        version: "2020-08-04",
      },
      blobServiceClient.credential as StorageSharedKeyCredential,
    );
    const sasContainerClient = new ContainerClient(`${containerClient.url}?${containerSAS}`);
    configureBlobStorageClient(recorder, sasContainerClient);
    const sasBlobClient = sasContainerClient.getBlobClient(blobName);

    const minutesLater = new Date(recorder.variable("minutesLater", new Date().toISOString()));
    minutesLater.setMinutes(minutesLater.getMinutes() + 5);

    const result = await sasBlobClient.setImmutabilityPolicy({
      expiriesOn: minutesLater,
      policyMode: "Unlocked",
    });

    assert.isDefined(result.immutabilityPolicyExpiry);
    assert.equal(
      result.immutabilityPolicyMode,
      "unlocked" as BlobImmutabilityPolicyMode | undefined,
    );

    const setLegalHoldResult = await sasBlobClient.setLegalHold(true);
    assert.isDefined(setLegalHoldResult.legalHold);

    const propertiesResult = await blobClient.getProperties();

    assert.isDefined(propertiesResult.immutabilityPolicyExpiresOn);
    assert.equal(
      propertiesResult.immutabilityPolicyMode,
      "unlocked" as BlobImmutabilityPolicyMode | undefined,
    );
    assert.isDefined(propertiesResult.legalHold);
  });

  it("Blob sas - set immutability policy and legalhold with blob SAS should work", async () => {
    const blockBlobClient = blobClient.getBlockBlobClient();
    await blockBlobClient.upload(content, content.length);

    const aDayLater = new Date(recorder.variable("aDayLater", new Date().toISOString()));
    aDayLater.setDate(aDayLater.getDate() + 1);
    const blobSAS = generateBlobSASQueryParameters(
      {
        blobName: blobClient.name,
        containerName: blobClient.containerName,
        expiresOn: aDayLater,
        permissions: BlobSASPermissions.parse("i"),
        version: "2020-08-04",
      },
      blobServiceClient.credential as StorageSharedKeyCredential,
    );
    const sasBlobClient = new BlobClient(`${blobClient.url}?${blobSAS}`);
    configureBlobStorageClient(recorder, sasBlobClient);

    const minutesLater = new Date(recorder.variable("minutesLater", new Date().toISOString()));
    minutesLater.setMinutes(minutesLater.getMinutes() + 5);

    const result = await sasBlobClient.setImmutabilityPolicy({
      expiriesOn: minutesLater,
      policyMode: "Unlocked",
    });

    assert.isDefined(result.immutabilityPolicyExpiry);
    assert.equal(
      result.immutabilityPolicyMode,
      "unlocked" as BlobImmutabilityPolicyMode | undefined,
    );

    const setLegalHoldResult = await sasBlobClient.setLegalHold(true);
    assert.isDefined(setLegalHoldResult.legalHold);

    const propertiesResult = await blobClient.getProperties();

    assert.isDefined(propertiesResult.immutabilityPolicyExpiresOn);
    assert.equal(
      propertiesResult.immutabilityPolicyMode,
      "unlocked" as BlobImmutabilityPolicyMode | undefined,
    );
    assert.isDefined(propertiesResult.legalHold);
  });
});

describe("Generation for user delegation SAS against container Node.js only", () => {
  let recorder: Recorder;

  let blobServiceClient: BlobServiceClient;
  let containerClient: ContainerClient;
  let now: Date;
  let tmr: Date;
  let userDelegationKey: UserDelegationKey;
  beforeEach(async (ctx) => {
    recorder = await createAndStartRecorder(ctx);

    try {
      blobServiceClient = getTokenBSUWithDefaultCredential(recorder);
    } catch {
      // Requires bearer token for this case which cannot be generated in the runtime
      // Make sure this case passed in sanity test
      ctx.skip();
    }
    const containerName = recorder.variable("container", getUniqueName("container"));
    containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();

    now = new Date(recorder.variable("now", new Date().toISOString()));
    now.setHours(now.getHours() - 1);
    tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 1);
    userDelegationKey = await blobServiceClient.getUserDelegationKey(now, tmr);
  });

  afterEach(async () => {
    if (containerClient) {
      await containerClient.delete();
    }
    await recorder.stop();
  });

  it("generateUserDelegationSasUrl should work with all configurations", async () => {
    const generateSASOptions = {
      expiresOn: tmr,
      // ipRange: {
      //   start: "0000:0000:0000:0000:0000:000:000:0000",
      //   end: "ffff:ffff:ffff:ffff:ffff:fff:fff:ffff",
      // },
      permissions: ContainerSASPermissions.parse("racwdl"),
      protocol: SASProtocol.HttpsAndHttp,
      startsOn: now,
      version: SERVICE_VERSION,
    };

    const containerSasUrl = await containerClient.generateUserDelegationSasUrl(
      generateSASOptions,
      userDelegationKey,
    );

    const containerClientWithSAS = new ContainerClient(
      containerSasUrl,
      newPipeline(new AnonymousCredential()),
    );
    configureBlobStorageClient(recorder, containerClientWithSAS);

    const result = (await containerClientWithSAS.listBlobsFlat().byPage().next()).value;
    assert.isAbove(result.serviceEndpoint.length, 0);
    assert.deepStrictEqual(result.continuationToken, "");

    const stringToSign = containerClient.generateUserDelegationSasStringToSign(
      generateSASOptions,
      userDelegationKey,
    );

    const userDelegationKeyCredential = new UserDelegationKeyCredential(
      blobServiceClient.accountName,
      userDelegationKey,
    );
    const signature = userDelegationKeyCredential.computeHMACSHA256(stringToSign);
    assert.deepEqual(signature, getSignatureFromSasUrl(containerSasUrl));
  });

  it("generateUserDelegationSasUrl should work with minimum parameters", async () => {
    const generateSasOptions = {
      expiresOn: tmr,
      permissions: ContainerSASPermissions.parse("racwdl"),
    };

    const containerSasUrl = await containerClient.generateUserDelegationSasUrl(
      generateSasOptions,
      userDelegationKey,
    );

    const containerClientWithSAS = new ContainerClient(
      containerSasUrl,
      newPipeline(new AnonymousCredential()),
    );
    configureBlobStorageClient(recorder, containerClientWithSAS);

    const result = (await containerClientWithSAS.listBlobsFlat().byPage().next()).value;
    assert.isAbove(result.serviceEndpoint.length, 0);
    assert.deepStrictEqual(result.continuationToken, "");

    const stringToSign = containerClient.generateUserDelegationSasStringToSign(
      generateSasOptions,
      userDelegationKey,
    );

    const userDelegationKeyCredential = new UserDelegationKeyCredential(
      blobServiceClient.accountName,
      userDelegationKey,
    );
    const signature = userDelegationKeyCredential.computeHMACSHA256(stringToSign);
    assert.deepEqual(signature, getSignatureFromSasUrl(containerSasUrl));
  });

  it("SAS permission m, e for container should work", async () => {
    const generateSasOptions = {
      expiresOn: tmr,
      permissions: ContainerSASPermissions.parse("racwdltxme"),
      version: "2020-02-10",
    };

    const containerSasUrl = await containerClient.generateUserDelegationSasUrl(
      generateSasOptions,
      userDelegationKey,
    );
    const containerClientWithSAS = new ContainerClient(containerSasUrl);
    configureBlobStorageClient(recorder, containerClientWithSAS);
    await containerClientWithSAS.listBlobsFlat().byPage().next();

    const stringToSign = containerClient.generateUserDelegationSasStringToSign(
      generateSasOptions,
      userDelegationKey,
    );

    const userDelegationKeyCredential = new UserDelegationKeyCredential(
      blobServiceClient.accountName,
      userDelegationKey,
    );
    const signature = userDelegationKeyCredential.computeHMACSHA256(stringToSign);
    assert.deepEqual(signature, getSignatureFromSasUrl(containerSasUrl));
  });
});

describe("Generation for user delegation SAS against blob Node.js only", () => {
  let recorder: Recorder;
  let blobServiceClient: BlobServiceClient;
  let userDelegationKey: UserDelegationKey;
  let now: Date;
  let tmr: Date;
  let containerClient: ContainerClient;
  let blobClient: BlobClient;

  beforeEach(async (ctx) => {
    recorder = await createAndStartRecorder(ctx);

    try {
      blobServiceClient = getTokenBSUWithDefaultCredential(recorder);
    } catch {
      ctx.skip();
    }

    now = new Date(recorder.variable("now", new Date().toISOString()));
    now.setHours(now.getHours() - 1);
    tmr = new Date(recorder.variable("tmr", new Date().toISOString()));
    tmr.setDate(tmr.getDate() + 5);
    userDelegationKey = await blobServiceClient.getUserDelegationKey(now, tmr);

    const containerName = recorder.variable("container", getUniqueName("container"));
    containerClient = blobServiceClient.getContainerClient(containerName);
    await containerClient.create();
    const content = "Hello World";
    const blobName = recorder.variable("blob", getUniqueName("blob"));
    blobClient = containerClient.getBlobClient(blobName);
    const blockBlobClient = blobClient.getBlockBlobClient();
    await blockBlobClient.upload(content, content.length);
  });

  afterEach(async () => {
    if (containerClient) {
      await containerClient.delete();
    }
    await recorder.stop();
  });

  it("generateUserDelegationSasUrl should work", async () => {
    const blobName = recorder.variable("pageBlob", getUniqueName("pageBlob"));
    const pageBlobClient = containerClient.getPageBlobClient(blobName);
    await pageBlobClient.create(1024, {
      blobHTTPHeaders: {
        blobContentType: "content-type-original",
      },
    });

    const generateSasOptions = {
      cacheControl: "cache-control-override",
      contentDisposition: "content-disposition-override",
      contentEncoding: "content-encoding-override",
      contentLanguage: "content-language-override",
      contentType: "content-type-override",
      expiresOn: tmr,
      // ipRange: {
      //   start: "0000:0000:0000:0000:0000:000:000:0000",
      //   end: "ffff:ffff:ffff:ffff:ffff:fff:fff:ffff",
      // },
      permissions: BlobSASPermissions.parse("racwd"),
      protocol: SASProtocol.HttpsAndHttp,
      startsOn: now,
    };

    const sasUrl = await pageBlobClient.generateUserDelegationSasUrl(
      generateSasOptions,
      userDelegationKey,
    );

    const blobClientWithSAS = new PageBlobClient(sasUrl, newPipeline(new AnonymousCredential()));
    configureBlobStorageClient(recorder, blobClientWithSAS);

    const properties = await blobClientWithSAS.getProperties();
    assert.equal(properties.cacheControl, "cache-control-override");
    assert.equal(properties.contentDisposition, "content-disposition-override");
    assert.equal(properties.contentEncoding, "content-encoding-override");
    assert.equal(properties.contentLanguage, "content-language-override");
    assert.equal(properties.contentType, "content-type-override");

    const stringToSign = pageBlobClient.generateUserDelegationSasStringToSign(
      generateSasOptions,
      userDelegationKey,
    );
    const userDelegationKeyCredential = new UserDelegationKeyCredential(
      blobServiceClient.accountName,
      userDelegationKey,
    );
    const signature = userDelegationKeyCredential.computeHMACSHA256(stringToSign);
    assert.deepEqual(signature, getSignatureFromSasUrl(sasUrl));
  });

  it("generateUserDelegationSasUrl should work with permanentDelete permssion", async () => {
    const generateSasOptions = {
      cacheControl: "cache-control-override",
      contentDisposition: "content-disposition-override",
      contentEncoding: "content-encoding-override",
      contentLanguage: "content-language-override",
      contentType: "content-type-override",
      expiresOn: tmr,
      // ipRange: {
      //   start: "0000:0000:0000:0000:0000:000:000:0000",
      //   end: "ffff:ffff:ffff:ffff:ffff:fff:fff:ffff",
      // },
      permissions: BlobSASPermissions.parse("racwdy"),
      protocol: SASProtocol.HttpsAndHttp,
      startsOn: now,
    };

    const blobSasUrl = await blobClient.generateUserDelegationSasUrl(
      generateSasOptions,
      userDelegationKey,
    );
    const blobClientWithSAS = new BlobClient(blobSasUrl, newPipeline(new AnonymousCredential()));
    configureBlobStorageClient(recorder, blobClientWithSAS);

    const stringToSign = blobClient.generateUserDelegationSasStringToSign(
      generateSasOptions,
      userDelegationKey,
    );
    const userDelegationKeyCredential = new UserDelegationKeyCredential(
      blobServiceClient.accountName,
      userDelegationKey,
    );
    const signature = userDelegationKeyCredential.computeHMACSHA256(stringToSign);
    assert.deepEqual(signature, getSignatureFromSasUrl(blobSasUrl));

    await blobClientWithSAS.delete();
  });

  it("generateUserDelegationSasUrl should work with encryption scope", async (ctx) => {
    let encryptionScopeName: string;
    try {
      encryptionScopeName = getEncryptionScope_1();
    } catch {
      ctx.skip();
      return;
    }

    const blobName = recorder.variable("pageBlob", getUniqueName("pageBlob"));
    const pageBlobClient = containerClient.getPageBlobClient(blobName);

    const generateSasOptions = {
      cacheControl: "cache-control-override",
      contentDisposition: "content-disposition-override",
      contentEncoding: "content-encoding-override",
      contentLanguage: "content-language-override",
      contentType: "content-type-override",
      expiresOn: tmr,
      // ipRange: {
      //   start: "0000:0000:0000:0000:0000:000:000:0000",
      //   end: "ffff:ffff:ffff:ffff:ffff:fff:fff:ffff",
      // },
      permissions: BlobSASPermissions.parse("racwdy"),
      protocol: SASProtocol.HttpsAndHttp,
      startsOn: now,
      encryptionScope: encryptionScopeName,
    };

    const blobSasUrl = await pageBlobClient.generateUserDelegationSasUrl(
      generateSasOptions,
      userDelegationKey,
    );
    const blobClientWithSAS = new PageBlobClient(
      blobSasUrl,
      newPipeline(new AnonymousCredential()),
    );
    configureBlobStorageClient(recorder, blobClientWithSAS);
    await blobClientWithSAS.create(1024, {
      encryptionScope: encryptionScopeName,
    });

    const stringToSign = pageBlobClient.generateUserDelegationSasStringToSign(
      generateSasOptions,
      userDelegationKey,
    );
    const userDelegationKeyCredential = new UserDelegationKeyCredential(
      blobServiceClient.accountName,
      userDelegationKey,
    );
    const signature = userDelegationKeyCredential.computeHMACSHA256(stringToSign);
    assert.deepEqual(signature, getSignatureFromSasUrl(blobSasUrl));

    await blobClientWithSAS.delete();
  });

  it("generateUserDelegationSasUrl should work for blob snapshot", async () => {
    const response = await blobClient.createSnapshot();
    const blobClientWithSnapshot = blobClient.withSnapshot(response.snapshot!);

    const generateSasOptions = {
      cacheControl: "cache-control-override",
      contentDisposition: "content-disposition-override",
      contentEncoding: "content-encoding-override",
      contentLanguage: "content-language-override",
      contentType: "content-type-override",
      expiresOn: tmr,
      // ipRange: {
      //   start: "0000:0000:0000:0000:0000:000:000:0000",
      //   end: "ffff:ffff:ffff:ffff:ffff:fff:fff:ffff",
      // },
      permissions: BlobSASPermissions.parse("racwd"),
      protocol: SASProtocol.HttpsAndHttp,
      startsOn: now,
    };

    const blobSasUrl = await blobClientWithSnapshot.generateUserDelegationSasUrl(
      generateSasOptions,
      userDelegationKey,
    );

    const blobClientWithSAS = new BlobClient(blobSasUrl, newPipeline(new AnonymousCredential()));
    configureBlobStorageClient(recorder, blobClientWithSAS);

    const properties = await blobClientWithSAS.getProperties();
    assert.equal(properties.cacheControl, "cache-control-override");
    assert.equal(properties.contentDisposition, "content-disposition-override");
    assert.equal(properties.contentEncoding, "content-encoding-override");
    assert.equal(properties.contentLanguage, "content-language-override");
    assert.equal(properties.contentType, "content-type-override");

    const stringToSign = blobClientWithSnapshot.generateUserDelegationSasStringToSign(
      generateSasOptions,
      userDelegationKey,
    );
    const userDelegationKeyCredential = new UserDelegationKeyCredential(
      blobServiceClient.accountName,
      userDelegationKey,
    );
    const signature = userDelegationKeyCredential.computeHMACSHA256(stringToSign);
    assert.deepEqual(signature, getSignatureFromSasUrl(blobSasUrl));
  });

  it("generateUserDelegationSasUrl should work with permanentDelete permission for blob snapshot", async () => {
    const response = await blobClient.createSnapshot();
    const blobClientWithSnapshot = blobClient.withSnapshot(response.snapshot!);

    const generateSasOptions = {
      expiresOn: tmr,
      // ipRange: {
      //   start: "0000:0000:0000:0000:0000:000:000:0000",
      //   end: "ffff:ffff:ffff:ffff:ffff:fff:fff:ffff",
      // },
      permissions: BlobSASPermissions.parse("racwdy"),
      protocol: SASProtocol.HttpsAndHttp,
      startsOn: now,
      snapshotTime: response.snapshot,
    };

    const blobSasUrl = await blobClientWithSnapshot.generateUserDelegationSasUrl(
      generateSasOptions,
      userDelegationKey,
    );
    const blobClientWithSAS = new BlobClient(blobSasUrl, newPipeline(new AnonymousCredential()));
    configureBlobStorageClient(recorder, blobClientWithSAS);
    await blobClientWithSAS.delete();

    const stringToSign = blobClientWithSnapshot.generateUserDelegationSasStringToSign(
      generateSasOptions,
      userDelegationKey,
    );
    const userDelegationKeyCredential = new UserDelegationKeyCredential(
      blobServiceClient.accountName,
      userDelegationKey,
    );
    const signature = userDelegationKeyCredential.computeHMACSHA256(stringToSign);
    assert.deepEqual(signature, getSignatureFromSasUrl(blobSasUrl));
  });

  it("generateUserDelegationSasUrl with permission m, e should work", async () => {
    const generateSasOptions = {
      expiresOn: tmr,
      permissions: BlobSASPermissions.parse("racwdxtme"),
      version: "2020-02-10",
    };

    const blobSasUrl = await blobClient.generateUserDelegationSasUrl(
      generateSasOptions,
      userDelegationKey,
    );
    const blobClientWithSAS = new BlobClient(blobSasUrl);
    configureBlobStorageClient(recorder, blobClientWithSAS);
    await blobClientWithSAS.getProperties();

    const stringToSign = blobClient.generateUserDelegationSasStringToSign(
      generateSasOptions,
      userDelegationKey,
    );
    const userDelegationKeyCredential = new UserDelegationKeyCredential(
      blobServiceClient.accountName,
      userDelegationKey,
    );
    const signature = userDelegationKeyCredential.computeHMACSHA256(stringToSign);
    assert.deepEqual(signature, getSignatureFromSasUrl(blobSasUrl));
  });

  it("generateUserDelegationSasUrl with saoid and scid should work", async () => {
    const guid = "b77d5205-ddb5-42e1-80ee-26c74a5e9333";
    const authorizedGuid = "b77d5205-ddb5-42e1-80ee-26c74a5e9333";
    const generateSasOptions = {
      expiresOn: tmr,
      permissions: BlobSASPermissions.parse("racwdxtme"),
      version: "2020-02-10",
      preauthorizedAgentObjectId: authorizedGuid,
      correlationId: guid,
    };

    const blobSasUrl = await blobClient.generateUserDelegationSasUrl(
      generateSasOptions,
      userDelegationKey,
    );
    const blobClientWithSAS = new BlobClient(blobSasUrl);
    configureBlobStorageClient(recorder, blobClientWithSAS);
    await blobClientWithSAS.getProperties();

    const stringToSign = blobClient.generateUserDelegationSasStringToSign(
      generateSasOptions,
      userDelegationKey,
    );
    const userDelegationKeyCredential = new UserDelegationKeyCredential(
      blobServiceClient.accountName,
      userDelegationKey,
    );
    const signature = userDelegationKeyCredential.computeHMACSHA256(stringToSign);
    assert.deepEqual(signature, getSignatureFromSasUrl(blobSasUrl));
  });
});

describe("SAS validation", () => {
  const sharedKeyCredential = new StorageSharedKeyCredential(
    "myaccount",
    Buffer.from("secretkey").toString("base64"),
  );
  const startsOn = new Date("2026-01-01T00:00:00Z");
  const expiresOn = new Date("2026-01-02T00:00:00Z");
  const baseUserDelegationKey: UserDelegationKey = {
    signedObjectId: "11111111-1111-1111-1111-111111111111",
    signedTenantId: "22222222-2222-2222-2222-222222222222",
    signedStartsOn: startsOn,
    signedExpiresOn: expiresOn,
    signedService: "b",
    signedVersion: "2026-04-06",
    value: Buffer.from("udkvalue").toString("base64"),
  };

  it("rejects non-empty requestHeaders and requestQueryParameters for Shared Key SAS across versions", () => {
    for (const version of [undefined, "2020-12-06", "2020-02-10", "2018-11-09", "2015-04-05"]) {
      assert.throws(
        () =>
          generateBlobSASQueryParameters(
            {
              containerName: "mycontainer",
              blobName: "myblob",
              permissions: BlobSASPermissions.parse("r"),
              expiresOn,
              version,
              requestHeaders: { "x-ms-custom": "val" },
            },
            sharedKeyCredential,
          ),
        RangeError,
        /^requestHeaders is only supported for User Delegation SAS and cannot be used with a Shared Key credential\.$/,
      );

      assert.throws(
        () =>
          generateBlobSASQueryParameters(
            {
              containerName: "mycontainer",
              blobName: "myblob",
              permissions: BlobSASPermissions.parse("r"),
              expiresOn,
              version,
              requestQueryParameters: { custom: "val" },
            },
            sharedKeyCredential,
          ),
        RangeError,
        /^requestQueryParameters is only supported for User Delegation SAS and cannot be used with a Shared Key credential\.$/,
      );
    }
  });

  it("allows empty or undefined requestHeaders and requestQueryParameters for Shared Key SAS", () => {
    const sas1 = generateBlobSASQueryParameters(
      {
        containerName: "mycontainer",
        blobName: "myblob",
        permissions: BlobSASPermissions.parse("r"),
        expiresOn,
        requestHeaders: {},
        requestQueryParameters: {},
      },
      sharedKeyCredential,
    );
    assert.isNotEmpty(sas1.signature);

    const sas2 = generateBlobSASQueryParameters(
      {
        containerName: "mycontainer",
        blobName: "myblob",
        permissions: BlobSASPermissions.parse("r"),
        expiresOn,
      },
      sharedKeyCredential,
    );
    assert.strictEqual(sas1.signature, sas2.signature);
  });

  it("preserves exact string-to-sign for User Delegation SAS 2026-04-06 requestHeaders and requestQueryParameters", () => {
    const udkCredential = new UserDelegationKeyCredential("myaccount", baseUserDelegationKey);
    const buildExpected = (headersBlock: string, queryBlock: string): string =>
      [
        "r",
        "2026-01-01T00:00:00Z",
        "2026-01-02T00:00:00Z",
        "/blob/myaccount/mycontainer/myblob",
        baseUserDelegationKey.signedObjectId,
        baseUserDelegationKey.signedTenantId,
        "2026-01-01T00:00:00Z",
        "2026-01-02T00:00:00Z",
        "b",
        "2026-04-06",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "2026-04-06",
        "b",
        "",
        "",
        headersBlock,
        queryBlock,
        "",
        "",
        "",
        "",
        "",
      ].join("\n");

    const cases: Array<{
      requestHeaders?: Record<string, string>;
      requestQueryParameters?: Record<string, string>;
      expectedHeadersBlock: string;
      expectedQueryBlock: string;
      expectedHeaderKeys?: string;
      expectedQueryKeys?: string;
    }> = [
      { expectedHeadersBlock: "", expectedQueryBlock: "" },
      {
        requestHeaders: {},
        requestQueryParameters: {},
        expectedHeadersBlock: "",
        expectedQueryBlock: "",
        expectedHeaderKeys: "",
        expectedQueryKeys: "",
      },
      {
        requestHeaders: { "x-ms-h1": "v1" },
        expectedHeadersBlock: "x-ms-h1:v1\n",
        expectedQueryBlock: "",
        expectedHeaderKeys: "x-ms-h1",
      },
      {
        requestQueryParameters: { q1: "v1" },
        expectedHeadersBlock: "",
        expectedQueryBlock: "\nq1:v1",
        expectedQueryKeys: "q1",
      },
      {
        requestHeaders: { "x-ms-h1": "v1", "x-ms-h2": "v2" },
        requestQueryParameters: { q1: "v1", q2: "v2" },
        expectedHeadersBlock: "x-ms-h1:v1\nx-ms-h2:v2\n",
        expectedQueryBlock: "\nq1:v1\nq2:v2",
        expectedHeaderKeys: "x-ms-h1,x-ms-h2",
        expectedQueryKeys: "q1,q2",
      },
    ];

    for (const c of cases) {
      const sas = generateBlobSASQueryParameters(
        {
          containerName: "mycontainer",
          blobName: "myblob",
          permissions: BlobSASPermissions.parse("r"),
          startsOn,
          expiresOn,
          version: "2026-04-06",
          requestHeaders: c.requestHeaders,
          requestQueryParameters: c.requestQueryParameters,
        },
        baseUserDelegationKey,
        "myaccount",
      );
      assert.strictEqual(
        sas.signature,
        udkCredential.computeHMACSHA256(
          buildExpected(c.expectedHeadersBlock, c.expectedQueryBlock),
        ),
      );
      assert.strictEqual(sas.requestHeaderKeys, c.expectedHeaderKeys);
      assert.strictEqual(sas.requestQueryParameterKeys, c.expectedQueryKeys);
    }

    let headerReads = 0;
    const getterHeaders: Record<string, string> = {};
    Object.defineProperty(getterHeaders, "x-ms-h1", {
      enumerable: true,
      get: () => (++headerReads === 1 ? "v1" : "bad\ninjected"),
    });
    let queryReads = 0;
    const getterQuery: Record<string, string> = {};
    Object.defineProperty(getterQuery, "q1", {
      enumerable: true,
      get: () => (++queryReads === 1 ? "v1" : "bad\ninjected"),
    });
    const getterSas = generateBlobSASQueryParameters(
      {
        containerName: "mycontainer",
        blobName: "myblob",
        permissions: BlobSASPermissions.parse("r"),
        startsOn,
        expiresOn,
        version: "2026-04-06",
        requestHeaders: getterHeaders,
        requestQueryParameters: getterQuery,
      },
      baseUserDelegationKey,
      "myaccount",
    );
    assert.strictEqual(headerReads, 1);
    assert.strictEqual(queryReads, 1);
    assert.strictEqual(
      getterSas.signature,
      udkCredential.computeHMACSHA256(buildExpected("x-ms-h1:v1\n", "\nq1:v1")),
    );
  });

  const newlineErrorPattern = /^SAS fields cannot contain newline characters\.$/;

  it("rejects LF and CRLF in Account SAS fields across versions", () => {
    for (const newline of ["\n", "\r\n"]) {
      const injected = `val${newline}injected`;

      for (const version of ["2020-12-06", "2018-11-09"]) {
        assert.throws(
          () =>
            generateAccountSASQueryParameters(
              {
                permissions: AccountSASPermissions.parse("r"),
                services: AccountSASServices.parse("b").toString(),
                resourceTypes: AccountSASResourceTypes.parse("s").toString(),
                expiresOn,
                version,
                ipRange: { start: injected },
              },
              sharedKeyCredential,
            ),
          RangeError,
          newlineErrorPattern,
        );

        assert.throws(
          () =>
            generateAccountSASQueryParameters(
              {
                permissions: AccountSASPermissions.parse("r"),
                services: AccountSASServices.parse("b").toString(),
                resourceTypes: AccountSASResourceTypes.parse("s").toString(),
                expiresOn,
                version,
                protocol: injected as SASProtocol,
              },
              sharedKeyCredential,
            ),
          RangeError,
          newlineErrorPattern,
        );

        assert.throws(
          () =>
            generateAccountSASQueryParameters(
              {
                permissions: AccountSASPermissions.parse("r"),
                services: AccountSASServices.parse("b").toString(),
                resourceTypes: AccountSASResourceTypes.parse("s").toString(),
                expiresOn,
                version,
              },
              new StorageSharedKeyCredential(injected, Buffer.from("secretkey").toString("base64")),
            ),
          RangeError,
          newlineErrorPattern,
        );
      }

      assert.throws(
        () =>
          generateAccountSASQueryParameters(
            {
              permissions: AccountSASPermissions.parse("r"),
              services: AccountSASServices.parse("b").toString(),
              resourceTypes: AccountSASResourceTypes.parse("s").toString(),
              expiresOn,
              version: "2020-12-06",
              encryptionScope: injected,
            },
            sharedKeyCredential,
          ),
        RangeError,
        newlineErrorPattern,
      );

      assert.throws(
        () =>
          generateAccountSASQueryParameters(
            {
              permissions: AccountSASPermissions.parse("r"),
              services: AccountSASServices.parse("b").toString(),
              resourceTypes: AccountSASResourceTypes.parse("s").toString(),
              expiresOn,
              version: `2020-12-06${newline}extra`,
            },
            sharedKeyCredential,
          ),
        RangeError,
        newlineErrorPattern,
      );
    }
  });

  it("rejects LF and CRLF in Blob Service SAS fields across Shared Key versions", () => {
    for (const newline of ["\n", "\r\n"]) {
      const injected = `val${newline}injected`;

      for (const version of ["2020-12-06", "2020-02-10", "2018-11-09", "2015-04-05"]) {
        const cases: Partial<Parameters<typeof generateBlobSASQueryParameters>[0]>[] = [
          { containerName: injected },
          { blobName: injected },
          { identifier: injected },
          { ipRange: { start: injected } },
          { ipRange: { start: "0.0.0.0", end: injected } },
          { cacheControl: injected },
          { contentDisposition: injected },
          { contentEncoding: injected },
          { contentLanguage: injected },
          { contentType: injected },
        ];
        if (version >= "2018-11-09") {
          cases.push({ snapshotTime: injected });
        }
        if (version >= "2020-12-06") {
          cases.push({ encryptionScope: injected });
        }

        for (const override of cases) {
          assert.throws(
            () =>
              generateBlobSASQueryParameters(
                {
                  containerName: "mycontainer",
                  blobName: "myblob",
                  permissions: BlobSASPermissions.parse("r"),
                  expiresOn,
                  version,
                  ...override,
                },
                sharedKeyCredential,
              ),
            RangeError,
            newlineErrorPattern,
          );
        }
      }

      // Custom toString() injection
      assert.throws(
        () =>
          generateBlobSASQueryParameters(
            {
              containerName: "mycontainer",
              blobName: "myblob",
              permissions: BlobSASPermissions.parse("r"),
              expiresOn,
              cacheControl: { toString: () => injected } as unknown as string,
            },
            sharedKeyCredential,
          ),
        RangeError,
        newlineErrorPattern,
      );
    }
  });

  it("rejects LF and CRLF in Blob User Delegation SAS fields across versions", () => {
    for (const newline of ["\n", "\r\n"]) {
      const injected = `val${newline}injected`;

      for (const version of [
        "2026-04-06",
        "2025-07-05",
        "2020-12-06",
        "2020-02-10",
        "2018-11-09",
      ]) {
        assert.throws(
          () =>
            generateBlobSASQueryParameters(
              {
                containerName: "mycontainer",
                blobName: injected,
                permissions: BlobSASPermissions.parse("r"),
                expiresOn,
                version,
              },
              baseUserDelegationKey,
              "myaccount",
            ),
          RangeError,
          newlineErrorPattern,
        );

        assert.throws(
          () =>
            generateBlobSASQueryParameters(
              {
                containerName: "mycontainer",
                blobName: "myblob",
                permissions: BlobSASPermissions.parse("r"),
                expiresOn,
                version,
              },
              { ...baseUserDelegationKey, signedObjectId: injected },
              "myaccount",
            ),
          RangeError,
          newlineErrorPattern,
        );

        if (version >= "2020-02-10") {
          assert.throws(
            () =>
              generateBlobSASQueryParameters(
                {
                  containerName: "mycontainer",
                  blobName: "myblob",
                  permissions: BlobSASPermissions.parse("r"),
                  expiresOn,
                  version,
                  correlationId: injected,
                },
                baseUserDelegationKey,
                "myaccount",
              ),
            RangeError,
            newlineErrorPattern,
          );
        }

        if (version >= "2025-07-05") {
          assert.throws(
            () =>
              generateBlobSASQueryParameters(
                {
                  containerName: "mycontainer",
                  blobName: "myblob",
                  permissions: BlobSASPermissions.parse("r"),
                  expiresOn,
                  version,
                  delegatedUserObjectId: injected,
                },
                baseUserDelegationKey,
                "myaccount",
              ),
            RangeError,
            newlineErrorPattern,
          );

          assert.throws(
            () =>
              generateBlobSASQueryParameters(
                {
                  containerName: "mycontainer",
                  blobName: "myblob",
                  permissions: BlobSASPermissions.parse("r"),
                  expiresOn,
                  version,
                },
                { ...baseUserDelegationKey, signedDelegatedUserTenantId: injected },
                "myaccount",
              ),
            RangeError,
            newlineErrorPattern,
          );
        }
      }

      // UDK 2026-04-06 requestHeaders and requestQueryParameters keys and values
      const headerAndQueryCases = [
        { requestHeaders: { [injected]: "v1" } },
        { requestHeaders: { "x-ms-h1": injected } },
        { requestQueryParameters: { [injected]: "v1" } },
        { requestQueryParameters: { q1: injected } },
      ];
      for (const override of headerAndQueryCases) {
        assert.throws(
          () =>
            generateBlobSASQueryParameters(
              {
                containerName: "mycontainer",
                blobName: "myblob",
                permissions: BlobSASPermissions.parse("r"),
                expiresOn,
                version: "2026-04-06",
                ...override,
              },
              baseUserDelegationKey,
              "myaccount",
            ),
          RangeError,
          newlineErrorPattern,
        );
      }
    }
  });

  it("rejects newline injection through BlobClient SAS helper methods", async () => {
    const client = new BlobClient(
      "https://myaccount.blob.core.windows.net/mycontainer/myblob",
      sharedKeyCredential,
    );

    let caught = false;
    try {
      await client.generateSasUrl({
        permissions: BlobSASPermissions.parse("r"),
        expiresOn,
        cacheControl: "max-age=60\r\ninjected",
      });
    } catch (err) {
      assert.instanceOf(err, RangeError);
      assert.strictEqual((err as Error).message, "SAS fields cannot contain newline characters.");
      caught = true;
    }
    assert.isTrue(caught);

    assert.throws(
      () =>
        client.generateUserDelegationSasStringToSign(
          {
            permissions: BlobSASPermissions.parse("r"),
            expiresOn,
            version: "2026-04-06",
            cacheControl: "max-age=60\ninjected",
          },
          baseUserDelegationKey,
        ),
      RangeError,
      newlineErrorPattern,
    );
  });
});
