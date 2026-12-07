# Release History
    
## 1.1.0-beta.1 (2026-12-07)

### Features Added

  - Added read-only inventory operation groups for Azure virtual machines and Azure Arc machines: `virtualMachineInventoryApplications`, `virtualMachineInventoryCertificates`, `virtualMachineInventoryDeviceInfos`, `virtualMachineInventoryFirmwareResources`, `virtualMachineInventoryGroups`, `virtualMachineInventoryServices`, `virtualMachineInventoryUsers`, `virtualMachineInventoryWindowsRoles`, and the matching `arcMachineInventory*` groups, each with `list` and `get`
  - Added `Inventory*` models (`InventoryApplication`, `InventoryCertificate`, `InventoryDeviceInfo`, `InventoryFirmwareResource`, `InventoryGroup`, `InventoryService`, `InventoryUser`, `InventoryWindowsRole`) with their properties and list result types
  - Added the `2026-03-19-preview` service API version
  - Renamed the service-specific `ProxyResource` model to `GuestConfigurationResourceData`; `ProxyResource` is now the shared ARM proxy resource type
    
## 1.0.0 (2026-07-16)

### Features Added

This is the first stable release of the @azure/arm-guestconfiguration package. It introduces a new SDK generation with layered APIs, smaller bundles, and improved ergonomics. For more details, see the https://aka.ms/azsdk/js/sdk/quickstart.
