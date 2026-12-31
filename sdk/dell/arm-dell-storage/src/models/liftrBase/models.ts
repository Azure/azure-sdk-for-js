// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

/*
 * This file contains only generated model types and their (de)serializers.
 * Disable the following rules for internal models with '_' prefix and deserializers which require 'any' for raw JSON input.
 */
/* eslint-disable @typescript-eslint/naming-convention */
/* eslint-disable @typescript-eslint/explicit-module-boundary-types */

/** MarketplaceDetails of Dell FileSystem resource */
export interface MarketplaceDetails {
  /** Marketplace Subscription Id */
  marketplaceSubscriptionId?: string;
  /** Plan Id */
  planId?: string;
  /** Offer Id */
  offerId?: string;
  /** Publisher Id */
  publisherId?: string;
  /** Private Offer Id */
  privateOfferId?: string;
  /** Plan Name */
  planName?: string;
  /** Marketplace subscription status */
  readonly marketplaceSubscriptionStatus?: MarketplaceSubscriptionStatus;
  /** End Date of the subscription */
  endDate?: string;
  /** Term Unit */
  termUnit?: string;
  /** SaaS Resource Id for the marketplace subscription */
  saasResourceId?: string;
}

export function marketplaceDetailsSerializer(item: MarketplaceDetails): any {
  return {
    marketplaceSubscriptionId: item["marketplaceSubscriptionId"],
    planId: item["planId"],
    offerId: item["offerId"],
    publisherId: item["publisherId"],
    privateOfferId: item["privateOfferId"],
    planName: item["planName"],
    endDate: item["endDate"],
    termUnit: item["termUnit"],
    saasResourceId: item["saasResourceId"],
  };
}

export function marketplaceDetailsDeserializer(item: any): MarketplaceDetails {
  return {
    marketplaceSubscriptionId: item["marketplaceSubscriptionId"],
    planId: item["planId"],
    offerId: item["offerId"],
    publisherId: item["publisherId"],
    privateOfferId: item["privateOfferId"],
    planName: item["planName"],
    marketplaceSubscriptionStatus: item["marketplaceSubscriptionStatus"],
    endDate: item["endDate"],
    termUnit: item["termUnit"],
    saasResourceId: item["saasResourceId"],
  };
}

/** Marketplace subscription status of the file system resource */
export enum KnownMarketplaceSubscriptionStatus {
  /** Fulfillment has not started */
  PendingFulfillmentStart = "PendingFulfillmentStart",
  /** Marketplace offer is subscribed */
  Subscribed = "Subscribed",
  /** Marketplace offer is suspended because of non payment */
  Suspended = "Suspended",
  /** Marketplace offer is unsubscribed */
  Unsubscribed = "Unsubscribed",
}

/**
 * Marketplace subscription status of the file system resource \
 * {@link KnownMarketplaceSubscriptionStatus} can be used interchangeably with MarketplaceSubscriptionStatus,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **PendingFulfillmentStart**: Fulfillment has not started \
 * **Subscribed**: Marketplace offer is subscribed \
 * **Suspended**: Marketplace offer is suspended because of non payment \
 * **Unsubscribed**: Marketplace offer is unsubscribed
 */
export type MarketplaceSubscriptionStatus = string;

/** Provisioning State of the File system resource */
export enum KnownProvisioningState {
  /** File system resource creation request accepted */
  Accepted = "Accepted",
  /** File system resource creation started */
  Creating = "Creating",
  /** File system resource is being updated */
  Updating = "Updating",
  /** File system resource deletion started */
  Deleting = "Deleting",
  /** File system resource creation successful */
  Succeeded = "Succeeded",
  /** File system resource creation failed */
  Failed = "Failed",
  /** File system resource creation canceled */
  Canceled = "Canceled",
  /** File system resource is deleted */
  Deleted = "Deleted",
  /** File system resource state is unknown */
  NotSpecified = "NotSpecified",
}

/**
 * Provisioning State of the File system resource \
 * {@link KnownProvisioningState} can be used interchangeably with ProvisioningState,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Accepted**: File system resource creation request accepted \
 * **Creating**: File system resource creation started \
 * **Updating**: File system resource is being updated \
 * **Deleting**: File system resource deletion started \
 * **Succeeded**: File system resource creation successful \
 * **Failed**: File system resource creation failed \
 * **Canceled**: File system resource creation canceled \
 * **Deleted**: File system resource is deleted \
 * **NotSpecified**: File system resource state is unknown
 */
export type ProvisioningState = string;

/** User Details of Dell FileSystem resource */
export interface UserDetails {
  /** User Email */
  email: string;
}

export function userDetailsSerializer(item: UserDetails): any {
  return { email: item["email"] };
}

export function userDetailsDeserializer(item: any): UserDetails {
  return {
    email: item["email"],
  };
}

