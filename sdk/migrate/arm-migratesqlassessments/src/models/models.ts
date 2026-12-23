// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

/*
 * This file contains only generated model types and their (de)serializers.
 * Disable the following rules for internal models with '_' prefix and deserializers which require 'any' for raw JSON input.
 */
/* eslint-disable @typescript-eslint/naming-convention */
/* eslint-disable @typescript-eslint/explicit-module-boundary-types */

/** SQL Assessment REST resource. */
export interface SqlAssessmentV3 extends ProxyResource {
  /** The resource-specific properties for this resource. */
  properties?: SqlAssessmentV3Properties;
}

export function sqlAssessmentV3Serializer(item: SqlAssessmentV3): any {
  return {
    properties: !item["properties"]
      ? item["properties"]
      : sqlAssessmentV3PropertiesSerializer(item["properties"]),
  };
}

export function sqlAssessmentV3Deserializer(item: any): SqlAssessmentV3 {
  return {
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
    properties: !item["properties"]
      ? item["properties"]
      : sqlAssessmentV3PropertiesDeserializer(item["properties"]),
  };
}

/** SQL assessment properties class. */
export interface SqlAssessmentV3Properties {
  /** The status of the last operation. */
  readonly provisioningState?: ProvisioningState;
  /** Gets or sets the scope of assessment. */
  scope?: Scope;
  /** Gets or sets the settings for the assessment. */
  settings?: SqlAssessmentSettings;
  /** Gets or sets the details of the assessment. */
  details?: AssessmentDetails;
  /** Gets or sets the machine assessment ARM ID for VM fallback. */
  fallbackMachineAssessmentArmId?: string;
}

export function sqlAssessmentV3PropertiesSerializer(item: SqlAssessmentV3Properties): any {
  return {
    scope: !item["scope"] ? item["scope"] : scopeSerializer(item["scope"]),
    settings: !item["settings"]
      ? item["settings"]
      : sqlAssessmentSettingsSerializer(item["settings"]),
    details: !item["details"] ? item["details"] : assessmentDetailsSerializer(item["details"]),
    fallbackMachineAssessmentArmId: item["fallbackMachineAssessmentArmId"],
  };
}

export function sqlAssessmentV3PropertiesDeserializer(item: any): SqlAssessmentV3Properties {
  return {
    provisioningState: item["provisioningState"],
    scope: !item["scope"] ? item["scope"] : scopeDeserializer(item["scope"]),
    settings: !item["settings"]
      ? item["settings"]
      : sqlAssessmentSettingsDeserializer(item["settings"]),
    details: !item["details"] ? item["details"] : assessmentDetailsDeserializer(item["details"]),
    fallbackMachineAssessmentArmId: item["fallbackMachineAssessmentArmId"],
  };
}

/** The status of the current operation. */
export enum KnownProvisioningState {
  /** Resource provisioning Successful. */
  Succeeded = "Succeeded",
  /** Resource provisioning Failed. */
  Failed = "Failed",
  /** Resource provisioning Canceled. */
  Canceled = "Canceled",
  /** Resource is being Provisioned. */
  Provisioning = "Provisioning",
  /** Resource is being Updated. */
  Updating = "Updating",
  /** Resource is being Deleted. */
  Deleting = "Deleting",
  /** Resource is being Accepted. */
  Accepted = "Accepted",
}

/**
 * The status of the current operation. \
 * {@link KnownProvisioningState} can be used interchangeably with ProvisioningState,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Succeeded**: Resource provisioning Successful. \
 * **Failed**: Resource provisioning Failed. \
 * **Canceled**: Resource provisioning Canceled. \
 * **Provisioning**: Resource is being Provisioned. \
 * **Updating**: Resource is being Updated. \
 * **Deleting**: Resource is being Deleted. \
 * **Accepted**: Resource is being Accepted.
 */
export type ProvisioningState = string;

/** Scope of the assessment. */
export interface Scope {
  /** The scope type */
  scopeType?: ScopeType;
  /** The server group arm id. */
  serverGroupId?: string;
  /** The ARG query. */
  azureResourceGraphQuery?: string;
}

export function scopeSerializer(item: Scope): any {
  return {
    scopeType: item["scopeType"],
    serverGroupId: item["serverGroupId"],
    azureResourceGraphQuery: item["azureResourceGraphQuery"],
  };
}

export function scopeDeserializer(item: any): Scope {
  return {
    scopeType: item["scopeType"],
    serverGroupId: item["serverGroupId"],
    azureResourceGraphQuery: item["azureResourceGraphQuery"],
  };
}

/** Scope type */
export enum KnownScopeType {
  /** ServerGroupId - Scope type */
  ServerGroupId = "ServerGroupId",
  /** AzureResourceGraphQuery - Scope type */
  AzureResourceGraphQuery = "AzureResourceGraphQuery",
}

/**
 * Scope type \
 * {@link KnownScopeType} can be used interchangeably with ScopeType,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **ServerGroupId**: ServerGroupId - Scope type \
 * **AzureResourceGraphQuery**: AzureResourceGraphQuery - Scope type
 */
export type ScopeType = string;

/** SQL assessment settings class. */
export interface SqlAssessmentSettings {
  /** Azure Location or Azure region where to which the machines will be migrated. */
  azureLocation?: string;
  /** Currency in which prices should be reported. */
  currency?: AzureCurrency;
  /**
   * Percentage of buffer that user wants on performance metrics when recommending
   * Azure sizes.
   */
  scalingFactor?: number;
  /** Custom discount percentage. */
  discountPercentage?: number;
  /** Assessment sizing criterion. */
  sizingCriterion?: AssessmentSizingCriterion;
  /** Gets or sets the performance data. */
  performanceData?: PerformanceData;
  /** Gets or sets the savings settings. */
  savingsSettings?: SavingsSettings;
  /** Gets or sets the billing settings. */
  billingSettings?: BillingSettings;
  /** Gets or sets user configurable setting to display the environment type. */
  environmentType?: EnvironmentType;
  /** Gets or sets user configurable setting to display the azure hybrid use benefit. */
  osLicense?: OsLicense;
  /**
   * Gets or sets the duration for which the entity (SQL, VMs) are up in the
   * on-premises environment.
   */
  entityUptime?: EntityUptime;
  /** Gets or sets SQL the preferred azure targets. */
  preferredTargets?: AzureTarget[];
  /** Gets or sets user configurable SQL managed instance settings. */
  azureSqlManagedInstanceSettings?: SqlMiSettingsV3;
  /** Gets or sets user configurable SQL database settings. */
  azureSqlDatabaseSettings?: SqlDbSettingsV3;
  /** Gets or sets user configurable SQL VM settings. */
  azureSqlVmSettings?: SqlVmSettings;
  /** Gets or sets user preference indicating intent of multi-subnet configuration. */
  multiSubnetIntent?: MultiSubnetIntent;
  /** Gets or sets user preference indicating intent of async commit mode. */
  asyncCommitModeIntent?: AsyncCommitModeIntent;
  /** Gets or sets a value indicating whether internet access is available. */
  isInternetAccessAvailable?: boolean;
  /**
   * Gets or sets the Azure Location or Azure region where to which the machines
   * will be migrated.
   */
  disasterRecoveryLocation?: AzureLocation;
  /** Gets or sets a value indicating whether HADR assessments needs to be created. */
  enableHadrAssessment?: boolean;
  /** Gets or sets a value indicating azure security offering type. */
  azureSecurityOfferingType?: AzureSecurityOfferingType;
  /** SQL server license. */
  sqlServerLicense?: SqlServerLicense;
}

export function sqlAssessmentSettingsSerializer(item: SqlAssessmentSettings): any {
  return {
    azureLocation: item["azureLocation"],
    currency: item["currency"],
    scalingFactor: item["scalingFactor"],
    discountPercentage: item["discountPercentage"],
    sizingCriterion: item["sizingCriterion"],
    performanceData: !item["performanceData"]
      ? item["performanceData"]
      : performanceDataSerializer(item["performanceData"]),
    savingsSettings: !item["savingsSettings"]
      ? item["savingsSettings"]
      : savingsSettingsSerializer(item["savingsSettings"]),
    billingSettings: !item["billingSettings"]
      ? item["billingSettings"]
      : billingSettingsSerializer(item["billingSettings"]),
    environmentType: item["environmentType"],
    osLicense: item["osLicense"],
    entityUptime: !item["entityUptime"]
      ? item["entityUptime"]
      : entityUptimeSerializer(item["entityUptime"]),
    preferredTargets: !item["preferredTargets"]
      ? item["preferredTargets"]
      : item["preferredTargets"].map((p: any) => {
          return p;
        }),
    azureSqlManagedInstanceSettings: !item["azureSqlManagedInstanceSettings"]
      ? item["azureSqlManagedInstanceSettings"]
      : sqlMiSettingsV3Serializer(item["azureSqlManagedInstanceSettings"]),
    azureSqlDatabaseSettings: !item["azureSqlDatabaseSettings"]
      ? item["azureSqlDatabaseSettings"]
      : sqlDbSettingsV3Serializer(item["azureSqlDatabaseSettings"]),
    azureSqlVmSettings: !item["azureSqlVmSettings"]
      ? item["azureSqlVmSettings"]
      : sqlVmSettingsSerializer(item["azureSqlVmSettings"]),
    multiSubnetIntent: item["multiSubnetIntent"],
    asyncCommitModeIntent: item["asyncCommitModeIntent"],
    isInternetAccessAvailable: item["isInternetAccessAvailable"],
    disasterRecoveryLocation: item["disasterRecoveryLocation"],
    enableHadrAssessment: item["enableHadrAssessment"],
    azureSecurityOfferingType: item["azureSecurityOfferingType"],
    sqlServerLicense: item["sqlServerLicense"],
  };
}

export function sqlAssessmentSettingsDeserializer(item: any): SqlAssessmentSettings {
  return {
    azureLocation: item["azureLocation"],
    currency: item["currency"],
    scalingFactor: item["scalingFactor"],
    discountPercentage: item["discountPercentage"],
    sizingCriterion: item["sizingCriterion"],
    performanceData: !item["performanceData"]
      ? item["performanceData"]
      : performanceDataDeserializer(item["performanceData"]),
    savingsSettings: !item["savingsSettings"]
      ? item["savingsSettings"]
      : savingsSettingsDeserializer(item["savingsSettings"]),
    billingSettings: !item["billingSettings"]
      ? item["billingSettings"]
      : billingSettingsDeserializer(item["billingSettings"]),
    environmentType: item["environmentType"],
    osLicense: item["osLicense"],
    entityUptime: !item["entityUptime"]
      ? item["entityUptime"]
      : entityUptimeDeserializer(item["entityUptime"]),
    preferredTargets: !item["preferredTargets"]
      ? item["preferredTargets"]
      : item["preferredTargets"].map((p: any) => {
          return p;
        }),
    azureSqlManagedInstanceSettings: !item["azureSqlManagedInstanceSettings"]
      ? item["azureSqlManagedInstanceSettings"]
      : sqlMiSettingsV3Deserializer(item["azureSqlManagedInstanceSettings"]),
    azureSqlDatabaseSettings: !item["azureSqlDatabaseSettings"]
      ? item["azureSqlDatabaseSettings"]
      : sqlDbSettingsV3Deserializer(item["azureSqlDatabaseSettings"]),
    azureSqlVmSettings: !item["azureSqlVmSettings"]
      ? item["azureSqlVmSettings"]
      : sqlVmSettingsDeserializer(item["azureSqlVmSettings"]),
    multiSubnetIntent: item["multiSubnetIntent"],
    asyncCommitModeIntent: item["asyncCommitModeIntent"],
    isInternetAccessAvailable: item["isInternetAccessAvailable"],
    disasterRecoveryLocation: item["disasterRecoveryLocation"],
    enableHadrAssessment: item["enableHadrAssessment"],
    azureSecurityOfferingType: item["azureSecurityOfferingType"],
    sqlServerLicense: item["sqlServerLicense"],
  };
}

/** Currency for Azure. */
export enum KnownAzureCurrency {
  /** Unknown Currency for Azure */
  Unknown = "Unknown",
  /** USD Currency for Azure */
  USD = "USD",
  /** DKK Currency for Azure */
  DKK = "DKK",
  /** CAD Currency for Azure */
  CAD = "CAD",
  /** IDR Currency for Azure */
  IDR = "IDR",
  /** JPY Currency for Azure */
  JPY = "JPY",
  /** KRW Currency for Azure */
  KRW = "KRW",
  /** NZD Currency for Azure */
  NZD = "NZD",
  /** NOK Currency for Azure */
  NOK = "NOK",
  /** RUB Currency for Azure */
  RUB = "RUB",
  /** SAR Currency for Azure */
  SAR = "SAR",
  /** ZAR Currency for Azure */
  ZAR = "ZAR",
  /** SEK Currency for Azure */
  SEK = "SEK",
  /** TRY Currency for Azure */
  TRY = "TRY",
  /** GBP Currency for Azure */
  GBP = "GBP",
  /** MXN Currency for Azure */
  MXN = "MXN",
  /** MYR Currency for Azure */
  MYR = "MYR",
  /** INR Currency for Azure */
  INR = "INR",
  /** HKD Currency for Azure */
  HKD = "HKD",
  /** BRL Currency for Azure */
  BRL = "BRL",
  /** TWD Currency for Azure */
  TWD = "TWD",
  /** EUR Currency for Azure */
  EUR = "EUR",
  /** CHF Currency for Azure */
  CHF = "CHF",
  /** ARS Currency for Azure */
  ARS = "ARS",
  /** AUD Currency for Azure */
  AUD = "AUD",
  /** CNY Currency for Azure */
  CNY = "CNY",
}

/**
 * Currency for Azure. \
 * {@link KnownAzureCurrency} can be used interchangeably with AzureCurrency,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Unknown**: Unknown Currency for Azure \
 * **USD**: USD Currency for Azure \
 * **DKK**: DKK Currency for Azure \
 * **CAD**: CAD Currency for Azure \
 * **IDR**: IDR Currency for Azure \
 * **JPY**: JPY Currency for Azure \
 * **KRW**: KRW Currency for Azure \
 * **NZD**: NZD Currency for Azure \
 * **NOK**: NOK Currency for Azure \
 * **RUB**: RUB Currency for Azure \
 * **SAR**: SAR Currency for Azure \
 * **ZAR**: ZAR Currency for Azure \
 * **SEK**: SEK Currency for Azure \
 * **TRY**: TRY Currency for Azure \
 * **GBP**: GBP Currency for Azure \
 * **MXN**: MXN Currency for Azure \
 * **MYR**: MYR Currency for Azure \
 * **INR**: INR Currency for Azure \
 * **HKD**: HKD Currency for Azure \
 * **BRL**: BRL Currency for Azure \
 * **TWD**: TWD Currency for Azure \
 * **EUR**: EUR Currency for Azure \
 * **CHF**: CHF Currency for Azure \
 * **ARS**: ARS Currency for Azure \
 * **AUD**: AUD Currency for Azure \
 * **CNY**: CNY Currency for Azure
 */
export type AzureCurrency = string;

/** Assessment Sizing Criteria. */
export enum KnownAssessmentSizingCriterion {
  /** Performance Data based Sizing. */
  PerformanceBased = "PerformanceBased",
  /** As On Premises or Static Data based Sizing. */
  AsOnPremises = "AsOnPremises",
}

/**
 * Assessment Sizing Criteria. \
 * {@link KnownAssessmentSizingCriterion} can be used interchangeably with AssessmentSizingCriterion,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **PerformanceBased**: Performance Data based Sizing. \
 * **AsOnPremises**: As On Premises or Static Data based Sizing.
 */
export type AssessmentSizingCriterion = string;

/** Performance data class. */
export interface PerformanceData {
  /**
   * Percentile of the utilization data values to be considered while assessing
   * machines.
   */
  percentile?: Percentile;
  /**
   * Time Range for which the historic utilization data should be considered for
   * assessment.
   */
  timeRange?: TimeRange;
  /** Gets or sets the start time to consider performance data for assessment. */
  perfDataStartTime?: Date;
  /** Gets or sets the end time to consider performance data for assessment. */
  perfDataEndTime?: Date;
}

export function performanceDataSerializer(item: PerformanceData): any {
  return {
    percentile: item["percentile"],
    timeRange: item["timeRange"],
    perfDataStartTime: !item["perfDataStartTime"]
      ? item["perfDataStartTime"]
      : item["perfDataStartTime"].toISOString(),
    perfDataEndTime: !item["perfDataEndTime"]
      ? item["perfDataEndTime"]
      : item["perfDataEndTime"].toISOString(),
  };
}

export function performanceDataDeserializer(item: any): PerformanceData {
  return {
    percentile: item["percentile"],
    timeRange: item["timeRange"],
    perfDataStartTime: !item["perfDataStartTime"]
      ? item["perfDataStartTime"]
      : new Date(item["perfDataStartTime"]),
    perfDataEndTime: !item["perfDataEndTime"]
      ? item["perfDataEndTime"]
      : new Date(item["perfDataEndTime"]),
  };
}

/** Percentile for Performance Data. */
export enum KnownPercentile {
  /** Percentile 50. */
  Percentile50 = "Percentile50",
  /** Percentile 90. */
  Percentile90 = "Percentile90",
  /** Percentile 95. */
  Percentile95 = "Percentile95",
  /** Percentile 99. */
  Percentile99 = "Percentile99",
  /** Percentile unknown. */
  PercentileUnknown = "PercentileUnknown",
}

/**
 * Percentile for Performance Data. \
 * {@link KnownPercentile} can be used interchangeably with Percentile,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Percentile50**: Percentile 50. \
 * **Percentile90**: Percentile 90. \
 * **Percentile95**: Percentile 95. \
 * **Percentile99**: Percentile 99. \
 * **PercentileUnknown**: Percentile unknown.
 */
export type Percentile = string;

/** Time Range for Performance Data. */
export enum KnownTimeRange {
  /** Daily. */
  Day = "Day",
  /** Weekly. */
  Week = "Week",
  /** Monthly. */
  Month = "Month",
  /** Custom Time Range. */
  Custom = "Custom",
}

/**
 * Time Range for Performance Data. \
 * {@link KnownTimeRange} can be used interchangeably with TimeRange,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Day**: Daily. \
 * **Week**: Weekly. \
 * **Month**: Monthly. \
 * **Custom**: Custom Time Range.
 */
export type TimeRange = string;

/** Savings settings class. */
export interface SavingsSettings {
  /** Gets or sets the savings options. */
  savingsOptions?: SavingsOptions;
  /** Gets or sets the Azure offer code. */
  azureOfferCode?: AzureOffer;
}

export function savingsSettingsSerializer(item: SavingsSettings): any {
  return { savingsOptions: item["savingsOptions"], azureOfferCode: item["azureOfferCode"] };
}

export function savingsSettingsDeserializer(item: any): SavingsSettings {
  return {
    savingsOptions: item["savingsOptions"],
    azureOfferCode: item["azureOfferCode"],
  };
}

/** The savings options. */
export enum KnownSavingsOptions {
  /** No savings options. */
  None = "None",
  /** Reserved Instance for 1 year. */
  RI1Year = "RI1Year",
  /** Reserved Instance for 3 years. */
  RI3Year = "RI3Year",
  /** The savings plan for 1 year. */
  SavingsPlan1Year = "SavingsPlan1Year",
  /** The savings plan for 3  years. */
  SavingsPlan3Year = "SavingsPlan3Year",
  /** Custom azure offer code. */
  CustomAzureOfferCode = "CustomAzureOfferCode",
}

