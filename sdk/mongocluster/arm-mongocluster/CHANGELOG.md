# Release History

## 1.4.0-beta.1 (2026-11-30)
Compared with version 1.3.0

### Features Added
  - Added Interface ServiceManagedFailoverProperties
  - Interface MongoClusterProperties has a new optional parameter serviceManagedFailover
  - Interface MongoClusterUpdateProperties has a new optional parameter serviceManagedFailover
  - Added Type Alias ServiceManagedFailoverMode
  - Added Enum KnownServiceManagedFailoverMode
  - Enum KnownVersions has a new value V20240301Preview
  - Enum KnownVersions has a new value V20240601Preview
  - Enum KnownVersions has a new value V20241001Preview
  - Enum KnownVersions has a new value V20250401Preview
  - Enum KnownVersions has a new value V20250701Preview
  - Enum KnownVersions has a new value V20250801Preview
  - Enum KnownVersions has a new value V20260201Preview
  - Enum KnownVersions has a new value V20260615Preview
  - Enum KnownVersions has a new value V20261015Preview

## 1.3.0 (2026-11-17)

### Features Added
  - Enum KnownPromoteOption has a new value Planned
  - Enum KnownVersions has a new value V20260901

## 1.3.0-beta.1 (2026-07-28)
Compared with version 1.2.0

### Features Added
  - Enum KnownPromoteOption has a new value Planned
  - Enum KnownVersions has a new value V20240301Preview
  - Enum KnownVersions has a new value V20240601Preview
  - Enum KnownVersions has a new value V20241001Preview
  - Enum KnownVersions has a new value V20250401Preview
  - Enum KnownVersions has a new value V20250701Preview
  - Enum KnownVersions has a new value V20250801Preview
  - Enum KnownVersions has a new value V20260201Preview
  - Enum KnownVersions has a new value V20260615Preview

## 1.2.0 (2026-06-24)

### Features Added
  - Interface MongoClusterProperties has a new optional parameter networkBypassMode
  - Interface MongoClusterUpdateProperties has a new optional parameter networkBypassMode
  - Added Type Alias NetworkBypassMode
  - Added Enum KnownNetworkBypassMode
  - Enum KnownVersions has a new value V20260601

## 1.2.0-beta.1 (2026-06-12)
Compared with version 1.1.0

### Features Added
  - Interface MongoClusterProperties has a new optional parameter networkBypassMode
  - Interface MongoClusterUpdateProperties has a new optional parameter networkBypassMode
  - Added Type Alias NetworkBypassMode
  - Added Enum KnownNetworkBypassMode
  - Enum KnownVersions has a new value V20240301Preview
  - Enum KnownVersions has a new value V20240601Preview
  - Enum KnownVersions has a new value V20241001Preview
  - Enum KnownVersions has a new value V20250401Preview
  - Enum KnownVersions has a new value V20250701Preview
  - Enum KnownVersions has a new value V20250801Preview
  - Enum KnownVersions has a new value V20260201Preview

## 1.1.0 (2025-10-15)

