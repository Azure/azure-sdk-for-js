# Release History

## 2.1.0-beta.2 (2026-12-24)
Compared with version 2.0.0

### Features Added

  - Package API version: Microsoft.IoTFirmwareDefense to `2026-10-01-preview`.
  - Added operation group LatestCvesOperations
  - Added operation group UnsafeFunctionCallsOperations
  - Added Interface CveModification
  - Added Interface CveSummaryResource
  - Added Interface CweProperties
  - Added Interface EpssProperties
  - Added Interface FunctionCall
  - Added Interface KevProperties
  - Added Interface LatestCveResource
  - Added Interface LatestCveResult
  - Added Interface LatestCvesListByFirmwareOptionalParams
  - Added Interface LatestCveSummaryResource
  - Added Interface PasswordHashSummaryResource
  - Added Interface SbomSummaryResource
  - Added Interface UnsafeFunctionCallsListByFirmwareOptionalParams
  - Added Interface UnsafeFunctionCallsResource
  - Added Interface UnsafeFunctionCallsResult
  - Added Interface UnsafeFunctionCallsSummaryResource
  - Interface CveResult has a new optional parameter cwes
  - Interface CveResult has a new optional parameter effectiveExploitMaturity
  - Interface CveResult has a new optional parameter effectiveVectorString
  - Interface CveResult has a new optional parameter epss
  - Interface CveResult has a new optional parameter fixedInVersions
  - Interface CveResult has a new optional parameter kev
  - Interface CveResult has a new optional parameter publishedDate
  - Interface CvssScore has a new optional parameter exploitMaturity
  - Interface CvssScore has a new optional parameter vectorString
  - Added Type Alias ChangeStatus
  - Added Type Alias ExploitMaturityLevel
  - Added Type Alias RansomwareCampaignUse
  - Added Type Alias RescanStatus
  - Added Type Alias RiskTrend
  - Added Enum KnownChangeStatus
  - Added Enum KnownExploitMaturityLevel
  - Added Enum KnownRansomwareCampaignUse
  - Added Enum KnownRescanStatus
  - Added Enum KnownRiskTrend
  - Enum KnownSummaryType has a new value Cve
  - Enum KnownSummaryType has a new value LatestCve
  - Enum KnownSummaryType has a new value PasswordHash
  - Enum KnownSummaryType has a new value Sbom
  - Enum KnownSummaryType has a new value UnsafeFunctionCalls
  - Enum KnownVersions has a new value V20250401Preview
  - Enum KnownVersions has a new value V20251201Preview
  - Enum KnownVersions has a new value V20260601Preview
  - Enum KnownVersions has a new value V20261001Preview

## 2.1.0-beta.1 (2026-08-21)
Compared with version 2.0.0

### Features Added
  - Added operation group UnsafeFunctionCallsOperations
  - Added Interface CveSummaryResource
  - Added Interface CweProperties
  - Added Interface EpssProperties
  - Added Interface FunctionCall
  - Added Interface KevProperties
  - Added Interface PasswordHashSummaryResource
  - Added Interface SbomSummaryResource
  - Added Interface UnsafeFunctionCallsListByFirmwareOptionalParams
  - Added Interface UnsafeFunctionCallsResource
  - Added Interface UnsafeFunctionCallsResult
  - Added Interface UnsafeFunctionCallsSummaryResource
  - Interface CveResult has a new optional parameter cwes
  - Interface CveResult has a new optional parameter effectiveExploitMaturity
  - Interface CveResult has a new optional parameter effectiveVectorString
  - Interface CveResult has a new optional parameter epss
  - Interface CveResult has a new optional parameter fixedInVersions
  - Interface CveResult has a new optional parameter kev
  - Interface CvssScore has a new optional parameter exploitMaturity
  - Interface CvssScore has a new optional parameter vectorString
  - Added Type Alias ExploitMaturityLevel
  - Added Type Alias RansomwareCampaignUse
  - Added Enum KnownExploitMaturityLevel
  - Added Enum KnownRansomwareCampaignUse
  - Enum KnownSummaryType has a new value Cve
  - Enum KnownSummaryType has a new value PasswordHash
  - Enum KnownSummaryType has a new value Sbom
  - Enum KnownSummaryType has a new value UnsafeFunctionCalls
  - Enum KnownVersions has a new value V20250401Preview
  - Enum KnownVersions has a new value V20251201Preview
  - Enum KnownVersions has a new value V20260601Preview

