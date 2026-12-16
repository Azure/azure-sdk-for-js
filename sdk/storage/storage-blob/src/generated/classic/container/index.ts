// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { BlobContext } from "../../api/blobContext.js";
import {
  getAccountInfo,
  listBlobHierarchySegmentApacheArrow,
  listBlobHierarchySegment,
  listBlobFlatSegmentApacheArrow,
  listBlobs,
  changeLease,
  breakLease,
  renewLease,
  releaseLease,
  acquireLease,
  findBlobsByTags,
  submitBatch,
  createSession,
  rename,
  restore,
  setAccessPolicy,
  getAccessPolicy,
  setMetadata,
  deleteContainer,
  getProperties,
  create,
} from "../../api/container/operations.js";
import {
  ContainerGetAccountInfoOptionalParams,
  ContainerListBlobHierarchySegmentApacheArrowOptionalParams,
  ContainerListBlobHierarchySegmentOptionalParams,
  ContainerListBlobFlatSegmentApacheArrowOptionalParams,
  ContainerListBlobsOptionalParams,
  ContainerChangeLeaseOptionalParams,
  ContainerBreakLeaseOptionalParams,
  ContainerRenewLeaseOptionalParams,
  ContainerReleaseLeaseOptionalParams,
  ContainerAcquireLeaseOptionalParams,
  ContainerFindBlobsByTagsOptionalParams,
  ContainerSubmitBatchOptionalParams,
  ContainerCreateSessionOptionalParams,
  ContainerRenameOptionalParams,
  ContainerRestoreOptionalParams,
  ContainerSetAccessPolicyOptionalParams,
  ContainerGetAccessPolicyOptionalParams,
  ContainerSetMetadataOptionalParams,
  ContainerDeleteOptionalParams,
  ContainerGetPropertiesOptionalParams,
  ContainerCreateOptionalParams,
} from "../../api/container/options.js";
import {
  LeaseStatus,
  LeaseState,
  LeaseDuration,
  PublicAccessType,
  FilterBlobSegment,
  SignedIdentifiers,
  CreateSessionConfiguration,
  CreateSessionResponse,
  ListBlobsResponse,
  ListBlobsHierarchicalResponse,
  SkuName,
  AccountKind,
  ContainerListBlobHierarchySegmentApacheArrowResponse,
  ContainerListBlobFlatSegmentApacheArrowResponse,
} from "../../models/models.js";
import { FileContents } from "../../static-helpers/multipartHelpers.js";
import { StorageCompatResponseInfo } from "../../static-helpers/storageCompatResponse.js";