### Features Added
  - Added operation group UsersOperations
  - Added Interface AuthConfigProperties
  - Added Interface CustomerManagedKeyEncryptionProperties
  - Added Interface DataApiProperties
  - Added Interface DatabaseRole
  - Added Interface EncryptionProperties
  - Added Interface EntraIdentityProvider
  - Added Interface EntraIdentityProviderProperties
  - Added Interface ErrorAdditionalInfo
  - Added Interface ErrorDetail
  - Added Interface ErrorResponse
  - Added Interface IdentityProvider
  - Added Interface KeyEncryptionKeyIdentity
  - Added Interface ManagedServiceIdentity
  - Added Interface User
  - Added Interface UserAssignedIdentity
  - Added Interface UserProperties
  - Added Interface UsersCreateOrUpdateOptionalParams
  - Added Interface UsersDeleteOptionalParams
  - Added Interface UsersGetOptionalParams
  - Added Interface UsersListByMongoClusterOptionalParams
  - Interface MongoCluster has a new optional parameter identity
  - Interface MongoClusterManagementClientOptionalParams has a new optional parameter cloudSetting
  - Interface MongoClusterProperties has a new optional parameter authConfig
  - Interface MongoClusterProperties has a new optional parameter dataApi
  - Interface MongoClusterProperties has a new optional parameter encryption
  - Interface MongoClusterUpdate has a new optional parameter identity
  - Interface MongoClusterUpdateProperties has a new optional parameter authConfig
  - Interface MongoClusterUpdateProperties has a new optional parameter dataApi
  - Interface MongoClusterUpdateProperties has a new optional parameter encryption
  - Interface StorageProperties has a new optional parameter type
  - Added Type Alias AuthenticationMode
  - Added Type Alias AzureSupportedClouds
  - Added Type Alias DataApiMode
  - Added Type Alias EntraPrincipalType
  - Added Type Alias IdentityProviderType
  - Added Type Alias IdentityProviderUnion
  - Added Type Alias KeyEncryptionKeyIdentityType
  - Added Type Alias ManagedServiceIdentityType
  - Added Type Alias StorageType
  - Added Type Alias UserRole
  - Added Enum AzureClouds
  - Added Enum KnownAuthenticationMode
  - Added Enum KnownDataApiMode
  - Added Enum KnownEntraPrincipalType
  - Added Enum KnownIdentityProviderType
  - Added Enum KnownKeyEncryptionKeyIdentityType
  - Added Enum KnownManagedServiceIdentityType
  - Added Enum KnownStorageType
  - Added Enum KnownUserRole
  - Added Enum KnownVersions

## 1.1.0-beta.2 (2025-10-08)
Compared with version 1.0.1

### Features Added
  - Added operation group UsersOperations
  - Added Interface AuthConfigProperties
  - Added Interface CustomerManagedKeyEncryptionProperties
  - Added Interface DataApiProperties
  - Added Interface DatabaseRole
  - Added Interface EncryptionProperties
  - Added Interface EntraIdentityProvider
  - Added Interface EntraIdentityProviderProperties
  - Added Interface ErrorAdditionalInfo
  - Added Interface ErrorDetail
  - Added Interface ErrorResponse
  - Added Interface IdentityProvider
  - Added Interface KeyEncryptionKeyIdentity
  - Added Interface ManagedServiceIdentity
  - Added Interface User
  - Added Interface UserAssignedIdentity
  - Added Interface UserProperties
  - Added Interface UsersCreateOrUpdateOptionalParams
  - Added Interface UsersDeleteOptionalParams
  - Added Interface UsersGetOptionalParams
  - Added Interface UsersListByMongoClusterOptionalParams
  - Interface MongoCluster has a new optional parameter identity
  - Interface MongoClusterManagementClientOptionalParams has a new optional parameter cloudSetting
  - Interface MongoClusterProperties has a new optional parameter authConfig
  - Interface MongoClusterProperties has a new optional parameter dataApi
  - Interface MongoClusterProperties has a new optional parameter encryption
  - Interface MongoClusterUpdate has a new optional parameter identity
  - Interface MongoClusterUpdateProperties has a new optional parameter authConfig
  - Interface MongoClusterUpdateProperties has a new optional parameter dataApi
  - Interface MongoClusterUpdateProperties has a new optional parameter encryption
  - Interface StorageProperties has a new optional parameter type
  - Added Type Alias AuthenticationMode
  - Added Type Alias AzureSupportedClouds
  - Added Type Alias DataApiMode
  - Added Type Alias EntraPrincipalType
  - Added Type Alias IdentityProviderType
  - Added Type Alias IdentityProviderUnion
  - Added Type Alias KeyEncryptionKeyIdentityType
  - Added Type Alias ManagedServiceIdentityType
  - Added Type Alias StorageType
  - Added Type Alias UserRole
  - Added Enum AzureClouds
  - Added Enum KnownAuthenticationMode
  - Added Enum KnownDataApiMode
  - Added Enum KnownEntraPrincipalType
  - Added Enum KnownIdentityProviderType
  - Added Enum KnownKeyEncryptionKeyIdentityType
  - Added Enum KnownManagedServiceIdentityType
  - Added Enum KnownStorageType
  - Added Enum KnownUserRole
  - Added Enum KnownVersions
