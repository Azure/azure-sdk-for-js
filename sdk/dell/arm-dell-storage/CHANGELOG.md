# Release History

## 2.0.0-beta.1 (2026-12-16)
Compared with version 1.0.0

### Features Added
  - Added operation FileSystemsOperations.latestLinkedSaaS
  - Added Interface FileSystemsLatestLinkedSaaSOptionalParams
  - Added Interface LatestLinkedSaaSResponse
  - Interface MarketplaceDetails has a new optional parameter saasResourceId
  - Enum KnownVersions has a new value V20250321Preview
  - Enum KnownVersions has a new value V20260301Preview

### Breaking Changes
  - Operation FileSystemsOperations.createOrUpdate has a new signature
  - Operation FileSystemsOperations.get has a new signature
  - Operation FileSystemsOperations.listByResourceGroup has a new signature
  - Operation FileSystemsOperations.listBySubscription has a new signature
  - Operation FileSystemsOperations.update has a new signature
  - Type of property fileSystems of class StorageClient has changed
  - Parameter offerId of interface MarketplaceDetails is now optional
  - Parameter planId of interface MarketplaceDetails is now optional
  - Parameter planName of interface MarketplaceDetails is now optional

    
## 1.0.0 (2026-01-20)

### Features Added

This is the first stable version with the package of @azure/arm-dell-storage