/**
 * The savings options. \
 * {@link KnownSavingsOptions} can be used interchangeably with SavingsOptions,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **None**: No savings options. \
 * **RI1Year**: Reserved Instance for 1 year. \
 * **RI3Year**: Reserved Instance for 3 years. \
 * **SavingsPlan1Year**: The savings plan for 1 year. \
 * **SavingsPlan3Year**: The savings plan for 3  years. \
 * **CustomAzureOfferCode**: Custom azure offer code.
 */
export type SavingsOptions = string;

/** Azure Offer */
export enum KnownAzureOffer {
  /** Unknown - Azure Offer */
  Unknown = "Unknown",
  /** MSAZR0003P Azure Offer */
  Msazr0003P = "MSAZR0003P",
  /** MSAZR0023P Azure Offer */
  Msazr0023P = "MSAZR0023P",
  /** MSMCAZR0044P Azure Offer */
  Msmcazr0044P = "MSMCAZR0044P",
  /** MSMCAZR0059P Azure Offer */
  Msmcazr0059P = "MSMCAZR0059P",
  /** MSMCAZR0060P Azure Offer */
  Msmcazr0060P = "MSMCAZR0060P",
  /** MSMCAZR0063P Azure Offer */
  Msmcazr0063P = "MSMCAZR0063P",
  /** MSAZRUSGOV0003P Azure Offer */
  Msazrusgov0003P = "MSAZRUSGOV0003P",
  /** EA Azure Offer */
  EA = "EA",
  /** SavingsPlan1Year Azure Offer */
  SavingsPlan1Year = "SavingsPlan1Year",
  /** SavingsPlan3Year Azure Offer */
  SavingsPlan3Year = "SavingsPlan3Year",
}

/**
 * Azure Offer \
 * {@link KnownAzureOffer} can be used interchangeably with AzureOffer,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Unknown**: Unknown - Azure Offer \
 * **MSAZR0003P**: MSAZR0003P Azure Offer \
 * **MSAZR0023P**: MSAZR0023P Azure Offer \
 * **MSMCAZR0044P**: MSMCAZR0044P Azure Offer \
 * **MSMCAZR0059P**: MSMCAZR0059P Azure Offer \
 * **MSMCAZR0060P**: MSMCAZR0060P Azure Offer \
 * **MSMCAZR0063P**: MSMCAZR0063P Azure Offer \
 * **MSAZRUSGOV0003P**: MSAZRUSGOV0003P Azure Offer \
 * **EA**: EA Azure Offer \
 * **SavingsPlan1Year**: SavingsPlan1Year Azure Offer \
 * **SavingsPlan3Year**: SavingsPlan3Year Azure Offer
 */
export type AzureOffer = string;

/** Billing settings class. */
export interface BillingSettings {
  /** Gets or sets the licensing program. */
  licensingProgram?: LicensingProgram;
  /** Gets or sets the subscription ID for licensing program selected. */
  subscriptionId?: string;
}

export function billingSettingsSerializer(item: BillingSettings): any {
  return { licensingProgram: item["licensingProgram"], subscriptionId: item["subscriptionId"] };
}

export function billingSettingsDeserializer(item: any): BillingSettings {
  return {
    licensingProgram: item["licensingProgram"],
    subscriptionId: item["subscriptionId"],
  };
}

/** The licensing program. */
export enum KnownLicensingProgram {
  /** Retail/Pay as you go. */
  Retail = "Retail",
  /** Not known */
  Unknown = "Unknown",
  /** Enterprise agreement. */
  EA = "EA",
  /** Microsoft customer agreement. */
  MCA = "MCA",
}

/**
 * The licensing program. \
 * {@link KnownLicensingProgram} can be used interchangeably with LicensingProgram,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Retail**: Retail\/Pay as you go. \
 * **Unknown**: Not known \
 * **EA**: Enterprise agreement. \
 * **MCA**: Microsoft customer agreement.
 */
export type LicensingProgram = string;

/** Environment Type */
export enum KnownEnvironmentType {
  /** Production - Environment Type */
  Production = "Production",
  /** Unknown - Environment Type */
  Unknown = "Unknown",
  /** DevTest - Environment Type */
  DevTest = "DevTest",
}

/**
 * Environment Type \
 * {@link KnownEnvironmentType} can be used interchangeably with EnvironmentType,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Production**: Production - Environment Type \
 * **Unknown**: Unknown - Environment Type \
 * **DevTest**: DevTest - Environment Type
 */
export type EnvironmentType = string;

/** Os License */
export enum KnownOsLicense {
  /** Unknown Os License */
  Unknown = "Unknown",
  /** Yes Os License */
  Yes = "Yes",
  /** No Os License */
  No = "No",
}

/**
 * Os License \
 * {@link KnownOsLicense} can be used interchangeably with OsLicense,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Unknown**: Unknown Os License \
 * **Yes**: Yes Os License \
 * **No**: No Os License
 */
export type OsLicense = string;

/** Entity Uptime. */
export interface EntityUptime {
  /** Gets the days per month. */
  daysPerMonth?: number;
  /** Gets the hours per day. */
  hoursPerDay?: number;
}

export function entityUptimeSerializer(item: EntityUptime): any {
  return { daysPerMonth: item["daysPerMonth"], hoursPerDay: item["hoursPerDay"] };
}

export function entityUptimeDeserializer(item: any): EntityUptime {
  return {
    daysPerMonth: item["daysPerMonth"],
    hoursPerDay: item["hoursPerDay"],
  };
}

/** Azure Target */
export enum KnownAzureTarget {
  /** Unknown - Azure Target */
  Unknown = "Unknown",
  /** SqlDatabase - Azure Target */
  SqlDatabase = "SqlDatabase",
  /** SqlMI - Azure Target */
  SqlMI = "SqlMI",
  /** FlexServerPG - Azure Target */
  FlexServerPG = "FlexServerPG",
  /** OracleIaasVM - Azure Target */
  OracleIaasVM = "OracleIaasVM",
  /** AzureSpringApps - Azure Target */
  AzureSpringApps = "AzureSpringApps",
  /** SAPAzureInstance - Azure Target */
  SAPAzureInstance = "SAPAzureInstance",
  /** AKS - Azure Target */
  AKS = "AKS",
  /** MySQLAzureFlexServer - Azure Target */
  MySQLAzureFlexServer = "MySQLAzureFlexServer",
  /** AzureSQLVM - Azure Target */
  AzureSqlvm = "AzureSQLVM",
  /** AzureVM - Azure Target */
  AzureVM = "AzureVM",
  /** AzureAppService - Azure Target */
  AzureAppService = "AzureAppService",
  /** AzureAppServiceContainer - Azure Target */
  AzureAppServiceContainer = "AzureAppServiceContainer",
  /** Avs - Azure Target */
  Avs = "Avs",
}

/**
 * Azure Target \
 * {@link KnownAzureTarget} can be used interchangeably with AzureTarget,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Unknown**: Unknown - Azure Target \
 * **SqlDatabase**: SqlDatabase - Azure Target \
 * **SqlMI**: SqlMI - Azure Target \
 * **FlexServerPG**: FlexServerPG - Azure Target \
 * **OracleIaasVM**: OracleIaasVM - Azure Target \
 * **AzureSpringApps**: AzureSpringApps - Azure Target \
 * **SAPAzureInstance**: SAPAzureInstance - Azure Target \
 * **AKS**: AKS - Azure Target \
 * **MySQLAzureFlexServer**: MySQLAzureFlexServer - Azure Target \
 * **AzureSQLVM**: AzureSQLVM - Azure Target \
 * **AzureVM**: AzureVM - Azure Target \
 * **AzureAppService**: AzureAppService - Azure Target \
 * **AzureAppServiceContainer**: AzureAppServiceContainer - Azure Target \
 * **Avs**: Avs - Azure Target
 */
export type AzureTarget = string;

/** SQL managed instance assessment settings V3. */
export interface SqlMiSettingsV3 {
  /** Gets or sets the azure SQL service tier. */
  azureSqlServiceTier?: AzureSqlServiceTierV3;
  /** Gets or sets the azure PAAS SQL instance type. */
  azureSqlInstanceType?: AzureSqlInstanceType;
}

export function sqlMiSettingsV3Serializer(item: SqlMiSettingsV3): any {
  return {
    azureSqlServiceTier: item["azureSqlServiceTier"],
    azureSqlInstanceType: item["azureSqlInstanceType"],
  };
}

export function sqlMiSettingsV3Deserializer(item: any): SqlMiSettingsV3 {
  return {
    azureSqlServiceTier: item["azureSqlServiceTier"],
    azureSqlInstanceType: item["azureSqlInstanceType"],
  };
}

/** Azure Sql Service Tier V3 */
export enum KnownAzureSqlServiceTierV3 {
  /** SqlService_Unknown Sql Service Tier V3 */
  SqlServiceUnknown = "SqlService_Unknown",
  /** SqlService_Automatic Sql Service Tier V3 */
  SqlServiceAutomatic = "SqlService_Automatic",
  /** SqlService_GeneralPurpose Sql Service Tier V3 */
  SqlServiceGeneralPurpose = "SqlService_GeneralPurpose",
  /** SqlService_BusinessCritical Sql Service Tier V3 */
  SqlServiceBusinessCritical = "SqlService_BusinessCritical",
  /** SqlService_HyperScale Sql Service Tier V3 */
  SqlServiceHyperScale = "SqlService_HyperScale",
}

/**
 * Azure Sql Service Tier V3 \
 * {@link KnownAzureSqlServiceTierV3} can be used interchangeably with AzureSqlServiceTierV3,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **SqlService_Unknown**: SqlService_Unknown Sql Service Tier V3 \
 * **SqlService_Automatic**: SqlService_Automatic Sql Service Tier V3 \
 * **SqlService_GeneralPurpose**: SqlService_GeneralPurpose Sql Service Tier V3 \
 * **SqlService_BusinessCritical**: SqlService_BusinessCritical Sql Service Tier V3 \
 * **SqlService_HyperScale**: SqlService_HyperScale Sql Service Tier V3
 */
export type AzureSqlServiceTierV3 = string;

/** Azure Sql Instance Type */
export enum KnownAzureSqlInstanceType {
  /** Unknown Azure Sql Instance Type */
  Unknown = "Unknown",
  /** Automatic Azure Sql Instance Type */
  Automatic = "Automatic",
  /** SingleInstance Azure Sql Instance Type */
  SingleInstance = "SingleInstance",
  /** InstancePools Azure Sql Instance Type */
  InstancePools = "InstancePools",
}

/**
 * Azure Sql Instance Type \
 * {@link KnownAzureSqlInstanceType} can be used interchangeably with AzureSqlInstanceType,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Unknown**: Unknown Azure Sql Instance Type \
 * **Automatic**: Automatic Azure Sql Instance Type \
 * **SingleInstance**: SingleInstance Azure Sql Instance Type \
 * **InstancePools**: InstancePools Azure Sql Instance Type
 */
export type AzureSqlInstanceType = string;

/** SQL database assessment settings V3. */
export interface SqlDbSettingsV3 {
  /** Gets or sets the azure SQL service tier. */
  azureSqlServiceTier?: AzureSqlServiceTierV3;
  /** Gets or sets the azure PAAS SQL instance type. */
  azureSqlDataBaseType?: AzureSqlDataBaseType;
  /** Gets or sets the azure SQL compute tier. */
  azureSqlComputeTier?: ComputeTier;
  /** Gets or sets the azure SQL purchase model. */
  azureSqlPurchaseModel?: AzureSqlPurchaseModel;
}

export function sqlDbSettingsV3Serializer(item: SqlDbSettingsV3): any {
  return {
    azureSqlServiceTier: item["azureSqlServiceTier"],
    azureSqlDataBaseType: item["azureSqlDataBaseType"],
    azureSqlComputeTier: item["azureSqlComputeTier"],
    azureSqlPurchaseModel: item["azureSqlPurchaseModel"],
  };
}

export function sqlDbSettingsV3Deserializer(item: any): SqlDbSettingsV3 {
  return {
    azureSqlServiceTier: item["azureSqlServiceTier"],
    azureSqlDataBaseType: item["azureSqlDataBaseType"],
    azureSqlComputeTier: item["azureSqlComputeTier"],
    azureSqlPurchaseModel: item["azureSqlPurchaseModel"],
  };
}

/** Azure Sql Data Base Type */
export enum KnownAzureSqlDataBaseType {
  /** Unknown Data Base Type */
  Unknown = "Unknown",
  /** Automatic Data Base Type */
  Automatic = "Automatic",
  /** SingleDatabase Data Base Type */
  SingleDatabase = "SingleDatabase",
  /** ElasticPool Data Base Type */
  ElasticPool = "ElasticPool",
}

/**
 * Azure Sql Data Base Type \
 * {@link KnownAzureSqlDataBaseType} can be used interchangeably with AzureSqlDataBaseType,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Unknown**: Unknown Data Base Type \
 * **Automatic**: Automatic Data Base Type \
 * **SingleDatabase**: SingleDatabase Data Base Type \
 * **ElasticPool**: ElasticPool Data Base Type
 */
export type AzureSqlDataBaseType = string;

/** Compute Tier */
export enum KnownComputeTier {
  /** Unknown - Compute Tier */
  Unknown = "Unknown",
  /** Automatic - Compute Tier */
  Automatic = "Automatic",
  /** Provisioned - Compute Tier */
  Provisioned = "Provisioned",
  /** Serverless - Compute Tier */
  Serverless = "Serverless",
}

/**
 * Compute Tier \
 * {@link KnownComputeTier} can be used interchangeably with ComputeTier,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Unknown**: Unknown - Compute Tier \
 * **Automatic**: Automatic - Compute Tier \
 * **Provisioned**: Provisioned - Compute Tier \
 * **Serverless**: Serverless - Compute Tier
 */
export type ComputeTier = string;

/** Azure Sql Purchase Model */
export enum KnownAzureSqlPurchaseModel {
  /** Unknown Purchase Model */
  Unknown = "Unknown",
  /** VCore Purchase Model */
  VCore = "VCore",
  /** DTU Purchase Model */
  DTU = "DTU",
}

/**
 * Azure Sql Purchase Model \
 * {@link KnownAzureSqlPurchaseModel} can be used interchangeably with AzureSqlPurchaseModel,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Unknown**: Unknown Purchase Model \
 * **VCore**: VCore Purchase Model \
 * **DTU**: DTU Purchase Model
 */
export type AzureSqlPurchaseModel = string;

/** SQL VM assessment settings. */
export interface SqlVmSettings {
  /**
   * Gets or sets the Azure VM families (calling instance series to keep it
   * consistent with other targets).
   */
  instanceSeries?: AzureVmFamily[];
}

export function sqlVmSettingsSerializer(item: SqlVmSettings): any {
  return {
    instanceSeries: !item["instanceSeries"]
      ? item["instanceSeries"]
      : item["instanceSeries"].map((p: any) => {
          return p;
        }),
  };
}

export function sqlVmSettingsDeserializer(item: any): SqlVmSettings {
  return {
    instanceSeries: !item["instanceSeries"]
      ? item["instanceSeries"]
      : item["instanceSeries"].map((p: any) => {
          return p;
        }),
  };
}

/** Azure VM Family */
export enum KnownAzureVmFamily {
  /** Unknown - Azure VM Family */
  Unknown = "Unknown",
  /** Basic_A0_A4 */
  BasicA0A4 = "Basic_A0_A4",
  /** Standard_A0_A7 */
  StandardA0A7 = "Standard_A0_A7",
  /** Standard_A8_A11 */
  StandardA8A11 = "Standard_A8_A11",
  /** Av2_series */
  Av2Series = "Av2_series",
  /** D_series */
  DSeries = "D_series",
  /** Dv2_series */
  Dv2Series = "Dv2_series",
  /** DS_series */
  DSSeries = "DS_series",
  /** DSv2_series */
  DSv2Series = "DSv2_series",
  /** F_series */
  FSeries = "F_series",
  /** Fs_series */
  FsSeries = "Fs_series",
  /** G_series */
  GSeries = "G_series",
  /** GS_series */
  GSSeries = "GS_series",
  /** H_series */
  HSeries = "H_series",
  /** Ls_series */
  LsSeries = "Ls_series",
  /** Dsv3_series */
  Dsv3Series = "Dsv3_series",
  /** Dv3_series */
  Dv3Series = "Dv3_series",
  /** Fsv2_series */
  Fsv2Series = "Fsv2_series",
  /** Ev3_series */
  Ev3Series = "Ev3_series",
  /** Esv3_series */
  Esv3Series = "Esv3_series",
  /** M_series */
  MSeries = "M_series",
  /** DC_Series */
  DCSeries = "DC_Series",
  /** Lsv2_series */
  Lsv2Series = "Lsv2_series",
  /** Ev4_series */
  Ev4Series = "Ev4_series",
  /** Esv4_series */
  Esv4Series = "Esv4_series",
  /** Edv4_series */
  Edv4Series = "Edv4_series",
  /** Edsv4_series */
  Edsv4Series = "Edsv4_series",
  /** Dv4_series */
  Dv4Series = "Dv4_series",
  /** Dsv4_series */
  Dsv4Series = "Dsv4_series",
  /** Ddv4_series */
  Ddv4Series = "Ddv4_series",
  /** Ddsv4_series */
  Ddsv4Series = "Ddsv4_series",
  /** Easv4_series */
  Easv4Series = "Easv4_series",
  /** Dasv4_series */
  Dasv4Series = "Dasv4_series",
  /** Mv2_series */
  Mv2Series = "Mv2_series",
  /** Eav4_series */
  Eav4Series = "Eav4_series",
  /** Dav4_series */
  Dav4Series = "Dav4_series",
  /** Msv2_series */
  Msv2Series = "Msv2_series",
  /** Mdsv2_series */
  Mdsv2Series = "Mdsv2_series",
  /** Dv5_series */
  Dv5Series = "Dv5_series",
  /** Dsv5_series */
  Dsv5Series = "Dsv5_series",
  /** Ddv5_series */
  Ddv5Series = "Ddv5_series",
  /** Ddsv5_series */
  Ddsv5Series = "Ddsv5_series",
  /** Dasv5_series */
  Dasv5Series = "Dasv5_series",
  /** Dadsv5_series */
  Dadsv5Series = "Dadsv5_series",
  /** Ev5_series */
  Ev5Series = "Ev5_series",
  /** Esv5_series */
  Esv5Series = "Esv5_series",
  /** Edv5_series */
  Edv5Series = "Edv5_series",
  /** Edsv5_series */
  Edsv5Series = "Edsv5_series",
  /** Easv5_series */
  Easv5Series = "Easv5_series",
  /** Eadsv5_series */
  Eadsv5Series = "Eadsv5_series",
  /** Ebsv5_series */
  Ebsv5Series = "Ebsv5_series",
  /** Ebdsv5_series */
  Ebdsv5Series = "Ebdsv5_series",
}