## 2.0.0 (2025-09-01)

### Features Added
  - Added operation group UsageMetricsOperations
  - Added Interface CryptoKey
  - Added Interface CvssScore
  - Added Interface PagedAsyncIterableIterator
  - Added Interface PageSettings
  - Added Interface ProxyResource
  - Added Interface RestorePollerOptions
  - Added Interface Sku
  - Added Interface UsageMetric
  - Added Interface UsageMetricProperties
  - Added Interface UsageMetricsGetOptionalParams
  - Added Interface UsageMetricsListByWorkspaceOptionalParams
  - Added Interface WorkspaceUpdate
  - Interface BinaryHardeningFeatures has a new optional parameter noExecute
  - Interface BinaryHardeningFeatures has a new optional parameter positionIndependentExecutable
  - Interface BinaryHardeningFeatures has a new optional parameter relocationReadOnly
  - Interface BinaryHardeningSummaryResource has a new optional parameter notExecutableStackCount
  - Interface BinaryHardeningSummaryResource has a new optional parameter positionIndependentExecutableCount
  - Interface BinaryHardeningSummaryResource has a new optional parameter relocationReadOnlyCount
  - Interface BinaryHardeningSummaryResource has a new optional parameter stackCanaryCount
  - Interface BinaryHardeningSummaryResource has a new optional parameter strippedBinaryCount
  - Interface BinaryHardeningSummaryResource has a new optional parameter provisioningState
  - Interface CryptoCertificate has a new optional parameter certificateKeyAlgorithm
  - Interface CryptoCertificate has a new optional parameter certificateKeySize
  - Interface CryptoCertificate has a new optional parameter certificateName
  - Interface CryptoCertificate has a new optional parameter certificateRole
  - Interface CryptoCertificate has a new optional parameter certificateUsage
  - Interface CryptoCertificate has a new optional parameter provisioningState
  - Interface CryptoCertificateSummaryResource has a new optional parameter expiredCertificateCount
  - Interface CryptoCertificateSummaryResource has a new optional parameter expiringSoonCertificateCount
  - Interface CryptoCertificateSummaryResource has a new optional parameter pairedKeyCount
  - Interface CryptoCertificateSummaryResource has a new optional parameter selfSignedCertificateCount
  - Interface CryptoCertificateSummaryResource has a new optional parameter shortKeySizeCount
  - Interface CryptoCertificateSummaryResource has a new optional parameter totalCertificateCount
  - Interface CryptoCertificateSummaryResource has a new optional parameter weakSignatureCount
  - Interface CryptoCertificateSummaryResource has a new optional parameter provisioningState
  - Interface CryptoKeySummaryResource has a new optional parameter pairedKeyCount
  - Interface CryptoKeySummaryResource has a new optional parameter privateKeyCount
  - Interface CryptoKeySummaryResource has a new optional parameter publicKeyCount
  - Interface CryptoKeySummaryResource has a new optional parameter shortKeySizeCount
  - Interface CryptoKeySummaryResource has a new optional parameter totalKeyCount
  - Interface CryptoKeySummaryResource has a new optional parameter provisioningState
  - Interface CveSummary has a new optional parameter criticalCveCount
  - Interface CveSummary has a new optional parameter highCveCount
  - Interface CveSummary has a new optional parameter lowCveCount
  - Interface CveSummary has a new optional parameter mediumCveCount
  - Interface CveSummary has a new optional parameter unknownCveCount
  - Interface CveSummary has a new optional parameter provisioningState
  - Interface FirmwareSummary has a new optional parameter provisioningState
  - Interface PairedKey has a new optional parameter pairedKeyId
  - Interface PasswordHash has a new optional parameter provisioningState
  - Interface SbomComponent has a new optional parameter provisioningState
  - Interface SummaryResourceProperties has a new optional parameter provisioningState
  - Interface Workspace has a new optional parameter sku
  - Interface WorkspacesDeleteOptionalParams has a new optional parameter updateIntervalInMs
  - Added Type Alias AzureSupportedClouds
  - Added Type Alias CertificateUsage
  - Added Type Alias CryptoKeyType
  - Added Type Alias ExecutableClass
  - Added Type Alias SkuTier
  - Added Enum AzureClouds
  - Added Enum KnownCertificateUsage
  - Added Enum KnownCryptoKeyType
  - Added Enum KnownExecutableClass
  - Added Enum KnownVersions
  - Enum KnownProvisioningState has a new value Analyzing
  - Enum KnownProvisioningState has a new value Extracting
  - Enum KnownProvisioningState has a new value Pending
  - Enum KnownSummaryType has a new value CommonVulnerabilitiesAndExposures

