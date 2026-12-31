// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

/*
 * This file contains only generated model types and their (de)serializers.
 * Disable the following rules for internal models with '_' prefix and deserializers which require 'any' for raw JSON input.
 */
/* eslint-disable @typescript-eslint/naming-convention */
/* eslint-disable @typescript-eslint/explicit-module-boundary-types */
import type {
  ManagedServiceIdentity,
  ManagedServiceIdentityType,
  UserAssignedIdentity,
  TrackedResource,
} from "../../models.js";
import {
  managedServiceIdentitySerializer,
  managedServiceIdentityDeserializer,
  systemDataDeserializer,
} from "../../models.js";
import type {
  MarketplaceDetails,
  ProvisioningState,
  UserDetails,
  EncryptionProperties,
  EncryptionUpdateProperties,
} from "../models.js";
import {
  marketplaceDetailsSerializer,
  marketplaceDetailsDeserializer,
  userDetailsSerializer,
  userDetailsDeserializer,
  encryptionPropertiesSerializer,
  encryptionPropertiesDeserializer,
  encryptionUpdatePropertiesSerializer,
} from "../models.js";

/** Concrete tracked resource types can be created by aliasing this type using a specific property type. */
export interface FileSystemResource extends TrackedResource {
  /** The resource-specific properties for this resource. */
  properties?: FileSystemResourceProperties;
  /** The managed service identities assigned to this resource. */
  identity?: ManagedServiceIdentity;
}

export function fileSystemResourceSerializer(item: FileSystemResource): any {
  return {
    tags: item["tags"],
    location: item["location"],
    properties: !item["properties"]
      ? item["properties"]
      : fileSystemResourcePropertiesSerializer(item["properties"]),
    identity: !item["identity"]
      ? item["identity"]
      : managedServiceIdentitySerializer(item["identity"]),
  };
}

export function fileSystemResourceDeserializer(item: any): FileSystemResource {
  return {
    tags: !item["tags"]
      ? item["tags"]
      : Object.fromEntries(Object.entries(item["tags"]).map(([k, p]: [string, any]) => [k, p])),
    location: item["location"],
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
    properties: !item["properties"]
      ? item["properties"]
      : fileSystemResourcePropertiesDeserializer(item["properties"]),
    identity: !item["identity"]
      ? item["identity"]
      : managedServiceIdentityDeserializer(item["identity"]),
  };
}

/** Properties specific to the Dell File System resource */
export interface FileSystemResourceProperties {
  /** Capacity for Dell Filesystem, Will be received as part of Job Status */
  capacity?: Capacity;
  /** Marketplace details */
  marketplace: MarketplaceDetails;
  /** Provisioning State of the resource */
  readonly provisioningState?: ProvisioningState;
  /** Delegated subnet id for Vnet injection */
  delegatedSubnetId: string;
  /** Domain range for the delegated subnet */
  delegatedSubnetCidr: string;
  /** User Details */
  user: UserDetails;
  /** File system Id of the resource */
  fileSystemId?: string;
  /** Smart Connect FQDN of the resource */
  smartConnectFqdn?: string;
  /** OneFS url */
  oneFsUrl?: string;
  /** DellReferenceNumber of the resource */
  dellReferenceNumber: string;
  /** EncryptionProperties of the resource */
  encryption: EncryptionProperties;
}

export function fileSystemResourcePropertiesSerializer(item: FileSystemResourceProperties): any {
  return {
    capacity: !item["capacity"] ? item["capacity"] : capacitySerializer(item["capacity"]),
    marketplace: marketplaceDetailsSerializer(item["marketplace"]),
    delegatedSubnetId: item["delegatedSubnetId"],
    delegatedSubnetCidr: item["delegatedSubnetCidr"],
    user: userDetailsSerializer(item["user"]),
    fileSystemId: item["fileSystemId"],
    smartConnectFqdn: item["smartConnectFqdn"],
    oneFsUrl: item["oneFsUrl"],
    dellReferenceNumber: item["dellReferenceNumber"],
    encryption: encryptionPropertiesSerializer(item["encryption"]),
  };
}