/**
 * Azure VM Family \
 * {@link KnownAzureVmFamily} can be used interchangeably with AzureVmFamily,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Unknown**: Unknown - Azure VM Family \
 * **Basic_A0_A4**: Basic_A0_A4 \
 * **Standard_A0_A7**: Standard_A0_A7 \
 * **Standard_A8_A11**: Standard_A8_A11 \
 * **Av2_series**: Av2_series \
 * **D_series**: D_series \
 * **Dv2_series**: Dv2_series \
 * **DS_series**: DS_series \
 * **DSv2_series**: DSv2_series \
 * **F_series**: F_series \
 * **Fs_series**: Fs_series \
 * **G_series**: G_series \
 * **GS_series**: GS_series \
 * **H_series**: H_series \
 * **Ls_series**: Ls_series \
 * **Dsv3_series**: Dsv3_series \
 * **Dv3_series**: Dv3_series \
 * **Fsv2_series**: Fsv2_series \
 * **Ev3_series**: Ev3_series \
 * **Esv3_series**: Esv3_series \
 * **M_series**: M_series \
 * **DC_Series**: DC_Series \
 * **Lsv2_series**: Lsv2_series \
 * **Ev4_series**: Ev4_series \
 * **Esv4_series**: Esv4_series \
 * **Edv4_series**: Edv4_series \
 * **Edsv4_series**: Edsv4_series \
 * **Dv4_series**: Dv4_series \
 * **Dsv4_series**: Dsv4_series \
 * **Ddv4_series**: Ddv4_series \
 * **Ddsv4_series**: Ddsv4_series \
 * **Easv4_series**: Easv4_series \
 * **Dasv4_series**: Dasv4_series \
 * **Mv2_series**: Mv2_series \
 * **Eav4_series**: Eav4_series \
 * **Dav4_series**: Dav4_series \
 * **Msv2_series**: Msv2_series \
 * **Mdsv2_series**: Mdsv2_series \
 * **Dv5_series**: Dv5_series \
 * **Dsv5_series**: Dsv5_series \
 * **Ddv5_series**: Ddv5_series \
 * **Ddsv5_series**: Ddsv5_series \
 * **Dasv5_series**: Dasv5_series \
 * **Dadsv5_series**: Dadsv5_series \
 * **Ev5_series**: Ev5_series \
 * **Esv5_series**: Esv5_series \
 * **Edv5_series**: Edv5_series \
 * **Edsv5_series**: Edsv5_series \
 * **Easv5_series**: Easv5_series \
 * **Eadsv5_series**: Eadsv5_series \
 * **Ebsv5_series**: Ebsv5_series \
 * **Ebdsv5_series**: Ebdsv5_series
 */
export type AzureVmFamily = string;

/** Multi Subnet Intent */
export enum KnownMultiSubnetIntent {
  /** None - Multi Subnet Intent */
  None = "None",
  /** HighAvailability - Multi Subnet Intent */
  HighAvailability = "HighAvailability",
  /** DisasterRecovery - Multi Subnet Intent */
  DisasterRecovery = "DisasterRecovery",
}

/**
 * Multi Subnet Intent \
 * {@link KnownMultiSubnetIntent} can be used interchangeably with MultiSubnetIntent,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **None**: None - Multi Subnet Intent \
 * **HighAvailability**: HighAvailability - Multi Subnet Intent \
 * **DisasterRecovery**: DisasterRecovery - Multi Subnet Intent
 */
export type MultiSubnetIntent = string;

/** Async Commit Mode Intent */
export enum KnownAsyncCommitModeIntent {
  /** None - Async Commit Mode Intent */
  None = "None",
  /** HighAvailability - Async Commit Mode Intent */
  HighAvailability = "HighAvailability",
  /** DisasterRecovery - Async Commit Mode Intent */
  DisasterRecovery = "DisasterRecovery",
}

/**
 * Async Commit Mode Intent \
 * {@link KnownAsyncCommitModeIntent} can be used interchangeably with AsyncCommitModeIntent,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **None**: None - Async Commit Mode Intent \
 * **HighAvailability**: HighAvailability - Async Commit Mode Intent \
 * **DisasterRecovery**: DisasterRecovery - Async Commit Mode Intent
 */
export type AsyncCommitModeIntent = string;

/** Location for Azure. */
export enum KnownAzureLocation {
  /** Unknown Location for Azure */
  Unknown = "Unknown",
  /** EastAsia Location for Azure */
  EastAsia = "EastAsia",
  /** SoutheastAsia Location for Azure */
  SoutheastAsia = "SoutheastAsia",
  /** AustraliaEast Location for Azure */
  AustraliaEast = "AustraliaEast",
  /** AustraliaSoutheast Location for Azure */
  AustraliaSoutheast = "AustraliaSoutheast",
  /** BrazilSouth Location for Azure */
  BrazilSouth = "BrazilSouth",
  /** CanadaCentral Location for Azure */
  CanadaCentral = "CanadaCentral",
  /** CanadaEast Location for Azure */
  CanadaEast = "CanadaEast",
  /** WestEurope Location for Azure */
  WestEurope = "WestEurope",
  /** NorthEurope Location for Azure */
  NorthEurope = "NorthEurope",
  /** CentralIndia Location for Azure */
  CentralIndia = "CentralIndia",
  /** SouthIndia Location for Azure */
  SouthIndia = "SouthIndia",
  /** WestIndia Location for Azure */
  WestIndia = "WestIndia",
  /** JapanEast Location for Azure */
  JapanEast = "JapanEast",
  /** JapanWest Location for Azure */
  JapanWest = "JapanWest",
  /** KoreaCentral Location for Azure */
  KoreaCentral = "KoreaCentral",
  /** KoreaSouth Location for Azure */
  KoreaSouth = "KoreaSouth",
  /** UkWest Location for Azure */
  UkWest = "UkWest",
  /** UkSouth Location for Azure */
  UkSouth = "UkSouth",
  /** NorthCentralUs Location for Azure */
  NorthCentralUs = "NorthCentralUs",
  /** EastUs Location for Azure */
  EastUs = "EastUs",
  /** WestUs2 Location for Azure */
  WestUs2 = "WestUs2",
  /** SouthCentralUs Location for Azure */
  SouthCentralUs = "SouthCentralUs",
  /** CentralUs Location for Azure */
  CentralUs = "CentralUs",
  /** EastUs2 Location for Azure */
  EastUs2 = "EastUs2",
  /** WestUs Location for Azure */
  WestUs = "WestUs",
  /** WestCentralUs Location for Azure */
  WestCentralUs = "WestCentralUs",
  /** GermanyCentral Location for Azure */
  GermanyCentral = "GermanyCentral",
  /** GermanyNortheast Location for Azure */
  GermanyNortheast = "GermanyNortheast",
  /** ChinaNorth Location for Azure */
  ChinaNorth = "ChinaNorth",
  /** ChinaEast Location for Azure */
  ChinaEast = "ChinaEast",
  /** USGovArizona Location for Azure */
  USGovArizona = "USGovArizona",
  /** USGovTexas Location for Azure */
  USGovTexas = "USGovTexas",
  /** USGovIowa Location for Azure */
  USGovIowa = "USGovIowa",
  /** USGovVirginia Location for Azure */
  USGovVirginia = "USGovVirginia",
  /** USDoDCentral Location for Azure */
  USDoDCentral = "USDoDCentral",
  /** USDoDEast Location for Azure */
  USDoDEast = "USDoDEast",
  /** FranceCentral Location for Azure */
  FranceCentral = "FranceCentral",
  /** AustraliaCentral Location for Azure */
  AustraliaCentral = "AustraliaCentral",
  /** SouthAfricaNorth Location for Azure */
  SouthAfricaNorth = "SouthAfricaNorth",
  /** FranceSouth Location for Azure */
  FranceSouth = "FranceSouth",
  /** AustraliaCentral2 Location for Azure */
  AustraliaCentral2 = "AustraliaCentral2",
  /** SouthAfricaWest Location for Azure */
  SouthAfricaWest = "SouthAfricaWest",
  /** GermanyNorth Location for Azure */
  GermanyNorth = "GermanyNorth",
  /** GermanyWestCentral Location for Azure */
  GermanyWestCentral = "GermanyWestCentral",
  /** NorwayEast Location for Azure */
  NorwayEast = "NorwayEast",
  /** NorwayWest Location for Azure */
  NorwayWest = "NorwayWest",
  /** ChinaEast2 Location for Azure */
  ChinaEast2 = "ChinaEast2",
  /** ChinaNorth2 Location for Azure */
  ChinaNorth2 = "ChinaNorth2",
  /** SwitzerlandNorth Location for Azure */
  SwitzerlandNorth = "SwitzerlandNorth",
  /** SwitzerlandWest Location for Azure */
  SwitzerlandWest = "SwitzerlandWest",
  /** UAENorth Location for Azure */
  UAENorth = "UAENorth",
  /** UAECentral Location for Azure */
  UAECentral = "UAECentral",
  /** UsNatEast Location for Azure */
  UsNatEast = "UsNatEast",
  /** UsNatWest Location for Azure */
  UsNatWest = "UsNatWest",
  /** UsSecEast Location for Azure */
  UsSecEast = "UsSecEast",
  /** UsSecCentral Location for Azure */
  UsSecCentral = "UsSecCentral",
  /** UsSecWest Location for Azure */
  UsSecWest = "UsSecWest",
  /** SwedenCentral Location for Azure */
  SwedenCentral = "SwedenCentral",
  /** QatarCentral Location for Azure */
  QatarCentral = "QatarCentral",
  /** JioIndiaWest Location for Azure */
  JioIndiaWest = "JioIndiaWest",
  /** ItalyNorth Location for Azure */
  ItalyNorth = "ItalyNorth",
  /** PolandCentral Location for Azure */
  PolandCentral = "PolandCentral",
  /** IsraelCentral Location for Azure */
  IsraelCentral = "IsraelCentral",
  /** MexicoCentral Location for Azure */
  MexicoCentral = "MexicoCentral",
  /** NewZealandNorth Location for Azure */
  NewZealandNorth = "NewZealandNorth",
  /** SpainCentral Location for Azure */
  SpainCentral = "SpainCentral",
}

/**
 * Location for Azure. \
 * {@link KnownAzureLocation} can be used interchangeably with AzureLocation,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Unknown**: Unknown Location for Azure \
 * **EastAsia**: EastAsia Location for Azure \
 * **SoutheastAsia**: SoutheastAsia Location for Azure \
 * **AustraliaEast**: AustraliaEast Location for Azure \
 * **AustraliaSoutheast**: AustraliaSoutheast Location for Azure \
 * **BrazilSouth**: BrazilSouth Location for Azure \
 * **CanadaCentral**: CanadaCentral Location for Azure \
 * **CanadaEast**: CanadaEast Location for Azure \
 * **WestEurope**: WestEurope Location for Azure \
 * **NorthEurope**: NorthEurope Location for Azure \
 * **CentralIndia**: CentralIndia Location for Azure \
 * **SouthIndia**: SouthIndia Location for Azure \
 * **WestIndia**: WestIndia Location for Azure \
 * **JapanEast**: JapanEast Location for Azure \
 * **JapanWest**: JapanWest Location for Azure \
 * **KoreaCentral**: KoreaCentral Location for Azure \
 * **KoreaSouth**: KoreaSouth Location for Azure \
 * **UkWest**: UkWest Location for Azure \
 * **UkSouth**: UkSouth Location for Azure \
 * **NorthCentralUs**: NorthCentralUs Location for Azure \
 * **EastUs**: EastUs Location for Azure \
 * **WestUs2**: WestUs2 Location for Azure \
 * **SouthCentralUs**: SouthCentralUs Location for Azure \
 * **CentralUs**: CentralUs Location for Azure \
 * **EastUs2**: EastUs2 Location for Azure \
 * **WestUs**: WestUs Location for Azure \
 * **WestCentralUs**: WestCentralUs Location for Azure \
 * **GermanyCentral**: GermanyCentral Location for Azure \
 * **GermanyNortheast**: GermanyNortheast Location for Azure \
 * **ChinaNorth**: ChinaNorth Location for Azure \
 * **ChinaEast**: ChinaEast Location for Azure \
 * **USGovArizona**: USGovArizona Location for Azure \
 * **USGovTexas**: USGovTexas Location for Azure \
 * **USGovIowa**: USGovIowa Location for Azure \
 * **USGovVirginia**: USGovVirginia Location for Azure \
 * **USDoDCentral**: USDoDCentral Location for Azure \
 * **USDoDEast**: USDoDEast Location for Azure \
 * **FranceCentral**: FranceCentral Location for Azure \
 * **AustraliaCentral**: AustraliaCentral Location for Azure \
 * **SouthAfricaNorth**: SouthAfricaNorth Location for Azure \
 * **FranceSouth**: FranceSouth Location for Azure \
 * **AustraliaCentral2**: AustraliaCentral2 Location for Azure \
 * **SouthAfricaWest**: SouthAfricaWest Location for Azure \
 * **GermanyNorth**: GermanyNorth Location for Azure \
 * **GermanyWestCentral**: GermanyWestCentral Location for Azure \
 * **NorwayEast**: NorwayEast Location for Azure \
 * **NorwayWest**: NorwayWest Location for Azure \
 * **ChinaEast2**: ChinaEast2 Location for Azure \
 * **ChinaNorth2**: ChinaNorth2 Location for Azure \
 * **SwitzerlandNorth**: SwitzerlandNorth Location for Azure \
 * **SwitzerlandWest**: SwitzerlandWest Location for Azure \
 * **UAENorth**: UAENorth Location for Azure \
 * **UAECentral**: UAECentral Location for Azure \
 * **UsNatEast**: UsNatEast Location for Azure \
 * **UsNatWest**: UsNatWest Location for Azure \
 * **UsSecEast**: UsSecEast Location for Azure \
 * **UsSecCentral**: UsSecCentral Location for Azure \
 * **UsSecWest**: UsSecWest Location for Azure \
 * **SwedenCentral**: SwedenCentral Location for Azure \
 * **QatarCentral**: QatarCentral Location for Azure \
 * **JioIndiaWest**: JioIndiaWest Location for Azure \
 * **ItalyNorth**: ItalyNorth Location for Azure \
 * **PolandCentral**: PolandCentral Location for Azure \
 * **IsraelCentral**: IsraelCentral Location for Azure \
 * **MexicoCentral**: MexicoCentral Location for Azure \
 * **NewZealandNorth**: NewZealandNorth Location for Azure \
 * **SpainCentral**: SpainCentral Location for Azure
 */
export type AzureLocation = string;

/** Azure Security Offering Type */
export enum KnownAzureSecurityOfferingType {
  /** NO - Azure Security Offering Type */
  NO = "NO",
  /** MDC - Azure Security Offering Type */
  MDC = "MDC",
}

/**
 * Azure Security Offering Type \
 * {@link KnownAzureSecurityOfferingType} can be used interchangeably with AzureSecurityOfferingType,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **NO**: NO - Azure Security Offering Type \
 * **MDC**: MDC - Azure Security Offering Type
 */
export type AzureSecurityOfferingType = string;

/** Sql Server License */
export enum KnownSqlServerLicense {
  /** Unknown - Sql Server License */
  Unknown = "Unknown",
  /** Has Sql Server License */
  Yes = "Yes",
  /** No Sql Server License */
  No = "No",
}

/**
 * Sql Server License \
 * {@link KnownSqlServerLicense} can be used interchangeably with SqlServerLicense,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Unknown**: Unknown - Sql Server License \
 * **Yes**: Has Sql Server License \
 * **No**: No Sql Server License
 */
export type SqlServerLicense = string;

/** Assessment details class. */
export interface AssessmentDetails {
  /** Confidence Rating in Percentage. */
  readonly confidenceRatingInPercentage?: number;
  /** Last time when rates were queried. */
  readonly pricesTimestamp?: Date;
  /** Date and Time when assessment was created. */
  readonly createdTimestamp?: Date;
  /** Date and Time when assessment was last updated. */
  readonly updatedTimestamp?: Date;
  /** Whether assessment is in valid state and all machines have been assessed. */
  readonly status?: AssessmentStatus;
}

export function assessmentDetailsSerializer(_item: AssessmentDetails): any {
  return {};
}

export function assessmentDetailsDeserializer(item: any): AssessmentDetails {
  return {
    confidenceRatingInPercentage: item["confidenceRatingInPercentage"],
    pricesTimestamp: !item["pricesTimestamp"]
      ? item["pricesTimestamp"]
      : new Date(item["pricesTimestamp"]),
    createdTimestamp: !item["createdTimestamp"]
      ? item["createdTimestamp"]
      : new Date(item["createdTimestamp"]),
    updatedTimestamp: !item["updatedTimestamp"]
      ? item["updatedTimestamp"]
      : new Date(item["updatedTimestamp"]),
    status: item["status"],
  };
}

/** Assessment Status. */
export enum KnownAssessmentStatus {
  /** Assessment is Created. */
  Created = "Created",
  /** Assessment is Updated. */
  Updated = "Updated",
  /** Assessment is currently running. */
  Running = "Running",
  /** Assessment is Completed or Ready. */
  Completed = "Completed",
  /** Assessment is Failed i.e. it is now invalid. */
  Invalid = "Invalid",
  /** Assessment is Out of Sync. */
  OutOfSync = "OutOfSync",
  /** Assessment is Out Dated. */
  OutDated = "OutDated",
  /** Assessment is Deleted. */
  Deleted = "Deleted",
  /** Assessment has Failed. */
  Failed = "Failed",
}

/**
 * Assessment Status. \
 * {@link KnownAssessmentStatus} can be used interchangeably with AssessmentStatus,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Created**: Assessment is Created. \
 * **Updated**: Assessment is Updated. \
 * **Running**: Assessment is currently running. \
 * **Completed**: Assessment is Completed or Ready. \
 * **Invalid**: Assessment is Failed i.e. it is now invalid. \
 * **OutOfSync**: Assessment is Out of Sync. \
 * **OutDated**: Assessment is Out Dated. \
 * **Deleted**: Assessment is Deleted. \
 * **Failed**: Assessment has Failed.
 */
export type AssessmentStatus = string;

/** The resource model definition for a Azure Resource Manager proxy resource. It will not have tags and a location */
export interface ProxyResource extends Resource {}

export function proxyResourceSerializer(_item: ProxyResource): any {
  return {};
}

export function proxyResourceDeserializer(item: any): ProxyResource {
  return {
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
  };
}

/** Common fields that are returned in the response for all Azure Resource Manager resources */
export interface Resource {
  /** Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName} */
  readonly id?: string;
  /** The name of the resource */
  readonly name?: string;
  /** The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts" */
  readonly type?: string;
  /** Azure Resource Manager metadata containing createdBy and modifiedBy information. */
  readonly systemData?: SystemData;
}

export function resourceSerializer(_item: Resource): any {
  return {};
}

export function resourceDeserializer(item: any): Resource {
  return {
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
  };
}

/** Metadata pertaining to creation and last modification of the resource. */
export interface SystemData {
  /** The identity that created the resource. */
  createdBy?: string;
  /** The type of identity that created the resource. */
  createdByType?: CreatedByType;
  /** The timestamp of resource creation (UTC). */
  createdAt?: Date;
  /** The identity that last modified the resource. */
  lastModifiedBy?: string;
  /** The type of identity that last modified the resource. */
  lastModifiedByType?: CreatedByType;
  /** The timestamp of resource last modification (UTC) */
  lastModifiedAt?: Date;
}

export function systemDataDeserializer(item: any): SystemData {
  return {
    createdBy: item["createdBy"],
    createdByType: item["createdByType"],
    createdAt: !item["createdAt"] ? item["createdAt"] : new Date(item["createdAt"]),
    lastModifiedBy: item["lastModifiedBy"],
    lastModifiedByType: item["lastModifiedByType"],
    lastModifiedAt: !item["lastModifiedAt"]
      ? item["lastModifiedAt"]
      : new Date(item["lastModifiedAt"]),
  };
}

/** The kind of entity that created the resource. */
export enum KnownCreatedByType {
  /** The entity was created by a user. */
  User = "User",
  /** The entity was created by an application. */
  Application = "Application",
  /** The entity was created by a managed identity. */
  ManagedIdentity = "ManagedIdentity",
  /** The entity was created by a key. */
  Key = "Key",
}

/**
 * The kind of entity that created the resource. \
 * {@link KnownCreatedByType} can be used interchangeably with CreatedByType,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **User**: The entity was created by a user. \
 * **Application**: The entity was created by an application. \
 * **ManagedIdentity**: The entity was created by a managed identity. \
 * **Key**: The entity was created by a key.
 */
export type CreatedByType = string;

/** Common error response for all Azure Resource Manager APIs to return error details for failed operations. */
export interface ErrorResponse {
  /** The error object. */
  error?: ErrorDetail;
}