### Breaking Changes
  - Removed operation Firmwares.generateDownloadUrl
  - Removed operation Firmwares.generateFilesystemDownloadUrl
  - Operation Summaries.get has a new signature
  - Operation Workspaces.update has a new signature
  - Removed Interface CryptoKey_2
  - Removed Interface FirmwareList
  - Removed Interface FirmwaresGenerateDownloadUrlOptionalParams
  - Removed Interface FirmwaresGenerateFilesystemDownloadUrlOptionalParams
  - Removed Interface WorkspaceList
  - Removed Interface WorkspaceUpdateDefinition
  - Type of parameter summaryType of interface CveSummary is changed from "CVE" to "CommonVulnerabilitiesAndExposures"
  - Type of parameter summaryType of interface SummaryResourceProperties is changed from "Firmware" | "CVE" | "BinaryHardening" | "CryptoCertificate" | "CryptoKey" to SummaryType
  - Interface BinaryHardeningFeatures no longer has parameter nx
  - Interface BinaryHardeningFeatures no longer has parameter pie
  - Interface BinaryHardeningFeatures no longer has parameter relro
  - Interface BinaryHardeningSummaryResource no longer has parameter canary
  - Interface BinaryHardeningSummaryResource no longer has parameter nx
  - Interface BinaryHardeningSummaryResource no longer has parameter pie
  - Interface BinaryHardeningSummaryResource no longer has parameter relro
  - Interface BinaryHardeningSummaryResource no longer has parameter stripped
  - Interface CryptoCertificate no longer has parameter keyAlgorithm
  - Interface CryptoCertificate no longer has parameter keySize
  - Interface CryptoCertificate no longer has parameter name
  - Interface CryptoCertificate no longer has parameter role
  - Interface CryptoCertificate no longer has parameter usage
  - Interface CryptoCertificateSummaryResource no longer has parameter expired
  - Interface CryptoCertificateSummaryResource no longer has parameter expiringSoon
  - Interface CryptoCertificateSummaryResource no longer has parameter pairedKeys
  - Interface CryptoCertificateSummaryResource no longer has parameter selfSigned
  - Interface CryptoCertificateSummaryResource no longer has parameter shortKeySize
  - Interface CryptoCertificateSummaryResource no longer has parameter totalCertificates
  - Interface CryptoCertificateSummaryResource no longer has parameter weakSignature
  - Interface CryptoKeySummaryResource no longer has parameter pairedKeys
  - Interface CryptoKeySummaryResource no longer has parameter privateKeys
  - Interface CryptoKeySummaryResource no longer has parameter publicKeys
  - Interface CryptoKeySummaryResource no longer has parameter shortKeySize
  - Interface CryptoKeySummaryResource no longer has parameter totalKeys
  - Interface CveSummary no longer has parameter critical
  - Interface CveSummary no longer has parameter high
  - Interface CveSummary no longer has parameter low
  - Interface CveSummary no longer has parameter medium
  - Interface CveSummary no longer has parameter unknown
  - Interface PairedKey no longer has parameter id
  - Removed Type Alias SummaryName
  - Type alias "SummaryResourcePropertiesUnion" has been changed
  - Removed Enum KnownSummaryName
  - Enum KnownProvisioningState no longer has value Accepted
  - Enum KnownSummaryType no longer has value CVE

    
## 1.0.0 (2024-03-08)

The package of @azure/arm-iotfirmwaredefense is using our next generation design principles. To learn more, please refer to our documentation [Quick Start](https://aka.ms/azsdk/js/mgmt/quickstart ).