export function fileSystemResourcePropertiesDeserializer(item: any): FileSystemResourceProperties {
  return {
    capacity: !item["capacity"] ? item["capacity"] : capacityDeserializer(item["capacity"]),
    marketplace: marketplaceDetailsDeserializer(item["marketplace"]),
    provisioningState: item["provisioningState"],
    delegatedSubnetId: item["delegatedSubnetId"],
    delegatedSubnetCidr: item["delegatedSubnetCidr"],
    user: userDetailsDeserializer(item["user"]),
    fileSystemId: item["fileSystemId"],
    smartConnectFqdn: item["smartConnectFqdn"],
    oneFsUrl: item["oneFsUrl"],
    dellReferenceNumber: item["dellReferenceNumber"],
    encryption: encryptionPropertiesDeserializer(item["encryption"]),
  };
}

/** Capacity for a Resource */
export interface Capacity {
  /** Minimum Capacity */
  min?: string;
  /** Maximum Capacity */
  max?: string;
  /** Units to be increased */
  incremental?: string;
  /** Current Capacity of the resource */
  current?: string;
}

export function capacitySerializer(item: Capacity): any {
  return {
    min: item["min"],
    max: item["max"],
    incremental: item["incremental"],
    current: item["current"],
  };
}

export function capacityDeserializer(item: any): Capacity {
  return {
    min: item["min"],
    max: item["max"],
    incremental: item["incremental"],
    current: item["current"],
  };
}

/** The type used for update operations of the FileSystemResource. */
export interface FileSystemResourceUpdate {
  /** The managed service identities assigned to this resource. */
  identity?: ManagedServiceIdentityUpdate;
  /** Resource tags. */
  tags?: Record<string, string>;
  /** The updatable properties of the FileSystemResource. */
  properties?: FileSystemResourceUpdateProperties;
}

export function fileSystemResourceUpdateSerializer(item: FileSystemResourceUpdate): any {
  return {
    identity: !item["identity"]
      ? item["identity"]
      : managedServiceIdentityUpdateSerializer(item["identity"]),
    tags: item["tags"],
    properties: !item["properties"]
      ? item["properties"]
      : fileSystemResourceUpdatePropertiesSerializer(item["properties"]),
  };
}

/** Managed service identity (system assigned and/or user assigned identities) */
export interface ManagedServiceIdentityUpdate {
  /** The type of managed identity assigned to this resource. */
  type?: ManagedServiceIdentityType;
  /** The identities assigned to this resource by the user. */
  userAssignedIdentities?: Record<string, UserAssignedIdentity | null>;
}

export function managedServiceIdentityUpdateSerializer(item: ManagedServiceIdentityUpdate): any {
  return { type: item["type"], userAssignedIdentities: item["userAssignedIdentities"] };
}

/** The updatable properties of the FileSystemResource. */
export interface FileSystemResourceUpdateProperties {
  /** Delegated subnet id for Vnet injection */
  delegatedSubnetId?: string;
  /** Capacity for Dell Filesystem */
  capacity?: Capacity;
  /** Encryption Details of the resource */
  encryption?: EncryptionUpdateProperties;
}

export function fileSystemResourceUpdatePropertiesSerializer(
  item: FileSystemResourceUpdateProperties,
): any {
  return {
    delegatedSubnetId: item["delegatedSubnetId"],
    capacity: !item["capacity"] ? item["capacity"] : capacitySerializer(item["capacity"]),
    encryption: !item["encryption"]
      ? item["encryption"]
      : encryptionUpdatePropertiesSerializer(item["encryption"]),
  };
}

export function fileSystemResourceArraySerializer(result: Array<FileSystemResource>): any[] {
  return result.map((item) => {
    return fileSystemResourceSerializer(item);
  });
}

export function fileSystemResourceArrayDeserializer(result: Array<FileSystemResource>): any[] {
  return result.map((item) => {
    return fileSystemResourceDeserializer(item);
  });
}