export function errorResponseDeserializer(item: any): ErrorResponse {
  return {
    error: !item["error"] ? item["error"] : errorDetailDeserializer(item["error"]),
  };
}

/** The error detail. */
export interface ErrorDetail {
  /** The error code. */
  readonly code?: string;
  /** The error message. */
  readonly message?: string;
  /** The error target. */
  readonly target?: string;
  /** The error details. */
  readonly details?: ErrorDetail[];
  /** The error additional info. */
  readonly additionalInfo?: ErrorAdditionalInfo[];
}

export function errorDetailDeserializer(item: any): ErrorDetail {
  return {
    code: item["code"],
    message: item["message"],
    target: item["target"],
    details: !item["details"] ? item["details"] : errorDetailArrayDeserializer(item["details"]),
    additionalInfo: !item["additionalInfo"]
      ? item["additionalInfo"]
      : errorAdditionalInfoArrayDeserializer(item["additionalInfo"]),
  };
}

export function errorDetailArrayDeserializer(result: Array<ErrorDetail>): any[] {
  return result.map((item) => {
    return errorDetailDeserializer(item);
  });
}

export function errorAdditionalInfoArrayDeserializer(result: Array<ErrorAdditionalInfo>): any[] {
  return result.map((item) => {
    return errorAdditionalInfoDeserializer(item);
  });
}

/** The resource management error additional info. */
export interface ErrorAdditionalInfo {
  /** The additional info type. */
  readonly type?: string;
  /** The additional info. */
  readonly info?: any;
}

export function errorAdditionalInfoDeserializer(item: any): ErrorAdditionalInfo {
  return {
    type: item["type"],
    info: item["info"],
  };
}

/** The response of a SqlAssessmentV3 list operation. */
export interface _SqlAssessmentV3ListResult {
  /** The SqlAssessmentV3 items on this page */
  value: SqlAssessmentV3[];
  /** The link to the next page of items */
  nextLink?: string;
}

