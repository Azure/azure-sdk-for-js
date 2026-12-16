# Release History

## 1.0.0-beta.2 (2026-12-03)
Compared with version 1.0.0-beta.1

### Features Added
  - Added Interface AggregateOperationStatus
  - Added Interface CapabilityDependencyStatus
  - Added Interface CapabilitySetting
  - Added Interface DependencyStatus
  - Added Interface ProxyResource
  - Added Interface SystemAssignedServiceIdentity
  - Interface CapabilityProperties has a new optional parameter message
  - Interface CapabilityProperties has a new optional parameter settings
  - Interface CapabilityProperties has a new optional parameter state
  - Interface CapabilityUpdateProperties has a new optional parameter settings
  - Interface ManagedRuntimeBindingProperties has a new optional parameter message
  - Interface ManagedRuntimeBindingProperties has a new optional parameter ownership
  - Interface ManagedRuntimeBindingProperties has a new optional parameter state
  - Interface ReferencedRuntimeBindingProperties has a new optional parameter message
  - Interface ReferencedRuntimeBindingProperties has a new optional parameter ownership
  - Interface ReferencedRuntimeBindingProperties has a new optional parameter state
  - Interface RuntimeBindingProperties has a new optional parameter message
  - Interface RuntimeBindingProperties has a new optional parameter ownership
  - Interface RuntimeBindingProperties has a new optional parameter state
  - Interface RuntimeLinkProperties has a new optional parameter message
  - Interface RuntimeLinkProperties has a new optional parameter state
  - Interface RuntimeLinkProperties has a new optional parameter subnetResourceId
  - Interface WorkloadSpace has a new optional parameter identity
  - Interface WorkloadSpaceProperties has a new optional parameter operationStatus
  - Interface WorkloadSpaceProperties has a new optional parameter state
  - Interface WorkloadSpaceUpdate has a new optional parameter identity
  - Added Type Alias CapabilityState
  - Added Type Alias DependencyState
  - Added Type Alias RuntimeOwnership
  - Added Type Alias RuntimeState
  - Added Type Alias SystemAssignedServiceIdentityType
  - Added Type Alias WorkloadSpaceState
  - Added Enum KnownCapabilityState
  - Added Enum KnownDependencyState
  - Added Enum KnownRuntimeOwnership
  - Added Enum KnownRuntimeState
  - Added Enum KnownSystemAssignedServiceIdentityType
  - Added Enum KnownWorkloadSpaceState
  - Enum KnownCapabilityKind has a new value PodSnapshotRestore
  - Enum KnownEgressMode has a new value ServiceManaged

### Breaking Changes
  - Operation CapabilitiesOperations.createOrUpdate has a new signature
  - Operation CapabilitiesOperations.get has a new signature
  - Operation CapabilitiesOperations.listByWorkloadSpace has a new signature
  - Operation CapabilitiesOperations.update has a new signature
  - Operation RuntimeBindingsOperations.createOrUpdate has a new signature
  - Operation RuntimeBindingsOperations.get has a new signature
  - Operation RuntimeBindingsOperations.listByWorkloadSpace has a new signature
  - Operation RuntimeBindingsOperations.update has a new signature
  - Operation RuntimeLinksOperations.createOrUpdate has a new signature
  - Operation RuntimeLinksOperations.get has a new signature
  - Operation RuntimeLinksOperations.listByWorkloadSpace has a new signature
  - Operation RuntimeLinksOperations.update has a new signature
  - Type of property capabilities of class WorkloadManagerClient has changed
  - Type of property runtimeBindings of class WorkloadManagerClient has changed
  - Type of property runtimeLinks of class WorkloadManagerClient has changed
  - Interface Capability no longer has parameter location
  - Interface Capability no longer has parameter tags
  - Interface CapabilityProperties no longer has parameter effectiveVersion
  - Interface CapabilityUpdate no longer has parameter tags
  - Interface RuntimeBinding no longer has parameter location
  - Interface RuntimeBinding no longer has parameter tags
  - Interface RuntimeBindingUpdate no longer has parameter tags
  - Interface RuntimeLink no longer has parameter location
  - Interface RuntimeLink no longer has parameter tags
  - Interface RuntimeLinkUpdate no longer has parameter tags
  - Parameter kind of interface Capability is now required
  - Parameter properties of interface Capability is now required
  - Parameter kind of interface RuntimeBinding is now required
  - Parameter properties of interface RuntimeBinding is now required
  - Parameter executionIdentity of interface RuntimeIdentityProfile is now required
  - Parameter properties of interface RuntimeLink is now required
  - Parameter versionPolicy of interface CapabilityProperties is now optional

    
## 1.0.0-beta.1 (2026-09-23)

### Features Added

This is the first preview release of the @azure/arm-computeworkloadmanager package. It introduces a new SDK generation with layered APIs, smaller bundles, and improved ergonomics. For more details, see the https://aka.ms/azsdk/js/sdk/quickstart.