/** EncryptionProperties of Dell FileSystem resource */
export interface EncryptionProperties {
  /** Encryption Type - MMK/CMK */
  encryptionType: ResourceEncryptionType;
  /** Versioned Encryption Key Url - Only when user opts for CMK and hence optional */
  keyUrl?: string;
  /** Identity configuration for Customer-managed key settings defining which identity should be used to auth to Key Vault - Only when user opts for CMK and hence optional */
  encryptionIdentityProperties?: EncryptionIdentityProperties;
}

export function encryptionPropertiesSerializer(item: EncryptionProperties): any {
  return {
    encryptionType: item["encryptionType"],
    keyUrl: item["keyUrl"],
    encryptionIdentityProperties: !item["encryptionIdentityProperties"]
      ? item["encryptionIdentityProperties"]
      : encryptionIdentityPropertiesSerializer(item["encryptionIdentityProperties"]),
  };
}

export function encryptionPropertiesDeserializer(item: any): EncryptionProperties {
  return {
    encryptionType: item["encryptionType"],
    keyUrl: item["keyUrl"],
    encryptionIdentityProperties: !item["encryptionIdentityProperties"]
      ? item["encryptionIdentityProperties"]
      : encryptionIdentityPropertiesDeserializer(item["encryptionIdentityProperties"]),
  };
}

/** Identity type of ManagedIdentity Associated with Dell FileSystem resource */
export enum KnownResourceEncryptionType {
  /** Microsoft managed keys (Default) */
  MicrosoftManagedKeysMMK = "Microsoft-managed keys (MMK)",
  /**
   * Customer managed keys
   * (CMK) - Only UserAssigned identity is supported
   */
  CustomerManagedKeysCMK = "Customer-managed keys (CMK)",
}

/**
 * Identity type of ManagedIdentity Associated with Dell FileSystem resource \
 * {@link KnownResourceEncryptionType} can be used interchangeably with ResourceEncryptionType,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Microsoft-managed keys (MMK)**: Microsoft managed keys (Default) \
 * **Customer-managed keys (CMK)**: Customer managed keys
 * (CMK) - Only UserAssigned identity is supported
 */
export type ResourceEncryptionType = string;

/** EncryptionIdentityProperties of Dell FileSystem resource */
export interface EncryptionIdentityProperties {
  /** Identity type - SystemAssigned/UserAssigned - Only UserAssigned is supported now */
  identityType?: EncryptionIdentityType;
  /** User-assigned identity resource id - Only when user opts for UserAssigned identity and hence optional */
  identityResourceId?: string;
}

export function encryptionIdentityPropertiesSerializer(item: EncryptionIdentityProperties): any {
  return { identityType: item["identityType"], identityResourceId: item["identityResourceId"] };
}

export function encryptionIdentityPropertiesDeserializer(item: any): EncryptionIdentityProperties {
  return {
    identityType: item["identityType"],
    identityResourceId: item["identityResourceId"],
  };
}

/** Identity type of ManagedIdentity Associated with Dell FileSystem resource */
export enum KnownEncryptionIdentityType {
  /** System Assigned Managed identity */
  SystemAssigned = "SystemAssigned",
  /** User Assigned managed identity */
  UserAssigned = "UserAssigned",
}

/**
 * Identity type of ManagedIdentity Associated with Dell FileSystem resource \
 * {@link KnownEncryptionIdentityType} can be used interchangeably with EncryptionIdentityType,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **SystemAssigned**: System Assigned Managed identity \
 * **UserAssigned**: User Assigned managed identity
 */
export type EncryptionIdentityType = string;

/** EncryptionUpdateProperties of Dell FileSystem resource */
export interface EncryptionUpdateProperties {
  /** Encryption Type - MMK/CMK */
  encryptionType?: ResourceEncryptionType;
  /** Versioned Encryption Key Url - Only when user opts for CMK and hence optional */
  keyUrl?: string;
  /** Identity configuration for Customer-managed key settings defining which identity should be used to auth to Key Vault - Only when user opts for CMK and hence optional */
  encryptionIdentityProperties?: EncryptionIdentityUpdateProperties;
}

export function encryptionUpdatePropertiesSerializer(item: EncryptionUpdateProperties): any {
  return {
    encryptionType: item["encryptionType"],
    keyUrl: item["keyUrl"],
    encryptionIdentityProperties: !item["encryptionIdentityProperties"]
      ? item["encryptionIdentityProperties"]
      : encryptionIdentityUpdatePropertiesSerializer(item["encryptionIdentityProperties"]),
  };
}

/** EncryptionIdentityUpdateProperties of Dell FileSystem resource */
export interface EncryptionIdentityUpdateProperties {
  /** Identity type - SystemAssigned/UserAssigned - Only UserAssigned is supported now */
  identityType?: EncryptionIdentityType;
  /** User-assigned identity resource id - Only when user opts for UserAssigned identity and hence optional */
  identityResourceId?: string;
}

export function encryptionIdentityUpdatePropertiesSerializer(
  item: EncryptionIdentityUpdateProperties,
): any {
  return { identityType: item["identityType"], identityResourceId: item["identityResourceId"] };
}