/** Interface representing a Container operations. */
export interface ContainerOperations {
  /** Returns information about the storage account. */
  getAccountInfo: (
    options?: ContainerGetAccountInfoOptionalParams,
  ) => Promise<
    {
      skuName?: SkuName;
      accountKind?: AccountKind;
      isHierarchicalNamespaceEnabled?: boolean;
      date: Date;
      version: string;
      requestId?: string;
      clientRequestId?: string;
    } & StorageCompatResponseInfo<
      undefined,
      {
        skuName?: SkuName;
        accountKind?: AccountKind;
        isHierarchicalNamespaceEnabled?: boolean;
        date: Date;
        version: string;
        requestId?: string;
        clientRequestId?: string;
      }
    >
  >;
  /** Returns a list of the blobs in Apache Arrow format as raw data, to be deserialized by the client. A delimiter can be used to traverse a virtual hierarchy of blobs as though it were a file system. */
  listBlobHierarchySegmentApacheArrow: (
    delimiter: string,
    options?: ContainerListBlobHierarchySegmentApacheArrowOptionalParams,
  ) => Promise<
    {
      date: Date;
      version: string;
      requestId?: string;
      clientRequestId?: string;
      contentType: "application/vnd.apache.arrow.stream" | "application/xml";
    } & ContainerListBlobHierarchySegmentApacheArrowResponse &
      StorageCompatResponseInfo<
        ContainerListBlobHierarchySegmentApacheArrowResponse,
        {
          date: Date;
          version: string;
          requestId?: string;
          clientRequestId?: string;
          contentType: "application/vnd.apache.arrow.stream" | "application/xml";
        }
      >
  >;
  /** Returns a list of the blobs in the specified container. A delimiter can be used to traverse a virtual hierarchy of blobs as though it were a file system. */
  listBlobHierarchySegment: (
    delimiter: string,
    options?: ContainerListBlobHierarchySegmentOptionalParams,
  ) => Promise<
    {
      date: Date;
      version: string;
      requestId?: string;
      clientRequestId?: string;
      contentType: "application/xml";
    } & ListBlobsHierarchicalResponse &
      StorageCompatResponseInfo<
        ListBlobsHierarchicalResponse,
        {
          date: Date;
          version: string;
          requestId?: string;
          clientRequestId?: string;
          contentType: "application/xml";
        }
      >
  >;
  /** Returns a list of the blobs in Apache Arrow format as raw data, to be deserialized by the client. */
  listBlobFlatSegmentApacheArrow: (
    options?: ContainerListBlobFlatSegmentApacheArrowOptionalParams,
  ) => Promise<
    {
      date: Date;
      version: string;
      requestId?: string;
      clientRequestId?: string;
      contentType: "application/vnd.apache.arrow.stream" | "application/xml";
    } & ContainerListBlobFlatSegmentApacheArrowResponse &
      StorageCompatResponseInfo<
        ContainerListBlobFlatSegmentApacheArrowResponse,
        {
          date: Date;
          version: string;
          requestId?: string;
          clientRequestId?: string;
          contentType: "application/vnd.apache.arrow.stream" | "application/xml";
        }
      >
  >;
  /** Returns a list of the blobs in the specified container. */
  listBlobs: (
    options?: ContainerListBlobsOptionalParams,
  ) => Promise<
    {
      date: Date;
      version: string;
      requestId?: string;
      clientRequestId?: string;
      contentType: "application/xml";
    } & ListBlobsResponse &
      StorageCompatResponseInfo<
        ListBlobsResponse,
        {
          date: Date;
          version: string;
          requestId?: string;
          clientRequestId?: string;
          contentType: "application/xml";
        }
      >
  >;
  /**
   * Change the ID of an existing lease.
   *
   * **Important:** If you set conditional headers (e.g., `If-Unmodified-Since`, `If-Match`),
   * the service may return:
   * - `412 Precondition Failed` if the resource changed since the specified condition.
   * - `304 Not Modified` for GET requests if the resource has not changed.
   *
   * The SDK does not automatically retry or resolve conflicts.
   * You should handle these status codes in your application logic.
   */
  changeLease: (
    leaseId: string,
    proposedLeaseId: string,
    options?: ContainerChangeLeaseOptionalParams,
  ) => Promise<
    {
      leaseId?: string;
      etag: string;
      lastModified: Date;
      date: Date;
      version: string;
      requestId?: string;
      clientRequestId?: string;
    } & StorageCompatResponseInfo<
      undefined,
      {
        leaseId?: string;
        etag: string;
        lastModified: Date;
        date: Date;
        version: string;
        requestId?: string;
        clientRequestId?: string;
      }
    >
  >;
  /**
   * Ends a lease and ensures that another client can't acquire a new lease until the current lease period has expired.
   *
   * **Important:** If you set conditional headers (e.g., `If-Unmodified-Since`, `If-Match`),
   * the service may return:
   * - `412 Precondition Failed` if the resource changed since the specified condition.
   * - `304 Not Modified` for GET requests if the resource has not changed.
   *
   * The SDK does not automatically retry or resolve conflicts.
   * You should handle these status codes in your application logic.
   */
  breakLease: (
    options?: ContainerBreakLeaseOptionalParams,
  ) => Promise<
    {
      leaseTime?: number;
      etag: string;
      lastModified: Date;
      date: Date;
      version: string;
      requestId?: string;
      clientRequestId?: string;
    } & StorageCompatResponseInfo<
      undefined,
      {
        leaseTime?: number;
        etag: string;
        lastModified: Date;
        date: Date;
        version: string;
        requestId?: string;
        clientRequestId?: string;
      }
    >
  >;
  /**
   * Renews an existing lease.
   *
   * **Important:** If you set conditional headers (e.g., `If-Unmodified-Since`, `If-Match`),
   * the service may return:
   * - `412 Precondition Failed` if the resource changed since the specified condition.
   * - `304 Not Modified` for GET requests if the resource has not changed.
   *
   * The SDK does not automatically retry or resolve conflicts.
   * You should handle these status codes in your application logic.
   */
  renewLease: (
    leaseId: string,
    options?: ContainerRenewLeaseOptionalParams,
  ) => Promise<
    {
      leaseId?: string;
      etag: string;
      lastModified: Date;
      date: Date;
      version: string;
      requestId?: string;
      clientRequestId?: string;
    } & StorageCompatResponseInfo<
      undefined,
      {
        leaseId?: string;
        etag: string;
        lastModified: Date;
        date: Date;
        version: string;
        requestId?: string;
        clientRequestId?: string;
      }
    >
  >;
  /**
   * Frees the lease if it's no longer needed, so that another client can immediately acquire a lease against the container.
   *
   * **Important:** If you set conditional headers (e.g., `If-Unmodified-Since`, `If-Match`),
   * the service may return:
   * - `412 Precondition Failed` if the resource changed since the specified condition.
   * - `304 Not Modified` for GET requests if the resource has not changed.
   *
   * The SDK does not automatically retry or resolve conflicts.
   * You should handle these status codes in your application logic.
   */
  releaseLease: (
    leaseId: string,
    options?: ContainerReleaseLeaseOptionalParams,
  ) => Promise<
    {
      etag: string;
      lastModified: Date;
      date: Date;
      version: string;
      requestId?: string;
      clientRequestId?: string;
    } & StorageCompatResponseInfo<
      undefined,
      {
        etag: string;
        lastModified: Date;
        date: Date;
        version: string;
        requestId?: string;
        clientRequestId?: string;
      }
    >
  >;
  /**
   * Requests a new lease on the specified container.
   *
   * **Important:** If you set conditional headers (e.g., `If-Unmodified-Since`, `If-Match`),
   * the service may return:
   * - `412 Precondition Failed` if the resource changed since the specified condition.
   * - `304 Not Modified` for GET requests if the resource has not changed.
   *
   * The SDK does not automatically retry or resolve conflicts.
   * You should handle these status codes in your application logic.
   */
  acquireLease: (
    duration: number,
    options?: ContainerAcquireLeaseOptionalParams,
  ) => Promise<
    {
      leaseId?: string;
      etag: string;
      lastModified: Date;
      date: Date;
      version: string;
      requestId?: string;
      clientRequestId?: string;
    } & StorageCompatResponseInfo<
      undefined,
      {
        leaseId?: string;
        etag: string;
        lastModified: Date;
        date: Date;
        version: string;
        requestId?: string;
        clientRequestId?: string;
      }
    >
  >;
  /** Lists blobs in the specified container whose tags match a given search expression. */
  findBlobsByTags: (
    filterExpression: string,
    options?: ContainerFindBlobsByTagsOptionalParams,
  ) => Promise<
    {
      date: Date;
      version: string;
      requestId?: string;
      clientRequestId?: string;
      contentType: "application/xml";
    } & FilterBlobSegment &
      StorageCompatResponseInfo<
        FilterBlobSegment,
        {
          date: Date;
          version: string;
          requestId?: string;
          clientRequestId?: string;
          contentType: "application/xml";
        }
      >
  >;
  /** Allows multiple API calls to be embedded into a single HTTP request. */
  submitBatch: (
    contentType: string,
    contentLength: number,
    body: string,
    options?: ContainerSubmitBatchOptionalParams,
  ) => Promise<
    { requestId?: string; version: string; contentType: "multipart/mixed" } & {
      body: FileContents | { contents: FileContents; contentType?: string; filename?: string };
    } & StorageCompatResponseInfo<
        {
          body: FileContents | { contents: FileContents; contentType?: string; filename?: string };
        },
        { requestId?: string; version: string; contentType: "multipart/mixed" }
      >
  >;
  /** The Create Session operation enables users to create a session scoped to a container. */
  createSession: (
    createSessionConfiguration: CreateSessionConfiguration,
    options?: ContainerCreateSessionOptionalParams,
  ) => Promise<
    {
      date: Date;
      version: string;
      requestId?: string;
      clientRequestId?: string;
      contentType: "application/xml";
    } & CreateSessionResponse &
      StorageCompatResponseInfo<
        CreateSessionResponse,
        {
          date: Date;
          version: string;
          requestId?: string;
          clientRequestId?: string;
          contentType: "application/xml";
        }
      >
  >;
  /** Renames the specified existing container. */
  rename: (
    sourceContainerName: string,
    options?: ContainerRenameOptionalParams,
  ) => Promise<
    {
      date: Date;
      version: string;
      requestId?: string;
      clientRequestId?: string;
    } & StorageCompatResponseInfo<
      undefined,
      { date: Date; version: string; requestId?: string; clientRequestId?: string }
    >
  >;
  /** Restores the specified previously-deleted container. */
  restore: (
    options?: ContainerRestoreOptionalParams,
  ) => Promise<
    {
      date: Date;
      version: string;
      requestId?: string;
      clientRequestId?: string;
    } & StorageCompatResponseInfo<
      undefined,
      { date: Date; version: string; requestId?: string; clientRequestId?: string }
    >
  >;
  /**
   * Sets the permissions for the specified container.
   *
   * **Important:** If you set conditional headers (e.g., `If-Unmodified-Since`, `If-Match`),
   * the service may return:
   * - `412 Precondition Failed` if the resource changed since the specified condition.
   * - `304 Not Modified` for GET requests if the resource has not changed.
   *
   * The SDK does not automatically retry or resolve conflicts.
   * You should handle these status codes in your application logic.
   */
  setAccessPolicy: (
    options?: ContainerSetAccessPolicyOptionalParams,
  ) => Promise<
    {
      etag: string;
      lastModified: Date;
      date: Date;
      version: string;
      requestId?: string;
      clientRequestId?: string;
    } & StorageCompatResponseInfo<
      undefined,
      {
        etag: string;
        lastModified: Date;
        date: Date;
        version: string;
        requestId?: string;
        clientRequestId?: string;
      }
    >
  >;
  /** Gets the permissions for the specified container. */
  getAccessPolicy: (
    options?: ContainerGetAccessPolicyOptionalParams,
  ) => Promise<
    {
      blobPublicAccess?: PublicAccessType;
      etag: string;
      lastModified: Date;
      date: Date;
      version: string;
      requestId?: string;
      clientRequestId?: string;
      contentType: "application/xml";
    } & SignedIdentifiers &
      StorageCompatResponseInfo<
        SignedIdentifiers,
        {
          blobPublicAccess?: PublicAccessType;
          etag: string;
          lastModified: Date;
          date: Date;
          version: string;
          requestId?: string;
          clientRequestId?: string;
          contentType: "application/xml";
        }
      >
  >;
  /**
   * Sets user-defined metadata for the specified container.
   *
   * **Important:** If you set conditional headers (e.g., `If-Unmodified-Since`, `If-Match`),
   * the service may return:
   * - `412 Precondition Failed` if the resource changed since the specified condition.
   * - `304 Not Modified` for GET requests if the resource has not changed.
   *
   * The SDK does not automatically retry or resolve conflicts.
   * You should handle these status codes in your application logic.
   */
  setMetadata: (
    options?: ContainerSetMetadataOptionalParams,
  ) => Promise<
    {
      etag: string;
      lastModified: Date;
      date: Date;
      version: string;
      requestId?: string;
      clientRequestId?: string;
    } & StorageCompatResponseInfo<
      undefined,
      {
        etag: string;
        lastModified: Date;
        date: Date;
        version: string;
        requestId?: string;
        clientRequestId?: string;
      }
    >
  >;
  /**
   * Deletes the specified container.
   *
   * When a container is deleted, a container with the same name can't be created for at least 30 seconds. The container might not be available for more than 30 seconds if the service is still processing the request. While the container is being deleted, attempts to create a container of the same name fail with status code 409 (Conflict). The service indicates that the container is being deleted. Operations on blobs within the container, including reads and writes, may continue to succeed for up to 30 seconds after the delete request is accepted. After this period, all operations on the container and its blobs fail with status code 404 (Not Found).
   *
   * **Important:** If you set conditional headers (e.g., `If-Unmodified-Since`, `If-Match`),
   * the service may return:
   * - `412 Precondition Failed` if the resource changed since the specified condition.
   * - `304 Not Modified` for GET requests if the resource has not changed.
   *
   * The SDK does not automatically retry or resolve conflicts.
   * You should handle these status codes in your application logic.
   */
  deleteContainer: (
    options?: ContainerDeleteOptionalParams,
  ) => Promise<
    {
      date: Date;
      version: string;
      requestId?: string;
      clientRequestId?: string;
    } & StorageCompatResponseInfo<
      undefined,
      { date: Date; version: string; requestId?: string; clientRequestId?: string }
    >
  >;
  /** Returns all user-defined metadata and system properties for the specified container. The data returned does not include the container's list of blobs. */
  getProperties: (
    options?: ContainerGetPropertiesOptionalParams,
  ) => Promise<
    {
      etag: string;
      lastModified: Date;
      leaseDuration?: LeaseDuration;
      leaseState?: LeaseState;
      leaseStatus?: LeaseStatus;
      blobPublicAccess?: PublicAccessType;
      hasImmutabilityPolicy?: boolean;
      hasLegalHold?: boolean;
      defaultEncryptionScope?: string;
      preventEncryptionScopeOverride?: boolean;
      isImmutableStorageWithVersioningEnabled?: boolean;
      isBlobAccessPointContainer?: boolean;
      blobAccessPointConfigurationName?: string;
      blobAccessPointConfigurationUniqueId?: string;
      date: Date;
      version: string;
      requestId?: string;
      clientRequestId?: string;
    } & StorageCompatResponseInfo<
      undefined,
      {
        etag: string;
        lastModified: Date;
        leaseDuration?: LeaseDuration;
        leaseState?: LeaseState;
        leaseStatus?: LeaseStatus;
        blobPublicAccess?: PublicAccessType;
        hasImmutabilityPolicy?: boolean;
        hasLegalHold?: boolean;
        defaultEncryptionScope?: string;
        preventEncryptionScopeOverride?: boolean;
        isImmutableStorageWithVersioningEnabled?: boolean;
        isBlobAccessPointContainer?: boolean;
        blobAccessPointConfigurationName?: string;
        blobAccessPointConfigurationUniqueId?: string;
        date: Date;
        version: string;
        requestId?: string;
        clientRequestId?: string;
      }
    >
  >;
  /** Creates a new container in the specified account. If the container with the same name already exists, the operation fails. */
  create: (
    options?: ContainerCreateOptionalParams,
  ) => Promise<
    {
      etag: string;
      lastModified: Date;
      date: Date;
      version: string;
      requestId?: string;
      clientRequestId?: string;
    } & StorageCompatResponseInfo<
      undefined,
      {
        etag: string;
        lastModified: Date;
        date: Date;
        version: string;
        requestId?: string;
        clientRequestId?: string;
      }
    >
  >;
}