export function _sqlAssessmentV3ListResultDeserializer(item: any): _SqlAssessmentV3ListResult {
  return {
    value: sqlAssessmentV3ArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function sqlAssessmentV3ArraySerializer(result: Array<SqlAssessmentV3>): any[] {
  return result.map((item) => {
    return sqlAssessmentV3Serializer(item);
  });
}

export function sqlAssessmentV3ArrayDeserializer(result: Array<SqlAssessmentV3>): any[] {
  return result.map((item) => {
    return sqlAssessmentV3Deserializer(item);
  });
}

/** model interface _DownloadUrlRequest */
export interface _DownloadUrlRequest {}

export function _downloadUrlRequestSerializer(_item: _DownloadUrlRequest): any {
  return {};
}

/** Data model of Download URL for assessment report. */
export interface DownloadUrl {
  /** Hyperlink to download report. */
  readonly assessmentReportUrl: string;
  /** Expiry date of download url. */
  readonly expirationTime: Date;
}

export function downloadUrlDeserializer(item: any): DownloadUrl {
  return {
    assessmentReportUrl: item["assessmentReportUrl"],
    expirationTime: new Date(item["expirationTime"]),
  };
}

/** SQL Assessment REST resource. */
export interface AssessedSqlMachineV3 extends ProxyResource {
  /** The resource-specific properties for this resource. */
  properties?: AssessedSqlMachineV3Properties;
}

export function assessedSqlMachineV3Deserializer(item: any): AssessedSqlMachineV3 {
  return {
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
    properties: !item["properties"]
      ? item["properties"]
      : assessedSqlMachineV3PropertiesDeserializer(item["properties"]),
  };
}

/** Assessed SQL machine properties. */
export interface AssessedSqlMachineV3Properties {
  /** The workload type */
  readonly workloadType?: MigrateWorkloadType;
  /** The linkages list. */
  readonly linkages?: Linkages[];
  /** The recommendation list. */
  readonly recommendations?: SqlMachineRecommendations[];
  /** The sql instance extended details. */
  readonly extendedDetails?: SqlMachineExtendedDetails;
  /** Assessed machine type. */
  readonly assessedMachineType?: AssessedMachineType;
  /** When was machine first created. */
  readonly createdTimestamp?: Date;
  /** When was machine last updated. */
  readonly updatedTimestamp?: Date;
}

export function assessedSqlMachineV3PropertiesDeserializer(
  item: any,
): AssessedSqlMachineV3Properties {
  return {
    workloadType: item["workloadType"],
    linkages: !item["linkages"] ? item["linkages"] : linkagesArrayDeserializer(item["linkages"]),
    recommendations: !item["recommendations"]
      ? item["recommendations"]
      : sqlMachineRecommendationsArrayDeserializer(item["recommendations"]),
    extendedDetails: !item["extendedDetails"]
      ? item["extendedDetails"]
      : sqlMachineExtendedDetailsDeserializer(item["extendedDetails"]),
    assessedMachineType: item["assessedMachineType"],
    createdTimestamp: !item["createdTimestamp"]
      ? item["createdTimestamp"]
      : new Date(item["createdTimestamp"]),
    updatedTimestamp: !item["updatedTimestamp"]
      ? item["updatedTimestamp"]
      : new Date(item["updatedTimestamp"]),
  };
}

/** Migration Workload type */
export enum KnownMigrateWorkloadType {
  /** Unknown - Migration Workload type */
  Unknown = "Unknown",
  /** Machine - Migration Workload type */
  Machine = "Machine",
  /** Server - Migration Workload type */
  Server = "Server",
  /** Instance - Migration Workload type */
  Instance = "Instance",
  /** WebServer - Migration Workload type */
  WebServer = "WebServer",
  /** WebApplication - Migration Workload type */
  WebApplication = "WebApplication",
  /** Database - Migration Workload type */
  Database = "Database",
  /** Host - Migration Workload type */
  Host = "Host",
  /** ManagementServer - Migration Workload type */
  ManagementServer = "ManagementServer",
}

/**
 * Migration Workload type \
 * {@link KnownMigrateWorkloadType} can be used interchangeably with MigrateWorkloadType,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Unknown**: Unknown - Migration Workload type \
 * **Machine**: Machine - Migration Workload type \
 * **Server**: Server - Migration Workload type \
 * **Instance**: Instance - Migration Workload type \
 * **WebServer**: WebServer - Migration Workload type \
 * **WebApplication**: WebApplication - Migration Workload type \
 * **Database**: Database - Migration Workload type \
 * **Host**: Host - Migration Workload type \
 * **ManagementServer**: ManagementServer - Migration Workload type
 */
export type MigrateWorkloadType = string;

export function linkagesArrayDeserializer(result: Array<Linkages>): any[] {
  return result.map((item) => {
    return linkagesDeserializer(item);
  });
}

/** Linkages details */
export interface Linkages {
  /** The workload name */
  readonly workloadName?: string;
  /** The linkage type. */
  readonly linkageType?: LinkageType;
  /** The linkage kind. */
  readonly kind?: LinkageKind;
  /** The arm id. */
  readonly armId?: string;
}

export function linkagesDeserializer(item: any): Linkages {
  return {
    workloadName: item["workloadName"],
    linkageType: item["linkageType"],
    kind: item["kind"],
    armId: item["armId"],
  };
}

/** Linkage type */
export enum KnownLinkageType {
  /** Parent - Linkage type */
  Parent = "Parent",
  /** Source - Linkage type */
  Source = "Source",
}

/**
 * Linkage type \
 * {@link KnownLinkageType} can be used interchangeably with LinkageType,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Parent**: Parent - Linkage type \
 * **Source**: Source - Linkage type
 */
export type LinkageType = string;

/** Linkage kind */
export enum KnownLinkageKind {
  /** Unknown - Linkage kind */
  Unknown = "Unknown",
  /** Machine - Linkage kind */
  Machine = "Machine",
  /** Server - Linkage kind */
  Server = "Server",
  /** Instance - Linkage kind */
  Instance = "Instance",
  /** WebServer - Linkage kind */
  WebServer = "WebServer",
  /** WebApplication - Linkage kind */
  WebApplication = "WebApplication",
  /** Database - Linkage kind */
  Database = "Database",
}

/**
 * Linkage kind \
 * {@link KnownLinkageKind} can be used interchangeably with LinkageKind,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Unknown**: Unknown - Linkage kind \
 * **Machine**: Machine - Linkage kind \
 * **Server**: Server - Linkage kind \
 * **Instance**: Instance - Linkage kind \
 * **WebServer**: WebServer - Linkage kind \
 * **WebApplication**: WebApplication - Linkage kind \
 * **Database**: Database - Linkage kind
 */
export type LinkageKind = string;

export function sqlMachineRecommendationsArrayDeserializer(
  result: Array<SqlMachineRecommendations>,
): any[] {
  return result.map((item) => {
    return sqlMachineRecommendationsDeserializer(item);
  });
}

/** Recommendations for assessed sql entities. */
export interface SqlMachineRecommendations {
  /** The configuration data. */
  readonly configuration?: Configuration;
  /** The recommended details. */
  readonly recommendedFor?: RecommendedFor;
  /** The migration Platform. */
  readonly migrationPlatform?: MigrationPlatform;
  /** The confidence score. */
  readonly confidenceScore?: number;
  /** The migration suitability. */
  readonly migrationSuitability?: MigrationSuitability;
  /** The security suitability. */
  readonly securitySuitability?: SecuritySuitability;
  /** The total cost details. */
  readonly totalCost?: CostDetailsCommon[];
  /** The total cost details. */
  readonly totalSavings?: SavingsDetailsCommon[];
  /** The migration issues list. */
  readonly migrationIssues?: MigrationIssues[];
  /** The Skus list. */
  readonly skus?: SkusMigrationSuitability[];
  /** Gets the list of migration guidelines applicable to this target. */
  readonly migrationGuidelines?: SqlMigrationGuideline[];
}

export function sqlMachineRecommendationsDeserializer(item: any): SqlMachineRecommendations {
  return {
    configuration: !item["configuration"]
      ? item["configuration"]
      : configurationDeserializer(item["configuration"]),
    recommendedFor: !item["recommendedFor"]
      ? item["recommendedFor"]
      : recommendedForDeserializer(item["recommendedFor"]),
    migrationPlatform: item["migrationPlatform"],
    confidenceScore: item["confidenceScore"],
    migrationSuitability: !item["migrationSuitability"]
      ? item["migrationSuitability"]
      : migrationSuitabilityDeserializer(item["migrationSuitability"]),
    securitySuitability: !item["securitySuitability"]
      ? item["securitySuitability"]
      : securitySuitabilityDeserializer(item["securitySuitability"]),
    totalCost: !item["totalCost"]
      ? item["totalCost"]
      : costDetailsCommonArrayDeserializer(item["totalCost"]),
    totalSavings: !item["totalSavings"]
      ? item["totalSavings"]
      : savingsDetailsCommonArrayDeserializer(item["totalSavings"]),
    migrationIssues: !item["migrationIssues"]
      ? item["migrationIssues"]
      : migrationIssuesArrayDeserializer(item["migrationIssues"]),
    skus: !item["skus"] ? item["skus"] : skusMigrationSuitabilityArrayDeserializer(item["skus"]),
    migrationGuidelines: !item["migrationGuidelines"]
      ? item["migrationGuidelines"]
      : sqlMigrationGuidelineArrayDeserializer(item["migrationGuidelines"]),
  };
}

/** Configuration details. */
export interface Configuration {
  /** The azure target. */
  readonly azureTarget?: AzureTarget;
  /** The azure target. */
  readonly sizingCriterion?: AssessmentSizingCriterion;
}

export function configurationDeserializer(item: any): Configuration {
  return {
    azureTarget: item["azureTarget"],
    sizingCriterion: item["sizingCriterion"],
  };
}

/** The recommended details. */
export interface RecommendedFor {
  /** The list of strategy type. */
  readonly strategies?: StrategyType[];
}

export function recommendedForDeserializer(item: any): RecommendedFor {
  return {
    strategies: !item["strategies"]
      ? item["strategies"]
      : item["strategies"].map((p: any) => {
          return p;
        }),
  };
}

/** Strategy type */
export enum KnownStrategyType {
  /** PaaSPreferred - Strategy type */
  PaaSPreferred = "PaaSPreferred",
  /** CostOptimized - Strategy type */
  CostOptimized = "CostOptimized",
  /** EffortOptimized - Strategy type */
  EffortOptimized = "EffortOptimized",
}

/**
 * Strategy type \
 * {@link KnownStrategyType} can be used interchangeably with StrategyType,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **PaaSPreferred**: PaaSPreferred - Strategy type \
 * **CostOptimized**: CostOptimized - Strategy type \
 * **EffortOptimized**: EffortOptimized - Strategy type
 */
export type StrategyType = string;

/** Migration Platform */
export enum KnownMigrationPlatform {
  /** Unknown - Migration Platform */
  Unknown = "Unknown",
  /** PaaS - Migration Platform */
  PaaS = "PaaS",
  /** IaaS - Migration Platform */
  IaaS = "IaaS",
  /** SaaS - Migration Platform */
  SaaS = "SaaS",
}

/**
 * Migration Platform \
 * {@link KnownMigrationPlatform} can be used interchangeably with MigrationPlatform,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Unknown**: Unknown - Migration Platform \
 * **PaaS**: PaaS - Migration Platform \
 * **IaaS**: IaaS - Migration Platform \
 * **SaaS**: SaaS - Migration Platform
 */
export type MigrationPlatform = string;

/** The migration suitability. */
export interface MigrationSuitability {
  /** The migration suitability. */
  readonly readiness?: CloudSuitabilityCommon;
}

export function migrationSuitabilityDeserializer(item: any): MigrationSuitability {
  return {
    readiness: item["readiness"],
  };
}

/** Cloud Suitability Common */
export enum KnownCloudSuitabilityCommon {
  /** Unknown - Cloud Suitability Common */
  Unknown = "Unknown",
  /** NotSuitable - Cloud Suitability Common */
  NotSuitable = "NotSuitable",
  /** Suitable - Cloud Suitability Common */
  Suitable = "Suitable",
  /** ConditionallySuitable - Cloud Suitability Common */
  ConditionallySuitable = "ConditionallySuitable",
  /** ReadinessUnknown - Cloud Suitability Common */
  ReadinessUnknown = "ReadinessUnknown",
  /** SuitableWithWarnings - Cloud Suitability Common */
  SuitableWithWarnings = "SuitableWithWarnings",
}

/**
 * Cloud Suitability Common \
 * {@link KnownCloudSuitabilityCommon} can be used interchangeably with CloudSuitabilityCommon,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Unknown**: Unknown - Cloud Suitability Common \
 * **NotSuitable**: NotSuitable - Cloud Suitability Common \
 * **Suitable**: Suitable - Cloud Suitability Common \
 * **ConditionallySuitable**: ConditionallySuitable - Cloud Suitability Common \
 * **ReadinessUnknown**: ReadinessUnknown - Cloud Suitability Common \
 * **SuitableWithWarnings**: SuitableWithWarnings - Cloud Suitability Common
 */
export type CloudSuitabilityCommon = string;

/** The security suitability. */
export interface SecuritySuitability {
  /** The security suitability. */
  readonly readiness?: CloudSuitabilityCommon;
}

export function securitySuitabilityDeserializer(item: any): SecuritySuitability {
  return {
    readiness: item["readiness"],
  };
}

export function costDetailsCommonArrayDeserializer(result: Array<CostDetailsCommon>): any[] {
  return result.map((item) => {
    return costDetailsCommonDeserializer(item);
  });
}

/** The cost details. */
export interface CostDetailsCommon {
  /** The savings options. */
  readonly savingOptions?: SavingsOptions;
  /** The sku cost details per azure offer type. */
  readonly costDetail?: NameValuePairCostType[];
}

export function costDetailsCommonDeserializer(item: any): CostDetailsCommon {
  return {
    savingOptions: item["savingOptions"],
    costDetail: !item["costDetail"]
      ? item["costDetail"]
      : nameValuePairCostTypeArrayDeserializer(item["costDetail"]),
  };
}

export function nameValuePairCostTypeArrayDeserializer(
  result: Array<NameValuePairCostType>,
): any[] {
  return result.map((item) => {
    return nameValuePairCostTypeDeserializer(item);
  });
}

/** The generic name value pair. */
export interface NameValuePairCostType {
  /** The name. */
  readonly name?: CostType;
  /** The value. */
  readonly value?: number;
}

export function nameValuePairCostTypeDeserializer(item: any): NameValuePairCostType {
  return {
    name: item["name"],
    value: item["value"],
  };
}

/** Cost type */
export enum KnownCostType {
  /** MonthlyStorageCost - Cost type */
  MonthlyStorageCost = "MonthlyStorageCost",
  /** MonthlyComputeCost - Cost type */
  MonthlyComputeCost = "MonthlyComputeCost",
  /** MonthlyLicensingCost - Cost type */
  MonthlyLicensingCost = "MonthlyLicensingCost",
  /** MonthlySecurityCost - Cost type */
  MonthlySecurityCost = "MonthlySecurityCost",
  /** MonthlyManagementCost - Cost type */
  MonthlyManagementCost = "MonthlyManagementCost",
  /** MonitoringService - Cost type */
  MonitoringService = "MonitoringService",
  /** DataProtectionService - Cost type */
  DataProtectionService = "DataProtectionService",
  /** PatchingService - Cost type */
  PatchingService = "PatchingService",
  /** MonthlyAzureHybridCost - Cost type */
  MonthlyAzureHybridCost = "MonthlyAzureHybridCost",
  /** MonthlyPremiumV2StorageCost - Cost type */
  MonthlyPremiumV2StorageCost = "MonthlyPremiumV2StorageCost",
  /** MonthlyLinuxAzureHybridCost - Cost type */
  MonthlyLinuxAzureHybridCost = "MonthlyLinuxAzureHybridCost",
  /** MonthlyUltraStorageCost - Cost type */
  MonthlyUltraStorageCost = "MonthlyUltraStorageCost",
  /** MonthlyStandardSsdStorageCost - Cost type */
  MonthlyStandardSsdStorageCost = "MonthlyStandardSsdStorageCost",
  /** MonthlyBandwidthCost - Cost type */
  MonthlyBandwidthCost = "MonthlyBandwidthCost",
  /** MonthlyPremiumStorageCost - Cost type */
  MonthlyPremiumStorageCost = "MonthlyPremiumStorageCost",
  /** MonthlyUltraDiskCost - Cost type */
  MonthlyUltraDiskCost = "MonthlyUltraDiskCost",
  /** MonthlyStandardHddStorageCost - Cost type */
  MonthlyStandardHddStorageCost = "MonthlyStandardHddStorageCost",
  /** MonthlyAvsExternalStorageCost - Cost type */
  MonthlyAvsExternalStorageCost = "MonthlyAvsExternalStorageCost",
  /** MonthlyAvsNetworkCost - Cost type */
  MonthlyAvsNetworkCost = "MonthlyAvsNetworkCost",
  /** MonthlyAvsNodeCost - Cost type */
  MonthlyAvsNodeCost = "MonthlyAvsNodeCost",
  /** TotalMonthlyCost - Cost type */
  TotalMonthlyCost = "TotalMonthlyCost",
}

/**
 * Cost type \
 * {@link KnownCostType} can be used interchangeably with CostType,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **MonthlyStorageCost**: MonthlyStorageCost - Cost type \
 * **MonthlyComputeCost**: MonthlyComputeCost - Cost type \
 * **MonthlyLicensingCost**: MonthlyLicensingCost - Cost type \
 * **MonthlySecurityCost**: MonthlySecurityCost - Cost type \
 * **MonthlyManagementCost**: MonthlyManagementCost - Cost type \
 * **MonitoringService**: MonitoringService - Cost type \
 * **DataProtectionService**: DataProtectionService - Cost type \
 * **PatchingService**: PatchingService - Cost type \
 * **MonthlyAzureHybridCost**: MonthlyAzureHybridCost - Cost type \
 * **MonthlyPremiumV2StorageCost**: MonthlyPremiumV2StorageCost - Cost type \
 * **MonthlyLinuxAzureHybridCost**: MonthlyLinuxAzureHybridCost - Cost type \
 * **MonthlyUltraStorageCost**: MonthlyUltraStorageCost - Cost type \
 * **MonthlyStandardSsdStorageCost**: MonthlyStandardSsdStorageCost - Cost type \
 * **MonthlyBandwidthCost**: MonthlyBandwidthCost - Cost type \
 * **MonthlyPremiumStorageCost**: MonthlyPremiumStorageCost - Cost type \
 * **MonthlyUltraDiskCost**: MonthlyUltraDiskCost - Cost type \
 * **MonthlyStandardHddStorageCost**: MonthlyStandardHddStorageCost - Cost type \
 * **MonthlyAvsExternalStorageCost**: MonthlyAvsExternalStorageCost - Cost type \
 * **MonthlyAvsNetworkCost**: MonthlyAvsNetworkCost - Cost type \
 * **MonthlyAvsNodeCost**: MonthlyAvsNodeCost - Cost type \
 * **TotalMonthlyCost**: TotalMonthlyCost - Cost type
 */
export type CostType = string;

export function savingsDetailsCommonArrayDeserializer(result: Array<SavingsDetailsCommon>): any[] {
  return result.map((item) => {
    return savingsDetailsCommonDeserializer(item);
  });
}

/** The savings details. */
export interface SavingsDetailsCommon {
  /** The savings options. */
  readonly savingOptions?: SavingsOptions;
  /** The sku cost details per azure offer type. */
  readonly savingsDetail?: NameValuePairSavingsType[];
}

export function savingsDetailsCommonDeserializer(item: any): SavingsDetailsCommon {
  return {
    savingOptions: item["savingOptions"],
    savingsDetail: !item["savingsDetail"]
      ? item["savingsDetail"]
      : nameValuePairSavingsTypeArrayDeserializer(item["savingsDetail"]),
  };
}

export function nameValuePairSavingsTypeArrayDeserializer(
  result: Array<NameValuePairSavingsType>,
): any[] {
  return result.map((item) => {
    return nameValuePairSavingsTypeDeserializer(item);
  });
}

/** The generic name value pair. */
export interface NameValuePairSavingsType {
  /** The name. */
  readonly name?: SavingsType;
  /** The value. */
  readonly value?: number;
}

export function nameValuePairSavingsTypeDeserializer(item: any): NameValuePairSavingsType {
  return {
    name: item["name"],
    value: item["value"],
  };
}

/** Savings type */
export enum KnownSavingsType {
  /** MonthlyAzureHybridCostSavings - Savings type */
  MonthlyAzureHybridCostSavings = "MonthlyAzureHybridCostSavings",
  /** MonthlyLinuxAzureHybridCostSavings - Savings type */
  MonthlyLinuxAzureHybridCostSavings = "MonthlyLinuxAzureHybridCostSavings",
  /** MonthlyAhubSqlCostSavings - Savings type */
  MonthlyAhubSqlCostSavings = "MonthlyAhubSqlCostSavings",
  /** MonthlyVcfByolCostDifference - Savings type */
  MonthlyVcfByolCostDifference = "MonthlyVcfByolCostDifference",
}

/**
 * Savings type \
 * {@link KnownSavingsType} can be used interchangeably with SavingsType,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **MonthlyAzureHybridCostSavings**: MonthlyAzureHybridCostSavings - Savings type \
 * **MonthlyLinuxAzureHybridCostSavings**: MonthlyLinuxAzureHybridCostSavings - Savings type \
 * **MonthlyAhubSqlCostSavings**: MonthlyAhubSqlCostSavings - Savings type \
 * **MonthlyVcfByolCostDifference**: MonthlyVcfByolCostDifference - Savings type
 */
export type SavingsType = string;

export function migrationIssuesArrayDeserializer(result: Array<MigrationIssues>): any[] {
  return result.map((item) => {
    return migrationIssuesDeserializer(item);
  });
}

/** Migration issues. */
export interface MigrationIssues {
  /** The issue id. */
  readonly issueCode?: string;
  /** The issue category. */
  readonly issueCategory?: MigrationIssuesCategory;
  /** The issue description. */
  readonly issueDescription?: string;
  /** The possible causes. */
  readonly possibleCause?: string;
  /** The recommended action. */
  readonly recommendedActions?: string[];
  /** The more information list. */
  readonly moreInformation?: MoreInformation[];
}

export function migrationIssuesDeserializer(item: any): MigrationIssues {
  return {
    issueCode: item["issueCode"],
    issueCategory: item["issueCategory"],
    issueDescription: item["issueDescription"],
    possibleCause: item["possibleCause"],
    recommendedActions: !item["recommendedActions"]
      ? item["recommendedActions"]
      : item["recommendedActions"].map((p: any) => {
          return p;
        }),
    moreInformation: !item["moreInformation"]
      ? item["moreInformation"]
      : moreInformationArrayDeserializer(item["moreInformation"]),
  };
}

/** Migration Issues Category */
export enum KnownMigrationIssuesCategory {
  /** Issue - Migration Issues Category */
  Issue = "Issue",
  /** Warning - Migration Issues Category */
  Warning = "Warning",
  /** Internal - Migration Issues Category */
  Internal = "Internal",
}

/**
 * Migration Issues Category \
 * {@link KnownMigrationIssuesCategory} can be used interchangeably with MigrationIssuesCategory,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Issue**: Issue - Migration Issues Category \
 * **Warning**: Warning - Migration Issues Category \
 * **Internal**: Internal - Migration Issues Category
 */
export type MigrationIssuesCategory = string;

export function moreInformationArrayDeserializer(result: Array<MoreInformation>): any[] {
  return result.map((item) => {
    return moreInformationDeserializer(item);
  });
}

/** More information details. */
export interface MoreInformation {
  /** The title of the information. */
  readonly title: string;
  /** The URL of the information. */
  readonly url: string;
}

export function moreInformationDeserializer(item: any): MoreInformation {
  return {
    title: item["title"],
    url: item["url"],
  };
}

export function skusMigrationSuitabilityArrayDeserializer(
  result: Array<SkusMigrationSuitability>,
): any[] {
  return result.map((item) => {
    return skusMigrationSuitabilityDeserializer(item);
  });
}

/** Skus details. */
export interface SkusMigrationSuitability {
  /** The Sku kind. */
  readonly kind?: SkuKind;
  /** The resource uri. */
  readonly resourceUri?: string;
  /** The sku name. */
  readonly displayName?: string;
  /** The sku id. */
  readonly id?: string;
  /** The sku type. */
  readonly type?: SkuType;
  /** The source name. */
  readonly sources?: SourceRecommendationMigrationSuitability[];
  /** The sku details. */
  readonly details?: SkuDetails;
}

export function skusMigrationSuitabilityDeserializer(item: any): SkusMigrationSuitability {
  return {
    kind: item["kind"],
    resourceUri: item["resourceUri"],
    displayName: item["displayName"],
    id: item["id"],
    type: item["type"],
    sources: !item["sources"]
      ? item["sources"]
      : sourceRecommendationMigrationSuitabilityArrayDeserializer(item["sources"]),
    details: !item["details"] ? item["details"] : skuDetailsDeserializer(item["details"]),
  };
}

/** Sku Kind */
export enum KnownSkuKind {
  /** Endpoint - Sku Kind */
  Endpoint = "Endpoint",
  /** Details - Sku Kind */
  Details = "Details",
}

/**
 * Sku Kind \
 * {@link KnownSkuKind} can be used interchangeably with SkuKind,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Endpoint**: Endpoint - Sku Kind \
 * **Details**: Details - Sku Kind
 */
export type SkuKind = string;

/** Sku type */
export enum KnownSkuType {
  /** Unknown - Sku type */
  Unknown = "Unknown",
  /** Compute - Sku type */
  Compute = "Compute",
  /** Storage - Sku type */
  Storage = "Storage",
  /** Network - Sku type */
  Network = "Network",
  /** AppServicePlan - Sku type */
  AppServicePlan = "AppServicePlan",
  /** AzureSpringApps - Sku type */
  AzureSpringApps = "AzureSpringApps",
}

/**
 * Sku type \
 * {@link KnownSkuType} can be used interchangeably with SkuType,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Unknown**: Unknown - Sku type \
 * **Compute**: Compute - Sku type \
 * **Storage**: Storage - Sku type \
 * **Network**: Network - Sku type \
 * **AppServicePlan**: AppServicePlan - Sku type \
 * **AzureSpringApps**: AzureSpringApps - Sku type
 */
export type SkuType = string;

export function sourceRecommendationMigrationSuitabilityArrayDeserializer(
  result: Array<SourceRecommendationMigrationSuitability>,
): any[] {
  return result.map((item) => {
    return sourceRecommendationMigrationSuitabilityDeserializer(item);
  });
}

/** Source recommendation details. */
export interface SourceRecommendationMigrationSuitability {
  /** The sku name. */
  readonly name?: string;
  /** The sku type. */
  readonly migrationSuitability?: MigrationSuitability;
}

export function sourceRecommendationMigrationSuitabilityDeserializer(
  item: any,
): SourceRecommendationMigrationSuitability {
  return {
    name: item["name"],
    migrationSuitability: !item["migrationSuitability"]
      ? item["migrationSuitability"]
      : migrationSuitabilityDeserializer(item["migrationSuitability"]),
  };
}

/** Sku details. */
export interface SkuDetails {
  /** The sku type. */
  readonly skuType?: SkuType;
  /** The sku name. */
  readonly skuName?: string;
  /** The capabilities. */
  readonly capabilities?: NameValuePair[];
  /** The sku cost details. */
  readonly totalCost?: CostDetailsCommon[];
  /** The sku savings details. */
  readonly totalSavings?: SavingsDetailsCommon[];
}

export function skuDetailsDeserializer(item: any): SkuDetails {
  return {
    skuType: item["skuType"],
    skuName: item["skuName"],
    capabilities: !item["capabilities"]
      ? item["capabilities"]
      : nameValuePairArrayDeserializer(item["capabilities"]),
    totalCost: !item["totalCost"]
      ? item["totalCost"]
      : costDetailsCommonArrayDeserializer(item["totalCost"]),
    totalSavings: !item["totalSavings"]
      ? item["totalSavings"]
      : savingsDetailsCommonArrayDeserializer(item["totalSavings"]),
  };
}

export function nameValuePairArrayDeserializer(result: Array<NameValuePair>): any[] {
  return result.map((item) => {
    return nameValuePairDeserializer(item);
  });
}

/** The generic name value pair. */
export interface NameValuePair {
  /** The name. */
  readonly name?: string;
  /** The value. */
  readonly value?: string;
}

export function nameValuePairDeserializer(item: any): NameValuePair {
  return {
    name: item["name"],
    value: item["value"],
  };
}

export function sqlMigrationGuidelineArrayDeserializer(
  result: Array<SqlMigrationGuideline>,
): any[] {
  return result.map((item) => {
    return sqlMigrationGuidelineDeserializer(item);
  });
}

/** Sql Migration Guideline. */
export interface SqlMigrationGuideline {
  /** Gets the guideline id. */
  guidelineId?: string;
  /** Gets the migration guideline category. */
  migrationGuidelineCategory?: SqlMigrationGuidelineCategory;
  /** Gets the migration guideline context. */
  readonly migrationGuidelineContext?: MigrationGuidelineContext[];
}

export function sqlMigrationGuidelineDeserializer(item: any): SqlMigrationGuideline {
  return {
    guidelineId: item["guidelineId"],
    migrationGuidelineCategory: item["migrationGuidelineCategory"],
    migrationGuidelineContext: !item["migrationGuidelineContext"]
      ? item["migrationGuidelineContext"]
      : migrationGuidelineContextArrayDeserializer(item["migrationGuidelineContext"]),
  };
}

/** Sql Migration Guideline Category */
export enum KnownSqlMigrationGuidelineCategory {
  /** Unknown - Sql Migration Guideline Category */
  Unknown = "Unknown",
  /** General - Sql Migration Guideline Category */
  General = "General",
  /** FailoverCluterInstanceGuideLine - Sql Migration Guideline Category */
  FailoverCluterInstanceGuideLine = "FailoverCluterInstanceGuideLine",
  /** AvailabilityGroupGuideline - Sql Migration Guideline Category */
  AvailabilityGroupGuideline = "AvailabilityGroupGuideline",
}

/**
 * Sql Migration Guideline Category \
 * {@link KnownSqlMigrationGuidelineCategory} can be used interchangeably with SqlMigrationGuidelineCategory,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Unknown**: Unknown - Sql Migration Guideline Category \
 * **General**: General - Sql Migration Guideline Category \
 * **FailoverCluterInstanceGuideLine**: FailoverCluterInstanceGuideLine - Sql Migration Guideline Category \
 * **AvailabilityGroupGuideline**: AvailabilityGroupGuideline - Sql Migration Guideline Category
 */
export type SqlMigrationGuidelineCategory = string;

export function migrationGuidelineContextArrayDeserializer(
  result: Array<MigrationGuidelineContext>,
): any[] {
  return result.map((item) => {
    return migrationGuidelineContextDeserializer(item);
  });
}

/** Migration Guideline Context. */
export interface MigrationGuidelineContext {
  /** Gets the reasoning context key. */
  contextKey?: string;
  /** Gets the reasoning context value. */
  contextValue?: string;
}

export function migrationGuidelineContextDeserializer(item: any): MigrationGuidelineContext {
  return {
    contextKey: item["contextKey"],
    contextValue: item["contextValue"],
  };
}

/** The sql machine extended details. */
export interface SqlMachineExtendedDetails {
  /** Display Name of the Machine. */
  readonly displayName?: string;
  /** Gets or sets the BIOS GUID for the machine. */
  readonly biosGuid?: string;
  /** Gets or sets the FQDN for the machine. */
  readonly fqdn?: string;
  /** Gets the product support status related details. */
  readonly productSupportStatus?: ProductSupportStatus;
  /** Gets the list of data disks that were assessed as part of this assessment. */
  readonly disks?: AssessedSqlDiskDataV3[];
  /** Gets the list of network adapters that were assessed as part of this assessment. */
  readonly networkAdapters?: AssessedSqlNetworkAdaptersV3[];
  /** Boot type of machine discovered in private data center. */
  readonly bootType?: MachineBootType;
  /** Operating system as reported by datacenter management solution. */
  readonly operatingSystemType?: string;
  /** Operating system as reported by datacenter management solution. */
  readonly operatingSystemName?: string;
  /** Operating system version as reported by datacenter management solution. */
  readonly operatingSystemVersion?: string;
  /** Operating system architecture as reported by datacenter management solution. */
  readonly operatingSystemArchitecture?: GuestOperatingSystemArchitecture;
  /** Description for the machine. */
  readonly description?: string;
  /** Megabytes of memory found allocated for the machine in private data center. */
  readonly megabytesOfMemory?: number;
  /** Number of CPU cores found on the machine. */
  readonly numberOfCores?: number;
  /**
   * Percentile of Percentage of Cores Utilized noted during time period T.
   *
   * Here N and T are settings on Assessment.
   */
  readonly percentageCoresUtilization?: number;
  /**
   * Percentile of Percentage of Memory Utilized noted during time period T.
   *
   *     Here N and T are settings on Assessment.
   */
  readonly percentageMemoryUtilization?: number;
}

export function sqlMachineExtendedDetailsDeserializer(item: any): SqlMachineExtendedDetails {
  return {
    displayName: item["displayName"],
    biosGuid: item["biosGuid"],
    fqdn: item["fqdn"],
    productSupportStatus: !item["productSupportStatus"]
      ? item["productSupportStatus"]
      : productSupportStatusDeserializer(item["productSupportStatus"]),
    disks: !item["disks"] ? item["disks"] : assessedSqlDiskDataV3ArrayDeserializer(item["disks"]),
    networkAdapters: !item["networkAdapters"]
      ? item["networkAdapters"]
      : assessedSqlNetworkAdaptersV3ArrayDeserializer(item["networkAdapters"]),
    bootType: item["bootType"],
    operatingSystemType: item["operatingSystemType"],
    operatingSystemName: item["operatingSystemName"],
    operatingSystemVersion: item["operatingSystemVersion"],
    operatingSystemArchitecture: item["operatingSystemArchitecture"],
    description: item["description"],
    megabytesOfMemory: item["megabytesOfMemory"],
    numberOfCores: item["numberOfCores"],
    percentageCoresUtilization: item["percentageCoresUtilization"],
    percentageMemoryUtilization: item["percentageMemoryUtilization"],
  };
}

/** Class to represent the Product Support Status. */
export interface ProductSupportStatus {
  /** Gets or sets current version of ServicePack. */
  readonly currentVersion?: string;
  /** Gets or sets ServicePack of the product. */
  readonly servicePackStatus?: string;
  /** Gets or sets the Extended Security Update ESU status. */
  readonly esuStatus?: string;
  /** Gets or sets the support status of the product. */
  readonly supportStatus?: string;
  /** Gets or sets the ETA. */
  readonly eta?: number;
  /** Gets or sets the current ESU support year. */
  readonly currentEsuYear?: string;
  /** Gets or sets the main stream end date of the product. */
  readonly mainstreamEndDate?: Date;
  /** Gets or sets the extended support end date of the product. */
  readonly extendedSupportEndDate?: Date;
  /** Gets or sets the extended security update year 1 end date of the product. */
  readonly extendedSecurityUpdateYear1EndDate?: Date;
  /** Gets or sets the extended security update year 2 end date of the product. */
  readonly extendedSecurityUpdateYear2EndDate?: Date;
  /** Gets or sets the extended security update year 3 end date of the product. */
  readonly extendedSecurityUpdateYear3EndDate?: Date;
}

export function productSupportStatusDeserializer(item: any): ProductSupportStatus {
  return {
    currentVersion: item["currentVersion"],
    servicePackStatus: item["servicePackStatus"],
    esuStatus: item["esuStatus"],
    supportStatus: item["supportStatus"],
    eta: item["eta"],
    currentEsuYear: item["currentEsuYear"],
    mainstreamEndDate: !item["mainstreamEndDate"]
      ? item["mainstreamEndDate"]
      : new Date(item["mainstreamEndDate"]),
    extendedSupportEndDate: !item["extendedSupportEndDate"]
      ? item["extendedSupportEndDate"]
      : new Date(item["extendedSupportEndDate"]),
    extendedSecurityUpdateYear1EndDate: !item["extendedSecurityUpdateYear1EndDate"]
      ? item["extendedSecurityUpdateYear1EndDate"]
      : new Date(item["extendedSecurityUpdateYear1EndDate"]),
    extendedSecurityUpdateYear2EndDate: !item["extendedSecurityUpdateYear2EndDate"]
      ? item["extendedSecurityUpdateYear2EndDate"]
      : new Date(item["extendedSecurityUpdateYear2EndDate"]),
    extendedSecurityUpdateYear3EndDate: !item["extendedSecurityUpdateYear3EndDate"]
      ? item["extendedSecurityUpdateYear3EndDate"]
      : new Date(item["extendedSecurityUpdateYear3EndDate"]),
  };
}

export function assessedSqlDiskDataV3ArrayDeserializer(
  result: Array<AssessedSqlDiskDataV3>,
): any[] {
  return result.map((item) => {
    return assessedSqlDiskDataV3Deserializer(item);
  });
}

/** Assessed disk data for normalized contract for sql machines. */
export interface AssessedSqlDiskDataV3 {
  /** The disk name. */
  readonly name?: string;
  /** The disk display name. */
  readonly displayName?: string;
  /** Gets the gigabytes provisioned. */
  gigabytesProvisioned?: number;
  /** Gets the megabytes per second of read. */
  megabytesPerSecondOfRead?: number;
  /** Gets the megabytes per second of write. */
  megabytesPerSecondOfWrite?: number;
  /** Gets the number of read operations per second. */
  numberOfReadOperationsPerSecond?: number;
  /** Gets the number of write operations per second. */
  numberOfWriteOperationsPerSecond?: number;
}

export function assessedSqlDiskDataV3Deserializer(item: any): AssessedSqlDiskDataV3 {
  return {
    name: item["name"],
    displayName: item["displayName"],
    gigabytesProvisioned: item["gigabytesProvisioned"],
    megabytesPerSecondOfRead: item["megabytesPerSecondOfRead"],
    megabytesPerSecondOfWrite: item["megabytesPerSecondOfWrite"],
    numberOfReadOperationsPerSecond: item["numberOfReadOperationsPerSecond"],
    numberOfWriteOperationsPerSecond: item["numberOfWriteOperationsPerSecond"],
  };
}

export function assessedSqlNetworkAdaptersV3ArrayDeserializer(
  result: Array<AssessedSqlNetworkAdaptersV3>,
): any[] {
  return result.map((item) => {
    return assessedSqlNetworkAdaptersV3Deserializer(item);
  });
}

/** Assessed network adapter data for normalized contract for sql machines. */
export interface AssessedSqlNetworkAdaptersV3 {
  /** The disk name. */
  readonly name?: string;
  /** Gets the net gigabytes transmitted per month. */
  netGigabytesTransmittedPerMonth?: number;
  /** Gets the mac address. */
  macAddress?: string;
  /** Gets the ip addresses. */
  readonly ipAddresses?: string[];
  /** Gets the megabytes per second received. */
  megabytesPerSecondRecieved?: number;
  /** Gets the megabytes per second transmitted. */
  megabytesPerSecondTransmitted?: number;
  /** Display Name of the Machine. */
  readonly displayName?: string;
}

export function assessedSqlNetworkAdaptersV3Deserializer(item: any): AssessedSqlNetworkAdaptersV3 {
  return {
    name: item["name"],
    netGigabytesTransmittedPerMonth: item["netGigabytesTransmittedPerMonth"],
    macAddress: item["macAddress"],
    ipAddresses: !item["ipAddresses"]
      ? item["ipAddresses"]
      : item["ipAddresses"].map((p: any) => {
          return p;
        }),
    megabytesPerSecondRecieved: item["megabytesPerSecondRecieved"],
    megabytesPerSecondTransmitted: item["megabytesPerSecondTransmitted"],
    displayName: item["displayName"],
  };
}

/** Machine Boot Type */
export enum KnownMachineBootType {
  /** Unknown - Machine Boot Type */
  Unknown = "Unknown",
  /** EFI - Machine Boot Type */
  EFI = "EFI",
  /** BIOS - Machine Boot Type */
  Bios = "BIOS",
  /** NotSpecified - Machine Boot Type */
  NotSpecified = "NotSpecified",
}

/**
 * Machine Boot Type \
 * {@link KnownMachineBootType} can be used interchangeably with MachineBootType,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Unknown**: Unknown - Machine Boot Type \
 * **EFI**: EFI - Machine Boot Type \
 * **BIOS**: BIOS - Machine Boot Type \
 * **NotSpecified**: NotSpecified - Machine Boot Type
 */
export type MachineBootType = string;

/** Guest operating system architecture */
export enum KnownGuestOperatingSystemArchitecture {
  /** Unknown - Guest operating system architecture */
  Unknown = "Unknown",
  /** X86 - Guest operating system architecture */
  X86 = "X86",
  /** X64 - Guest operating system architecture */
  X64 = "X64",
}

/**
 * Guest operating system architecture \
 * {@link KnownGuestOperatingSystemArchitecture} can be used interchangeably with GuestOperatingSystemArchitecture,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Unknown**: Unknown - Guest operating system architecture \
 * **X86**: X86 - Guest operating system architecture \
 * **X64**: X64 - Guest operating system architecture
 */
export type GuestOperatingSystemArchitecture = string;

/** Assessed machine type */
export enum KnownAssessedMachineType {
  /** Unknown - Assessed machine type */
  Unknown = "Unknown",
  /** AssessedMachine - Assessed machine type */
  AssessedMachine = "AssessedMachine",
  /** AvsAssessedMachine - Assessed machine type */
  AvsAssessedMachine = "AvsAssessedMachine",
  /** SqlAssessedMachine - Assessed machine type */
  SqlAssessedMachine = "SqlAssessedMachine",
}

/**
 * Assessed machine type \
 * {@link KnownAssessedMachineType} can be used interchangeably with AssessedMachineType,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Unknown**: Unknown - Assessed machine type \
 * **AssessedMachine**: AssessedMachine - Assessed machine type \
 * **AvsAssessedMachine**: AvsAssessedMachine - Assessed machine type \
 * **SqlAssessedMachine**: SqlAssessedMachine - Assessed machine type
 */
export type AssessedMachineType = string;

/** The response of a AssessedSqlMachineV3 list operation. */
export interface _AssessedSqlMachineV3ListResult {
  /** The AssessedSqlMachineV3 items on this page */
  value: AssessedSqlMachineV3[];
  /** The link to the next page of items */
  nextLink?: string;
}

export function _assessedSqlMachineV3ListResultDeserializer(
  item: any,
): _AssessedSqlMachineV3ListResult {
  return {
    value: assessedSqlMachineV3ArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function assessedSqlMachineV3ArrayDeserializer(result: Array<AssessedSqlMachineV3>): any[] {
  return result.map((item) => {
    return assessedSqlMachineV3Deserializer(item);
  });
}

/** Assessed SQL instance web model class. */
export interface AssessedSqlInstanceV3 extends ProxyResource {
  /** The resource-specific properties for this resource. */
  properties?: AssessedSqlInstanceV3Properties;
}

export function assessedSqlInstanceV3Deserializer(item: any): AssessedSqlInstanceV3 {
  return {
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
    properties: !item["properties"]
      ? item["properties"]
      : assessedSqlInstanceV3PropertiesDeserializer(item["properties"]),
  };
}

/** Assessed SQL instance properties web model. */
export interface AssessedSqlInstanceV3Properties {
  /** The workload type */
  readonly workloadType?: MigrateWorkloadType;
  /** The linkages list. */
  readonly linkages?: Linkages[];
  /** The recommendation list. */
  readonly recommendations?: SqlEntityRecommendations[];
  /** The sql instance extended details. */
  readonly extendedDetails?: SqlInstanceExtendedDetails;
  /** When was assessed SQL instance first created. */
  readonly createdTimestamp?: Date;
  /** When was assessed SQL instance last updated. */
  readonly updatedTimestamp?: Date;
}

export function assessedSqlInstanceV3PropertiesDeserializer(
  item: any,
): AssessedSqlInstanceV3Properties {
  return {
    workloadType: item["workloadType"],
    linkages: !item["linkages"] ? item["linkages"] : linkagesArrayDeserializer(item["linkages"]),
    recommendations: !item["recommendations"]
      ? item["recommendations"]
      : sqlEntityRecommendationsArrayDeserializer(item["recommendations"]),
    extendedDetails: !item["extendedDetails"]
      ? item["extendedDetails"]
      : sqlInstanceExtendedDetailsDeserializer(item["extendedDetails"]),
    createdTimestamp: !item["createdTimestamp"]
      ? item["createdTimestamp"]
      : new Date(item["createdTimestamp"]),
    updatedTimestamp: !item["updatedTimestamp"]
      ? item["updatedTimestamp"]
      : new Date(item["updatedTimestamp"]),
  };
}

export function sqlEntityRecommendationsArrayDeserializer(
  result: Array<SqlEntityRecommendations>,
): any[] {
  return result.map((item) => {
    return sqlEntityRecommendationsDeserializer(item);
  });
}

/** Recommendations for assessed sql entities. */
export interface SqlEntityRecommendations {
  /** The configuration data. */
  readonly configuration?: Configuration;
  /** The recommended details. */
  readonly recommendedFor?: RecommendedFor;
  /** The migration Platform. */
  readonly migrationPlatform?: MigrationPlatform;
  /** The confidence score. */
  readonly confidenceScore?: number;
  /** The migration suitability. */
  readonly migrationSuitability?: MigrationSuitability;
  /** The security suitability. */
  readonly securitySuitability?: SecuritySuitability;
  /** The total cost details. */
  readonly totalCost?: CostDetailsCommon[];
  /** The total cost details. */
  readonly totalSavings?: SavingsDetailsCommon[];
  /** The migration issues list. */
  readonly migrationIssues?: SqlAssessmentMigrationIssue[];
  /** The Skus list. */
  readonly skus?: SkusMigrationSuitability[];
  /** Gets a value indicating whether replicas should be provisioned. */
  readonly shouldProvisionReplicas?: boolean;
  /** Gets the replication mode. */
  readonly skuReplicationMode?: SkuReplicationMode;
  /** Gets the list of migration guidelines applicable to this target. */
  readonly migrationGuidelines?: SqlMigrationGuideline[];
  /** The product support status. */
  readonly recommendationReasonings?: SqlRecommendationReasoning[];
  /** Gets the migration target platform. */
  readonly migrationTargetPlatform?: TargetType;
  /** Gets or sets the machine assessment ARM ID for VM fallback. */
  fallbackMachineAssessmentArmId?: string;
}

export function sqlEntityRecommendationsDeserializer(item: any): SqlEntityRecommendations {
  return {
    configuration: !item["configuration"]
      ? item["configuration"]
      : configurationDeserializer(item["configuration"]),
    recommendedFor: !item["recommendedFor"]
      ? item["recommendedFor"]
      : recommendedForDeserializer(item["recommendedFor"]),
    migrationPlatform: item["migrationPlatform"],
    confidenceScore: item["confidenceScore"],
    migrationSuitability: !item["migrationSuitability"]
      ? item["migrationSuitability"]
      : migrationSuitabilityDeserializer(item["migrationSuitability"]),
    securitySuitability: !item["securitySuitability"]
      ? item["securitySuitability"]
      : securitySuitabilityDeserializer(item["securitySuitability"]),
    totalCost: !item["totalCost"]
      ? item["totalCost"]
      : costDetailsCommonArrayDeserializer(item["totalCost"]),
    totalSavings: !item["totalSavings"]
      ? item["totalSavings"]
      : savingsDetailsCommonArrayDeserializer(item["totalSavings"]),
    migrationIssues: !item["migrationIssues"]
      ? item["migrationIssues"]
      : sqlAssessmentMigrationIssueArrayDeserializer(item["migrationIssues"]),
    skus: !item["skus"] ? item["skus"] : skusMigrationSuitabilityArrayDeserializer(item["skus"]),
    shouldProvisionReplicas: item["shouldProvisionReplicas"],
    skuReplicationMode: item["skuReplicationMode"],
    migrationGuidelines: !item["migrationGuidelines"]
      ? item["migrationGuidelines"]
      : sqlMigrationGuidelineArrayDeserializer(item["migrationGuidelines"]),
    recommendationReasonings: !item["recommendationReasonings"]
      ? item["recommendationReasonings"]
      : sqlRecommendationReasoningArrayDeserializer(item["recommendationReasonings"]),
    migrationTargetPlatform: item["migrationTargetPlatform"],
    fallbackMachineAssessmentArmId: item["fallbackMachineAssessmentArmId"],
  };
}

export function sqlAssessmentMigrationIssueArrayDeserializer(
  result: Array<SqlAssessmentMigrationIssue>,
): any[] {
  return result.map((item) => {
    return sqlAssessmentMigrationIssueDeserializer(item);
  });
}

/** Class representing the SQL migration issues. */
export interface SqlAssessmentMigrationIssue {
  /** The issue id. */
  readonly issueCode?: string;
  /** The issue category. */
  readonly issueCategory?: MigrationIssuesCategory;
  /** The issue description. */
  readonly issueDescription?: string;
  /** The possible causes. */
  readonly possibleCause?: string;
  /** The recommended action. */
  readonly recommendedActions?: string[];
  /** The more information list. */
  readonly moreInformation?: MoreInformation[];
  /** Gets the list of impacted objects. */
  readonly impactedObjects?: ImpactedAssessmentObject[];
}

export function sqlAssessmentMigrationIssueDeserializer(item: any): SqlAssessmentMigrationIssue {
  return {
    issueCode: item["issueCode"],
    issueCategory: item["issueCategory"],
    issueDescription: item["issueDescription"],
    possibleCause: item["possibleCause"],
    recommendedActions: !item["recommendedActions"]
      ? item["recommendedActions"]
      : item["recommendedActions"].map((p: any) => {
          return p;
        }),
    moreInformation: !item["moreInformation"]
      ? item["moreInformation"]
      : moreInformationArrayDeserializer(item["moreInformation"]),
    impactedObjects: !item["impactedObjects"]
      ? item["impactedObjects"]
      : impactedAssessmentObjectArrayDeserializer(item["impactedObjects"]),
  };
}

export function impactedAssessmentObjectArrayDeserializer(
  result: Array<ImpactedAssessmentObject>,
): any[] {
  return result.map((item) => {
    return impactedAssessmentObjectDeserializer(item);
  });
}

/** Class representing the impacted objects. */
export interface ImpactedAssessmentObject {
  /** Gets the object name. */
  readonly objectName?: string;
  /** Gets the object type. */
  readonly objectType?: string;
}

export function impactedAssessmentObjectDeserializer(item: any): ImpactedAssessmentObject {
  return {
    objectName: item["objectName"],
    objectType: item["objectType"],
  };
}

/** Sku Replication Mode */
export enum KnownSkuReplicationMode {
  /** NotApplicable Sku Replication Mode */
  NotApplicable = "NotApplicable",
  /** ActiveGeoReplication Sku Replication Mode */
  ActiveGeoReplication = "ActiveGeoReplication",
  /** FailoverGroupInstance Sku Replication Mode */
  FailoverGroupInstance = "FailoverGroupInstance",
}

/**
 * Sku Replication Mode \
 * {@link KnownSkuReplicationMode} can be used interchangeably with SkuReplicationMode,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **NotApplicable**: NotApplicable Sku Replication Mode \
 * **ActiveGeoReplication**: ActiveGeoReplication Sku Replication Mode \
 * **FailoverGroupInstance**: FailoverGroupInstance Sku Replication Mode
 */
export type SkuReplicationMode = string;

export function sqlRecommendationReasoningArrayDeserializer(
  result: Array<SqlRecommendationReasoning>,
): any[] {
  return result.map((item) => {
    return sqlRecommendationReasoningDeserializer(item);
  });
}

/** Class representing Azure SQL Recommendation Reasoning. */
export interface SqlRecommendationReasoning {
  /** Gets the reasoning id. */
  reasoningId?: string;
  /** Gets the reasoning status. */
  reasoningString?: string;
  /** Gets the reasoning category. */
  reasoningCategory?: string;
  /** Gets the Sql recommended reasoning parameters. */
  readonly contextParameters?: SqlRecommendationReasoningContext[];
}

export function sqlRecommendationReasoningDeserializer(item: any): SqlRecommendationReasoning {
  return {
    reasoningId: item["reasoningId"],
    reasoningString: item["reasoningString"],
    reasoningCategory: item["reasoningCategory"],
    contextParameters: !item["contextParameters"]
      ? item["contextParameters"]
      : sqlRecommendationReasoningContextArrayDeserializer(item["contextParameters"]),
  };
}

export function sqlRecommendationReasoningContextArrayDeserializer(
  result: Array<SqlRecommendationReasoningContext>,
): any[] {
  return result.map((item) => {
    return sqlRecommendationReasoningContextDeserializer(item);
  });
}

/** Class representing Azure SQL Recommendation Reasoning Context. */
export interface SqlRecommendationReasoningContext {
  /** Gets the reasoning context key. */
  contextKey?: string;
  /** Gets the reasoning context value. */
  contextValue?: string;
}

export function sqlRecommendationReasoningContextDeserializer(
  item: any,
): SqlRecommendationReasoningContext {
  return {
    contextKey: item["contextKey"],
    contextValue: item["contextValue"],
  };
}

/** Target Type */
export enum KnownTargetType {
  /** Unknown - Target Type */
  Unknown = "Unknown",
  /** Recommended - Target Type */
  Recommended = "Recommended",
  /** AzureSqlDatabase - Target Type */
  AzureSqlDatabase = "AzureSqlDatabase",
  /** AzureSqlManagedInstance - Target Type */
  AzureSqlManagedInstance = "AzureSqlManagedInstance",
  /** AzureSqlVirtualMachine - Target Type */
  AzureSqlVirtualMachine = "AzureSqlVirtualMachine",
  /** AzureVirtualMachine - Target Type */
  AzureVirtualMachine = "AzureVirtualMachine",
}

/**
 * Target Type \
 * {@link KnownTargetType} can be used interchangeably with TargetType,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Unknown**: Unknown - Target Type \
 * **Recommended**: Recommended - Target Type \
 * **AzureSqlDatabase**: AzureSqlDatabase - Target Type \
 * **AzureSqlManagedInstance**: AzureSqlManagedInstance - Target Type \
 * **AzureSqlVirtualMachine**: AzureSqlVirtualMachine - Target Type \
 * **AzureVirtualMachine**: AzureVirtualMachine - Target Type
 */
export type TargetType = string;

/** The sql instance extended details. */
export interface SqlInstanceExtendedDetails {
  /** Gets or sets the memory used by SQL instance in megabytes. */
  readonly memoryInUseInMB?: number;
  /** Gets or sets a value indicating whether SQL instance has been deep discovered. */
  readonly hasScanOccurred?: boolean;
  /** Gets the storage details. */
  readonly storageTypeBasedDetails?: AssessedSqlInstanceStorageDetails[];
  /** Gets the product support status related details. */
  readonly productSupportStatus?: ProductSupportStatus;
  /** Gets the FCI metadata if this instance represents an FCI instance. */
  readonly fciMetadata?: SqlFCIMetadata;
  /**
   * Gets the overview counts of availability replicas in the assessed instance, by
   * commit mode and read type.
   */
  readonly availabilityReplicaSummary?: SqlAvailabilityReplicaSummary;
  /** Gets a value indicating whether the SQL instance is clustered or not. */
  readonly isClustered?: boolean;
  /** Gets a value indicating whether the high availability is enabled or not. */
  readonly isHighAvailabilityEnabled?: boolean;
  /** Gets the list of recommended target reasoning. */
  readonly recommendedTargetReasonings?: SqlRecommendationReasoning[];
  /** SQL instance edition. */
  readonly sqlEdition?: string;
  /** SQL instance version. */
  readonly sqlVersion?: string;
  /** Number of CPU cores assigned to the SQL instance. */
  readonly numberOfCoresAllocated?: number;
  /** The percentage of the total number of cores being utilized by the SQL instance. */
  readonly percentageCoresUtilization?: number;
  /** The logical disk details. */
  readonly logicalDisks?: AssessedSqlInstanceDiskDetails[];
  /** The databases summary. */
  readonly databaseSummary?: AssessedSqlInstanceDatabaseSummary;
}

export function sqlInstanceExtendedDetailsDeserializer(item: any): SqlInstanceExtendedDetails {
  return {
    memoryInUseInMB: item["memoryInUseInMB"],
    hasScanOccurred: item["hasScanOccurred"],
    storageTypeBasedDetails: !item["storageTypeBasedDetails"]
      ? item["storageTypeBasedDetails"]
      : assessedSqlInstanceStorageDetailsArrayDeserializer(item["storageTypeBasedDetails"]),
    productSupportStatus: !item["productSupportStatus"]
      ? item["productSupportStatus"]
      : productSupportStatusDeserializer(item["productSupportStatus"]),
    fciMetadata: !item["fciMetadata"]
      ? item["fciMetadata"]
      : sqlFCIMetadataDeserializer(item["fciMetadata"]),
    availabilityReplicaSummary: !item["availabilityReplicaSummary"]
      ? item["availabilityReplicaSummary"]
      : sqlAvailabilityReplicaSummaryDeserializer(item["availabilityReplicaSummary"]),
    isClustered: item["isClustered"],
    isHighAvailabilityEnabled: item["isHighAvailabilityEnabled"],
    recommendedTargetReasonings: !item["recommendedTargetReasonings"]
      ? item["recommendedTargetReasonings"]
      : sqlRecommendationReasoningArrayDeserializer(item["recommendedTargetReasonings"]),
    sqlEdition: item["sqlEdition"],
    sqlVersion: item["sqlVersion"],
    numberOfCoresAllocated: item["numberOfCoresAllocated"],
    percentageCoresUtilization: item["percentageCoresUtilization"],
    logicalDisks: !item["logicalDisks"]
      ? item["logicalDisks"]
      : assessedSqlInstanceDiskDetailsArrayDeserializer(item["logicalDisks"]),
    databaseSummary: !item["databaseSummary"]
      ? item["databaseSummary"]
      : assessedSqlInstanceDatabaseSummaryDeserializer(item["databaseSummary"]),
  };
}

export function assessedSqlInstanceStorageDetailsArrayDeserializer(
  result: Array<AssessedSqlInstanceStorageDetails>,
): any[] {
  return result.map((item) => {
    return assessedSqlInstanceStorageDetailsDeserializer(item);
  });
}

/** Assessed Sql Instance Storage Details. */
export interface AssessedSqlInstanceStorageDetails {
  /** Gets the storage type. */
  storageType?: string;
  /** Gets the disk size in mb. */
  diskSizeInMB?: number;
  /** Gets the megabytes per second of read. */
  megabytesPerSecondOfRead?: number;
  /** Gets the megabytes per second of read. */
  megabytesPerSecondOfWrite?: number;
  /** Gets the number of read operations per second. */
  numberOfReadOperationsPerSecond?: number;
  /** Gets the number of write operations per second. */
  numberOfWriteOperationsPerSecond?: number;
}

export function assessedSqlInstanceStorageDetailsDeserializer(
  item: any,
): AssessedSqlInstanceStorageDetails {
  return {
    storageType: item["storageType"],
    diskSizeInMB: item["diskSizeInMB"],
    megabytesPerSecondOfRead: item["megabytesPerSecondOfRead"],
    megabytesPerSecondOfWrite: item["megabytesPerSecondOfWrite"],
    numberOfReadOperationsPerSecond: item["numberOfReadOperationsPerSecond"],
    numberOfWriteOperationsPerSecond: item["numberOfWriteOperationsPerSecond"],
  };
}

/** Sql fci meta data. */
export interface SqlFCIMetadata {
  /** Gets the Sql fci meta data state. */
  state?: SqlFCIMetadataState;
  /** Gets whether fci is multi subnet. */
  isMultiSubnet?: boolean;
  /** Gets the fci shared disk count. */
  fciSharedDiskCount?: number;
}

export function sqlFCIMetadataDeserializer(item: any): SqlFCIMetadata {
  return {
    state: item["state"],
    isMultiSubnet: item["isMultiSubnet"],
    fciSharedDiskCount: item["fciSharedDiskCount"],
  };
}

/** Sql FCI Metadata State */
export enum KnownSqlFCIMetadataState {
  /** Unknown - Sql FCI Metadata State */
  Unknown = "Unknown",
  /** Inherited - Sql FCI Metadata State */
  Inherited = "Inherited",
  /** Initializing - Sql FCI Metadata State */
  Initializing = "Initializing",
  /** Online - Sql FCI Metadata State */
  Online = "Online",
  /** Offline - Sql FCI Metadata State */
  Offline = "Offline",
  /** Failed - Sql FCI Metadata State */
  Failed = "Failed",
  /** Pending - Sql FCI Metadata State */
  Pending = "Pending",
  /** OnlinePending - Sql FCI Metadata State */
  OnlinePending = "OnlinePending",
  /** OfflinePending - Sql FCI Metadata State */
  OfflinePending = "OfflinePending",
}

/**
 * Sql FCI Metadata State \
 * {@link KnownSqlFCIMetadataState} can be used interchangeably with SqlFCIMetadataState,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Unknown**: Unknown - Sql FCI Metadata State \
 * **Inherited**: Inherited - Sql FCI Metadata State \
 * **Initializing**: Initializing - Sql FCI Metadata State \
 * **Online**: Online - Sql FCI Metadata State \
 * **Offline**: Offline - Sql FCI Metadata State \
 * **Failed**: Failed - Sql FCI Metadata State \
 * **Pending**: Pending - Sql FCI Metadata State \
 * **OnlinePending**: OnlinePending - Sql FCI Metadata State \
 * **OfflinePending**: OfflinePending - Sql FCI Metadata State
 */
export type SqlFCIMetadataState = string;

/** Assessed Sql Availability Replica Summary. */
export interface SqlAvailabilityReplicaSummary {
  /** Gets the number Of synchronous read replicas. */
  numberOfSynchronousReadReplicas?: number;
  /** Gets the number Of synchronous non read replicas. */
  numberOfSynchronousNonReadReplicas?: number;
  /** Gets the number Of asynchronous read replicas. */
  numberOfAsynchronousReadReplicas?: number;
  /** Gets the number Of asynchronous non read replicas. */
  numberOfAsynchronousNonReadReplicas?: number;
  /** Gets the number Of primary replicas. */
  numberOfPrimaryReplicas?: number;
}

export function sqlAvailabilityReplicaSummaryDeserializer(
  item: any,
): SqlAvailabilityReplicaSummary {
  return {
    numberOfSynchronousReadReplicas: item["numberOfSynchronousReadReplicas"],
    numberOfSynchronousNonReadReplicas: item["numberOfSynchronousNonReadReplicas"],
    numberOfAsynchronousReadReplicas: item["numberOfAsynchronousReadReplicas"],
    numberOfAsynchronousNonReadReplicas: item["numberOfAsynchronousNonReadReplicas"],
    numberOfPrimaryReplicas: item["numberOfPrimaryReplicas"],
  };
}

export function assessedSqlInstanceDiskDetailsArrayDeserializer(
  result: Array<AssessedSqlInstanceDiskDetails>,
): any[] {
  return result.map((item) => {
    return assessedSqlInstanceDiskDetailsDeserializer(item);
  });
}

/** Assessed Sql Instance Disk Details. */
export interface AssessedSqlInstanceDiskDetails {
  /** Gets the disk id. */
  diskId?: string;
  /** Gets the disk size in mb. */
  diskSizeInMB?: number;
  /** Gets the megabytes per second of read. */
  megabytesPerSecondOfRead?: number;
  /** Gets the megabytes per second of write. */
  megabytesPerSecondOfWrite?: number;
  /** Gets the number of read operations per second. */
  numberOfReadOperationsPerSecond?: number;
  /** Gets the number of write operations per second. */
  numberOfWriteOperationsPerSecond?: number;
}

export function assessedSqlInstanceDiskDetailsDeserializer(
  item: any,
): AssessedSqlInstanceDiskDetails {
  return {
    diskId: item["diskId"],
    diskSizeInMB: item["diskSizeInMB"],
    megabytesPerSecondOfRead: item["megabytesPerSecondOfRead"],
    megabytesPerSecondOfWrite: item["megabytesPerSecondOfWrite"],
    numberOfReadOperationsPerSecond: item["numberOfReadOperationsPerSecond"],
    numberOfWriteOperationsPerSecond: item["numberOfWriteOperationsPerSecond"],
  };
}

/** Assessed Sql Instance Database Summary. */
export interface AssessedSqlInstanceDatabaseSummary {
  /** Gets the number of user databases. */
  numberOfUserDatabases?: number;
  /** Gets the total database size in MB. */
  totalDatabaseSizeInMB?: number;
  /** Gets the largest database size in MB. */
  largestDatabaseSizeInMB?: number;
  /** Gets the total discovered user databases. */
  totalDiscoveredUserDatabases?: number;
}

export function assessedSqlInstanceDatabaseSummaryDeserializer(
  item: any,
): AssessedSqlInstanceDatabaseSummary {
  return {
    numberOfUserDatabases: item["numberOfUserDatabases"],
    totalDatabaseSizeInMB: item["totalDatabaseSizeInMB"],
    largestDatabaseSizeInMB: item["largestDatabaseSizeInMB"],
    totalDiscoveredUserDatabases: item["totalDiscoveredUserDatabases"],
  };
}

/** The response of a AssessedSqlInstanceV3 list operation. */
export interface _AssessedSqlInstanceV3ListResult {
  /** The AssessedSqlInstanceV3 items on this page */
  value: AssessedSqlInstanceV3[];
  /** The link to the next page of items */
  nextLink?: string;
}

export function _assessedSqlInstanceV3ListResultDeserializer(
  item: any,
): _AssessedSqlInstanceV3ListResult {
  return {
    value: assessedSqlInstanceV3ArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function assessedSqlInstanceV3ArrayDeserializer(
  result: Array<AssessedSqlInstanceV3>,
): any[] {
  return result.map((item) => {
    return assessedSqlInstanceV3Deserializer(item);
  });
}

/** Assessed SQL database web model class. */
export interface AssessedSqlDatabaseV3 extends ProxyResource {
  /** The resource-specific properties for this resource. */
  properties?: AssessedSqlDatabaseV3Properties;
}

export function assessedSqlDatabaseV3Deserializer(item: any): AssessedSqlDatabaseV3 {
  return {
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
    properties: !item["properties"]
      ? item["properties"]
      : assessedSqlDatabaseV3PropertiesDeserializer(item["properties"]),
  };
}

/** Assessed SQL database properties web model. */
export interface AssessedSqlDatabaseV3Properties {
  /** The workload type */
  readonly workloadType?: MigrateWorkloadType;
  /** The linkages list. */
  readonly linkages?: Linkages[];
  /** The recommendation list. */
  readonly recommendations?: SqlEntityRecommendations[];
  /** The sql db extended details. */
  readonly extendedDetails?: SqlDbExtendedDetails;
  /** When was assessed SQL database first created. */
  readonly createdTimestamp?: Date;
  /** When was assessed SQL database last updated. */
  readonly updatedTimestamp?: Date;
}

export function assessedSqlDatabaseV3PropertiesDeserializer(
  item: any,
): AssessedSqlDatabaseV3Properties {
  return {
    workloadType: item["workloadType"],
    linkages: !item["linkages"] ? item["linkages"] : linkagesArrayDeserializer(item["linkages"]),
    recommendations: !item["recommendations"]
      ? item["recommendations"]
      : sqlEntityRecommendationsArrayDeserializer(item["recommendations"]),
    extendedDetails: !item["extendedDetails"]
      ? item["extendedDetails"]
      : sqlDbExtendedDetailsDeserializer(item["extendedDetails"]),
    createdTimestamp: !item["createdTimestamp"]
      ? item["createdTimestamp"]
      : new Date(item["createdTimestamp"]),
    updatedTimestamp: !item["updatedTimestamp"]
      ? item["updatedTimestamp"]
      : new Date(item["updatedTimestamp"]),
  };
}

/** The sql db source information */
export interface SqlDbExtendedDetails {
  /** The linked availability group overview. */
  readonly linkedAvailabilityGroupOverview?: SqlAvailabilityGroupDataOverview;
  /** The product support status. */
  readonly productSupportStatus?: ProductSupportStatus;
  /** the aggregated cache size of this database. */
  readonly bufferCacheSizeInMB?: number;
  /** The product support status. */
  readonly isDatabaseHighlyAvailable?: boolean;
  /** The product support status. */
  readonly databaseSizeInMB?: number;
  /** Database compatibility level. */
  readonly compatibilityLevel?: CompatibilityLevel;
  /** The percentage of the total number of cores being utilized by the SQL database. */
  readonly percentageCoresUtilization?: number;
  /** The read throughput of the SQL database. */
  readonly megabytesPerSecondOfRead?: number;
  /** The write throughput of the SQL database. */
  readonly megabytesPerSecondOfWrite?: number;
  /** The read operations per second of the SQL database. */
  readonly numberOfReadOperationsPerSecond?: number;
  /** The write operations per second of the SQL database. */
  readonly numberOfWriteOperationsPerSecond?: number;
  /** Gets or sets the SQL version. */
  sqlVersion: string;
  /** Gets or sets the SQL edition. */
  sqlEdition: string;
  /** Gets or sets a value indicating whether the parent SQL instance is clustered or not. */
  isClustered?: boolean;
  /** Gets or sets a value indicating whether the high availability is enabled or not. */
  isHighAvailabilityEnabled?: boolean;
}

export function sqlDbExtendedDetailsDeserializer(item: any): SqlDbExtendedDetails {
  return {
    linkedAvailabilityGroupOverview: !item["linkedAvailabilityGroupOverview"]
      ? item["linkedAvailabilityGroupOverview"]
      : sqlAvailabilityGroupDataOverviewDeserializer(item["linkedAvailabilityGroupOverview"]),
    productSupportStatus: !item["productSupportStatus"]
      ? item["productSupportStatus"]
      : productSupportStatusDeserializer(item["productSupportStatus"]),
    bufferCacheSizeInMB: item["bufferCacheSizeInMB"],
    isDatabaseHighlyAvailable: item["isDatabaseHighlyAvailable"],
    databaseSizeInMB: item["databaseSizeInMB"],
    compatibilityLevel: item["compatibilityLevel"],
    percentageCoresUtilization: item["percentageCoresUtilization"],
    megabytesPerSecondOfRead: item["megabytesPerSecondOfRead"],
    megabytesPerSecondOfWrite: item["megabytesPerSecondOfWrite"],
    numberOfReadOperationsPerSecond: item["numberOfReadOperationsPerSecond"],
    numberOfWriteOperationsPerSecond: item["numberOfWriteOperationsPerSecond"],
    sqlVersion: item["sqlVersion"],
    sqlEdition: item["sqlEdition"],
    isClustered: item["isClustered"],
    isHighAvailabilityEnabled: item["isHighAvailabilityEnabled"],
  };
}

/** Assessed Sql Availability Group Data Overview. */
export interface SqlAvailabilityGroupDataOverview {
  /** Gets the availability group id. */
  availabilityGroupId?: string;
  /** Gets the availability group name. */
  availabilityGroupName?: string;
  /** Gets the availability group arm id. */
  sqlAvailabilityGroupSdsArmId?: string;
  /** Gets the availability group entity id. */
  sqlAvailabilityGroupEntityId?: string;
  /** Gets the availability replica id. */
  sqlAvailabilityReplicaId?: string;
}

export function sqlAvailabilityGroupDataOverviewDeserializer(
  item: any,
): SqlAvailabilityGroupDataOverview {
  return {
    availabilityGroupId: item["availabilityGroupId"],
    availabilityGroupName: item["availabilityGroupName"],
    sqlAvailabilityGroupSdsArmId: item["sqlAvailabilityGroupSdsArmId"],
    sqlAvailabilityGroupEntityId: item["sqlAvailabilityGroupEntityId"],
    sqlAvailabilityReplicaId: item["sqlAvailabilityReplicaId"],
  };
}

/** Compatibility Level */
export enum KnownCompatibilityLevel {
  /** Unknown - Compatibility Level */
  Unknown = "Unknown",
  /** CompatLevel80 - Compatibility Level */
  CompatLevel80 = "CompatLevel80",
  /** CompatLevel90 - Compatibility Level */
  CompatLevel90 = "CompatLevel90",
  /** CompatLevel100 - Compatibility Level */
  CompatLevel100 = "CompatLevel100",
  /** CompatLevel110 - Compatibility Level */
  CompatLevel110 = "CompatLevel110",
  /** CompatLevel120 - Compatibility Level */
  CompatLevel120 = "CompatLevel120",
  /** CompatLevel130 - Compatibility Level */
  CompatLevel130 = "CompatLevel130",
  /** CompatLevel140 - Compatibility Level */
  CompatLevel140 = "CompatLevel140",
  /** CompatLevel150 - Compatibility Level */
  CompatLevel150 = "CompatLevel150",
}

/**
 * Compatibility Level \
 * {@link KnownCompatibilityLevel} can be used interchangeably with CompatibilityLevel,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Unknown**: Unknown - Compatibility Level \
 * **CompatLevel80**: CompatLevel80 - Compatibility Level \
 * **CompatLevel90**: CompatLevel90 - Compatibility Level \
 * **CompatLevel100**: CompatLevel100 - Compatibility Level \
 * **CompatLevel110**: CompatLevel110 - Compatibility Level \
 * **CompatLevel120**: CompatLevel120 - Compatibility Level \
 * **CompatLevel130**: CompatLevel130 - Compatibility Level \
 * **CompatLevel140**: CompatLevel140 - Compatibility Level \
 * **CompatLevel150**: CompatLevel150 - Compatibility Level
 */
export type CompatibilityLevel = string;

/** The response of a AssessedSqlDatabaseV3 list operation. */
export interface _AssessedSqlDatabaseV3ListResult {
  /** The AssessedSqlDatabaseV3 items on this page */
  value: AssessedSqlDatabaseV3[];
  /** The link to the next page of items */
  nextLink?: string;
}

export function _assessedSqlDatabaseV3ListResultDeserializer(
  item: any,
): _AssessedSqlDatabaseV3ListResult {
  return {
    value: assessedSqlDatabaseV3ArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function assessedSqlDatabaseV3ArrayDeserializer(
  result: Array<AssessedSqlDatabaseV3>,
): any[] {
  return result.map((item) => {
    return assessedSqlDatabaseV3Deserializer(item);
  });
}

/** SQL Assessment REST resource. */
export interface SqlAssessmentV3Summary extends ProxyResource {
  /** The resource-specific properties for this resource. */
  properties?: SummaryProperties;
}

export function sqlAssessmentV3SummaryDeserializer(item: any): SqlAssessmentV3Summary {
  return {
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
    properties: !item["properties"]
      ? item["properties"]
      : summaryPropertiesDeserializer(item["properties"]),
  };
}

/** Summary properties class. */
export interface SummaryProperties {
  /** The summary type */
  readonly summaryType?: SummaryType;
  /** The summary name */
  readonly summaryName?: string;
  /** The source details list. */
  readonly sources?: SourceDetails[];
  /** The target details list. */
  readonly targets?: TargetDetails[];
  /** The target source mapping. */
  readonly targetSourceMapping?: TargetSourcePair[];
  /** The cost components. */
  readonly costComponents?: CostDetailsCommon[];
  /** The cost components. */
  readonly savingsComponents?: SavingsDetailsCommon[];
}

export function summaryPropertiesDeserializer(item: any): SummaryProperties {
  return {
    summaryType: item["summaryType"],
    summaryName: item["summaryName"],
    sources: !item["sources"] ? item["sources"] : sourceDetailsArrayDeserializer(item["sources"]),
    targets: !item["targets"] ? item["targets"] : targetDetailsArrayDeserializer(item["targets"]),
    targetSourceMapping: !item["targetSourceMapping"]
      ? item["targetSourceMapping"]
      : targetSourcePairArrayDeserializer(item["targetSourceMapping"]),
    costComponents: !item["costComponents"]
      ? item["costComponents"]
      : costDetailsCommonArrayDeserializer(item["costComponents"]),
    savingsComponents: !item["savingsComponents"]
      ? item["savingsComponents"]
      : savingsDetailsCommonArrayDeserializer(item["savingsComponents"]),
  };
}

/** Summary Type */
export enum KnownSummaryType {
  /** Unknown - Summary Type */
  Unknown = "Unknown",
  /** Strategy - Summary Type */
  Strategy = "Strategy",
  /** Target - Summary Type */
  Target = "Target",
}

/**
 * Summary Type \
 * {@link KnownSummaryType} can be used interchangeably with SummaryType,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Unknown**: Unknown - Summary Type \
 * **Strategy**: Strategy - Summary Type \
 * **Target**: Target - Summary Type
 */
export type SummaryType = string;

export function sourceDetailsArrayDeserializer(result: Array<SourceDetails>): any[] {
  return result.map((item) => {
    return sourceDetailsDeserializer(item);
  });
}

/** Source details */
export interface SourceDetails {
  /** The source name. */
  readonly sourceName?: AssessmentSource;
  /** The source type. */
  readonly sourceType?: MigrateWorkloadType;
  /** The migration platform. */
  readonly platform?: MigrationPlatform;
  /** The count of a type of source. */
  readonly count?: number;
}

export function sourceDetailsDeserializer(item: any): SourceDetails {
  return {
    sourceName: item["sourceName"],
    sourceType: item["sourceType"],
    platform: item["platform"],
    count: item["count"],
  };
}

/** Assessment Source */
export enum KnownAssessmentSource {
  /** Unknown - Assessment Source */
  Unknown = "Unknown",
  /** Machine - Assessment Source */
  Machine = "Machine",
  /** IIS - Assessment Source */
  IIS = "IIS",
  /** TomCat - Assessment Source */
  TomCat = "TomCat",
  /** OracleServer - Assessment Source */
  OracleServer = "OracleServer",
  /** OracleDatabase - Assessment Source */
  OracleDatabase = "OracleDatabase",
  /** SAPInstance - Assessment Source */
  SAPInstance = "SAPInstance",
  /** SpringbootApplication - Assessment Source */
  SpringbootApplication = "SpringbootApplication",
  /** MySQLServer - Assessment Source */
  MySQLServer = "MySQLServer",
  /** SqlInstance - Assessment Source */
  SqlInstance = "SqlInstance",
  /** SqlDatabase - Assessment Source */
  SqlDatabase = "SqlDatabase",
  /** WebApps - Assessment Source */
  WebApps = "WebApps",
}

/**
 * Assessment Source \
 * {@link KnownAssessmentSource} can be used interchangeably with AssessmentSource,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Unknown**: Unknown - Assessment Source \
 * **Machine**: Machine - Assessment Source \
 * **IIS**: IIS - Assessment Source \
 * **TomCat**: TomCat - Assessment Source \
 * **OracleServer**: OracleServer - Assessment Source \
 * **OracleDatabase**: OracleDatabase - Assessment Source \
 * **SAPInstance**: SAPInstance - Assessment Source \
 * **SpringbootApplication**: SpringbootApplication - Assessment Source \
 * **MySQLServer**: MySQLServer - Assessment Source \
 * **SqlInstance**: SqlInstance - Assessment Source \
 * **SqlDatabase**: SqlDatabase - Assessment Source \
 * **WebApps**: WebApps - Assessment Source
 */
export type AssessmentSource = string;

export function targetDetailsArrayDeserializer(result: Array<TargetDetails>): any[] {
  return result.map((item) => {
    return targetDetailsDeserializer(item);
  });
}

/** Target details */
export interface TargetDetails {
  /** The target name. */
  readonly targetName?: AzureTarget;
  /** The target type. */
  readonly targetType?: MigrateWorkloadType;
  /** The migration platform. */
  readonly platform?: MigrationPlatform;
  /** The count of a type of source. */
  readonly count?: number;
}

export function targetDetailsDeserializer(item: any): TargetDetails {
  return {
    targetName: item["targetName"],
    targetType: item["targetType"],
    platform: item["platform"],
    count: item["count"],
  };
}

export function targetSourcePairArrayDeserializer(result: Array<TargetSourcePair>): any[] {
  return result.map((item) => {
    return targetSourcePairDeserializer(item);
  });
}

/** Target source pair */
export interface TargetSourcePair {
  /** The source name. */
  readonly sourceRef?: AssessmentSource;
  /** The target name. */
  readonly targetRef?: AzureTarget;
  /** The count of a type of source. */
  readonly sourceCount?: number;
  /** The count of a type of target. */
  readonly targetCount?: number;
  /** The migration details. */
  readonly migrationDetails?: MigrationDetails;
  /** The management details. */
  readonly managementDetails?: ManagementDetails[];
  /** The cost details. */
  readonly costDetails?: CostDetailsCommon[];
  /** The savings details. */
  readonly savingsDetails?: SavingsDetailsCommon[];
  /** The confidence score. */
  readonly confidenceScore?: number;
}

export function targetSourcePairDeserializer(item: any): TargetSourcePair {
  return {
    sourceRef: item["sourceRef"],
    targetRef: item["targetRef"],
    sourceCount: item["sourceCount"],
    targetCount: item["targetCount"],
    migrationDetails: !item["migrationDetails"]
      ? item["migrationDetails"]
      : migrationDetailsDeserializer(item["migrationDetails"]),
    managementDetails: !item["managementDetails"]
      ? item["managementDetails"]
      : managementDetailsArrayDeserializer(item["managementDetails"]),
    costDetails: !item["costDetails"]
      ? item["costDetails"]
      : costDetailsCommonArrayDeserializer(item["costDetails"]),
    savingsDetails: !item["savingsDetails"]
      ? item["savingsDetails"]
      : savingsDetailsCommonArrayDeserializer(item["savingsDetails"]),
    confidenceScore: item["confidenceScore"],
  };
}

/** Migration details. */
export interface MigrationDetails {
  /** The readiness summary. */
  readonly readinessSummary?: NameValuePairCloudSuitabilityCommon[];
  /** The migration type */
  readonly migrationType?: MigrationType;
}

export function migrationDetailsDeserializer(item: any): MigrationDetails {
  return {
    readinessSummary: !item["readinessSummary"]
      ? item["readinessSummary"]
      : nameValuePairCloudSuitabilityCommonArrayDeserializer(item["readinessSummary"]),
    migrationType: item["migrationType"],
  };
}

export function nameValuePairCloudSuitabilityCommonArrayDeserializer(
  result: Array<NameValuePairCloudSuitabilityCommon>,
): any[] {
  return result.map((item) => {
    return nameValuePairCloudSuitabilityCommonDeserializer(item);
  });
}

/** The generic name value pair. */
export interface NameValuePairCloudSuitabilityCommon {
  /** The name. */
  readonly name?: CloudSuitabilityCommon;
  /** The value. */
  readonly value?: number;
}

export function nameValuePairCloudSuitabilityCommonDeserializer(
  item: any,
): NameValuePairCloudSuitabilityCommon {
  return {
    name: item["name"],
    value: item["value"],
  };
}

/** Migration Type */
export enum KnownMigrationType {
  /** Unknown - Migration Type */
  Unknown = "Unknown",
  /** Replatform - Migration Type */
  Replatform = "Replatform",
  /** Rehost - Migration Type */
  Rehost = "Rehost",
  /** Retain - Migration Type */
  Retain = "Retain",
  /** Rearchitect - Migration Type */
  Rearchitect = "Rearchitect",
}

/**
 * Migration Type \
 * {@link KnownMigrationType} can be used interchangeably with MigrationType,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Unknown**: Unknown - Migration Type \
 * **Replatform**: Replatform - Migration Type \
 * **Rehost**: Rehost - Migration Type \
 * **Retain**: Retain - Migration Type \
 * **Rearchitect**: Rearchitect - Migration Type
 */
export type MigrationType = string;

export function managementDetailsArrayDeserializer(result: Array<ManagementDetails>): any[] {
  return result.map((item) => {
    return managementDetailsDeserializer(item);
  });
}

/** Management details. */
export interface ManagementDetails {
  /** The management summary name. */
  readonly name?: AzureManagementOfferingType;
  /** The management suitability summary. */
  readonly readinessSummary?: NameValuePairCloudSuitabilityCommon[];
}

export function managementDetailsDeserializer(item: any): ManagementDetails {
  return {
    name: item["name"],
    readinessSummary: !item["readinessSummary"]
      ? item["readinessSummary"]
      : nameValuePairCloudSuitabilityCommonArrayDeserializer(item["readinessSummary"]),
  };
}

/** Azure management Offering type */
export enum KnownAzureManagementOfferingType {
  /** No - Azure management Offering type */
  No = "No",
  /** SCOMMI - Azure management Offering type */
  Scommi = "SCOMMI",
  /** AzMon - Azure management Offering type */
  AzMon = "AzMon",
  /** AUM - Azure management Offering type */
  AUM = "AUM",
  /** AzureBackup - Azure management Offering type */
  AzureBackup = "AzureBackup",
}

/**
 * Azure management Offering type \
 * {@link KnownAzureManagementOfferingType} can be used interchangeably with AzureManagementOfferingType,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **No**: No - Azure management Offering type \
 * **SCOMMI**: SCOMMI - Azure management Offering type \
 * **AzMon**: AzMon - Azure management Offering type \
 * **AUM**: AUM - Azure management Offering type \
 * **AzureBackup**: AzureBackup - Azure management Offering type
 */
export type AzureManagementOfferingType = string;

/** The response of a SqlAssessmentV3Summary list operation. */
export interface _SqlAssessmentV3SummaryListResult {
  /** The SqlAssessmentV3Summary items on this page */
  value: SqlAssessmentV3Summary[];
  /** The link to the next page of items */
  nextLink?: string;
}

export function _sqlAssessmentV3SummaryListResultDeserializer(
  item: any,
): _SqlAssessmentV3SummaryListResult {
  return {
    value: sqlAssessmentV3SummaryArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function sqlAssessmentV3SummaryArrayDeserializer(
  result: Array<SqlAssessmentV3Summary>,
): any[] {
  return result.map((item) => {
    return sqlAssessmentV3SummaryDeserializer(item);
  });
}

/** SQL Assessment REST resource. */
export interface SqlGraphAssessmentOptions extends ProxyResource {
  /** The resource-specific properties for this resource. */
  properties?: SqlGraphAssessmentOptionsProperties;
}

export function sqlGraphAssessmentOptionsDeserializer(item: any): SqlGraphAssessmentOptions {
  return {
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
    properties: !item["properties"]
      ? item["properties"]
      : sqlGraphAssessmentOptionsPropertiesDeserializer(item["properties"]),
  };
}

/** The properties of the assessment options. */
export interface SqlGraphAssessmentOptionsProperties {
  /** Gets or sets the edges. */
  edges: Record<string, SqlAssessmentOptionsOutboundEdgeGroup>;
}

export function sqlGraphAssessmentOptionsPropertiesDeserializer(
  item: any,
): SqlGraphAssessmentOptionsProperties {
  return {
    edges: sqlAssessmentOptionsOutboundEdgeGroupRecordDeserializer(item["edges"]),
  };
}

export function sqlAssessmentOptionsOutboundEdgeGroupRecordDeserializer(
  item: Record<string, any>,
): Record<string, SqlAssessmentOptionsOutboundEdgeGroup> {
  const result: Record<string, any> = {};
  Object.keys(item).map((key) => {
    result[key] = !item[key]
      ? item[key]
      : sqlAssessmentOptionsOutboundEdgeGroupDeserializer(item[key]);
  });
  return result;
}

/** A class that represents the outbound edges from a given node. */
export interface SqlAssessmentOptionsOutboundEdgeGroup {
  /** Gets or sets the Azure Locations. */
  targetLocations: AzureLocation[];
  /** Gets or sets the Azure Currency. */
  currencies: AzureCurrency[];
  /** Gets or sets the Assessment Savings Options. */
  savingsOptions: SavingsOptions[];
  /** Gets or sets the Licensing Program. */
  licensingProgram: LicensingProgram[];
  /** Gets or sets the Azure SQL Compute tiers. */
  computeTiers: ComputeTier[];
  /** Gets or sets the Azure SQL Hardware generations. */
  hardwareGenerations: HardwareGeneration[];
  /** Gets or sets the Azure SQL target types. */
  targetTypes: TargetType[];
  /** Gets or sets the Azure SQL service tiers. */
  serviceTiers: AzureSqlServiceTier[];
  /** Gets or sets the Azure VM families. */
  azureVmFamilies: AzureVmFamily[];
  /** Gets or sets the Azure VM family categories. */
  azureVmFamilyCategories: VmFamilyCategoryItem[];
  /** Gets or sets the premium disk support. */
  premiumDiskSupport: PremiumDiskSupport[];
  /** Gets or sets the Azure Offer Code. */
  azureOfferCode: AzureOffer[];
  /** Gets or sets the Azure Offer Code. */
  azureOfferCodeForVm: AzureOffer[];
}

export function sqlAssessmentOptionsOutboundEdgeGroupDeserializer(
  item: any,
): SqlAssessmentOptionsOutboundEdgeGroup {
  return {
    targetLocations: item["targetLocations"].map((p: any) => {
      return p;
    }),
    currencies: item["currencies"].map((p: any) => {
      return p;
    }),
    savingsOptions: item["savingsOptions"].map((p: any) => {
      return p;
    }),
    licensingProgram: item["licensingProgram"].map((p: any) => {
      return p;
    }),
    computeTiers: item["computeTiers"].map((p: any) => {
      return p;
    }),
    hardwareGenerations: item["hardwareGenerations"].map((p: any) => {
      return p;
    }),
    targetTypes: item["targetTypes"].map((p: any) => {
      return p;
    }),
    serviceTiers: item["serviceTiers"].map((p: any) => {
      return p;
    }),
    azureVmFamilies: item["azureVmFamilies"].map((p: any) => {
      return p;
    }),
    azureVmFamilyCategories: item["azureVmFamilyCategories"].map((p: any) => {
      return p;
    }),
    premiumDiskSupport: item["premiumDiskSupport"].map((p: any) => {
      return p;
    }),
    azureOfferCode: item["azureOfferCode"].map((p: any) => {
      return p;
    }),
    azureOfferCodeForVm: item["azureOfferCodeForVm"].map((p: any) => {
      return p;
    }),
  };
}

/** Hardware Generation */
export enum KnownHardwareGeneration {
  /** Unknown - Hardware Generation */
  Unknown = "Unknown",
  /** Automatic - Hardware Generation */
  Automatic = "Automatic",
  /** Gen5- Hardware Generation */
  Gen5 = "Gen5",
  /** Fsv2_series */
  Fsv2Series = "Fsv2_series",
  /** M_series */
  MSeries = "M_series",
  /** DC_series */
  DCSeries = "DC_series",
}

/**
 * Hardware Generation \
 * {@link KnownHardwareGeneration} can be used interchangeably with HardwareGeneration,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Unknown**: Unknown - Hardware Generation \
 * **Automatic**: Automatic - Hardware Generation \
 * **Gen5**: Gen5- Hardware Generation \
 * **Fsv2_series**: Fsv2_series \
 * **M_series**: M_series \
 * **DC_series**: DC_series
 */
export type HardwareGeneration = string;

/** Azure Sql Service Tier */
export enum KnownAzureSqlServiceTier {
  /** Unknown Azure Sql Service Tier */
  Unknown = "Unknown",
  /** Automatic Azure Sql Service Tier */
  Automatic = "Automatic",
  /** GeneralPurpose Azure Sql Service Tier */
  GeneralPurpose = "GeneralPurpose",
  /** BusinessCritical Azure Sql Service Tier */
  BusinessCritical = "BusinessCritical",
  /** HyperScale Azure Sql Service Tier */
  HyperScale = "HyperScale",
}

/**
 * Azure Sql Service Tier \
 * {@link KnownAzureSqlServiceTier} can be used interchangeably with AzureSqlServiceTier,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Unknown**: Unknown Azure Sql Service Tier \
 * **Automatic**: Automatic Azure Sql Service Tier \
 * **GeneralPurpose**: GeneralPurpose Azure Sql Service Tier \
 * **BusinessCritical**: BusinessCritical Azure Sql Service Tier \
 * **HyperScale**: HyperScale Azure Sql Service Tier
 */
export type AzureSqlServiceTier = string;

/** Vm Family Category Item */
export enum KnownVmFamilyCategoryItem {
  /** Unknown - Vm Family Category Item */
  Unknown = "Unknown",
  /** GeneralPurpose Vm Family Category Item */
  GeneralPurpose = "GeneralPurpose",
  /** ComputeOptimized Vm Family Category Item */
  ComputeOptimized = "ComputeOptimized",
  /** MemoryOptimized Vm Family Category Item */
  MemoryOptimized = "MemoryOptimized",
  /** StorageOptimized Vm Family Category Item */
  StorageOptimized = "StorageOptimized",
  /** GpuOptimized Vm Family Category Item */
  GpuOptimized = "GpuOptimized",
  /** HighPerformanceCompute Vm Family Category Item */
  HighPerformanceCompute = "HighPerformanceCompute",
  /** SupportsPremiumStorage Vm Family Category Item */
  SupportsPremiumStorage = "SupportsPremiumStorage",
  /** Confidential Vm Family Category Item */
  Confidential = "Confidential",
  /** SupportsUltraDiskStorage Vm Family Category Item */
  SupportsUltraDiskStorage = "SupportsUltraDiskStorage",
}

/**
 * Vm Family Category Item \
 * {@link KnownVmFamilyCategoryItem} can be used interchangeably with VmFamilyCategoryItem,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Unknown**: Unknown - Vm Family Category Item \
 * **GeneralPurpose**: GeneralPurpose Vm Family Category Item \
 * **ComputeOptimized**: ComputeOptimized Vm Family Category Item \
 * **MemoryOptimized**: MemoryOptimized Vm Family Category Item \
 * **StorageOptimized**: StorageOptimized Vm Family Category Item \
 * **GpuOptimized**: GpuOptimized Vm Family Category Item \
 * **HighPerformanceCompute**: HighPerformanceCompute Vm Family Category Item \
 * **SupportsPremiumStorage**: SupportsPremiumStorage Vm Family Category Item \
 * **Confidential**: Confidential Vm Family Category Item \
 * **SupportsUltraDiskStorage**: SupportsUltraDiskStorage Vm Family Category Item
 */
export type VmFamilyCategoryItem = string;

/** Premium Disk Support */
export enum KnownPremiumDiskSupport {
  /** Premium Disk Supported */
  PremiumDiskSupported = "PremiumDiskSupported",
  /** Premium Disk Not Supported */
  PremiumDiskNotSupported = "PremiumDiskNotSupported",
}

/**
 * Premium Disk Support \
 * {@link KnownPremiumDiskSupport} can be used interchangeably with PremiumDiskSupport,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **PremiumDiskSupported**: Premium Disk Supported \
 * **PremiumDiskNotSupported**: Premium Disk Not Supported
 */
export type PremiumDiskSupport = string;

/** The response of a SqlGraphAssessmentOptions list operation. */
export interface _SqlGraphAssessmentOptionsListResult {
  /** The SqlGraphAssessmentOptions items on this page */
  value: SqlGraphAssessmentOptions[];
  /** The link to the next page of items */
  nextLink?: string;
}

export function _sqlGraphAssessmentOptionsListResultDeserializer(
  item: any,
): _SqlGraphAssessmentOptionsListResult {
  return {
    value: sqlGraphAssessmentOptionsArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function sqlGraphAssessmentOptionsArrayDeserializer(
  result: Array<SqlGraphAssessmentOptions>,
): any[] {
  return result.map((item) => {
    return sqlGraphAssessmentOptionsDeserializer(item);
  });
}

/** API Versions for Sql Assessment Resource. */
export enum KnownSqlApiVersions {
  /** 2024-03-03-preview API Version. */
  V20240303Preview = "2024-03-03-preview",
}