function _getContainer(context: BlobContext) {
  return {
    getAccountInfo: (options?: ContainerGetAccountInfoOptionalParams) =>
      getAccountInfo(context, options),
    listBlobHierarchySegmentApacheArrow: (
      delimiter: string,
      options?: ContainerListBlobHierarchySegmentApacheArrowOptionalParams,
    ) => listBlobHierarchySegmentApacheArrow(context, delimiter, options),
    listBlobHierarchySegment: (
      delimiter: string,
      options?: ContainerListBlobHierarchySegmentOptionalParams,
    ) => listBlobHierarchySegment(context, delimiter, options),
    listBlobFlatSegmentApacheArrow: (
      options?: ContainerListBlobFlatSegmentApacheArrowOptionalParams,
    ) => listBlobFlatSegmentApacheArrow(context, options),
    listBlobs: (options?: ContainerListBlobsOptionalParams) => listBlobs(context, options),
    changeLease: (
      leaseId: string,
      proposedLeaseId: string,
      options?: ContainerChangeLeaseOptionalParams,
    ) => changeLease(context, leaseId, proposedLeaseId, options),
    breakLease: (options?: ContainerBreakLeaseOptionalParams) => breakLease(context, options),
    renewLease: (leaseId: string, options?: ContainerRenewLeaseOptionalParams) =>
      renewLease(context, leaseId, options),
    releaseLease: (leaseId: string, options?: ContainerReleaseLeaseOptionalParams) =>
      releaseLease(context, leaseId, options),
    acquireLease: (duration: number, options?: ContainerAcquireLeaseOptionalParams) =>
      acquireLease(context, duration, options),
    findBlobsByTags: (filterExpression: string, options?: ContainerFindBlobsByTagsOptionalParams) =>
      findBlobsByTags(context, filterExpression, options),
    submitBatch: (
      contentType: string,
      contentLength: number,
      body: string,
      options?: ContainerSubmitBatchOptionalParams,
    ) => submitBatch(context, contentType, contentLength, body, options),
    createSession: (
      createSessionConfiguration: CreateSessionConfiguration,
      options?: ContainerCreateSessionOptionalParams,
    ) => createSession(context, createSessionConfiguration, options),
    rename: (sourceContainerName: string, options?: ContainerRenameOptionalParams) =>
      rename(context, sourceContainerName, options),
    restore: (options?: ContainerRestoreOptionalParams) => restore(context, options),
    setAccessPolicy: (options?: ContainerSetAccessPolicyOptionalParams) =>
      setAccessPolicy(context, options),
    getAccessPolicy: (options?: ContainerGetAccessPolicyOptionalParams) =>
      getAccessPolicy(context, options),
    setMetadata: (options?: ContainerSetMetadataOptionalParams) => setMetadata(context, options),
    deleteContainer: (options?: ContainerDeleteOptionalParams) => deleteContainer(context, options),
    getProperties: (options?: ContainerGetPropertiesOptionalParams) =>
      getProperties(context, options),
    create: (options?: ContainerCreateOptionalParams) => create(context, options),
  };
}

export function _getContainerOperations(context: BlobContext): ContainerOperations {
  return {
    ..._getContainer(context),
  };
}
