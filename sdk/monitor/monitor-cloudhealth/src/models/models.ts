// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

/*
 * This file contains only generated model types and their (de)serializers.
 * Disable the following rules for internal models with '_' prefix and deserializers which require 'any' for raw JSON input.
 */
/* eslint-disable @typescript-eslint/naming-convention */
/* eslint-disable @typescript-eslint/explicit-module-boundary-types */
import type { ErrorModel } from "@azure-rest/core-client";

/** Health state of the requested health model, echoed by data-plane operations. */
export interface QueryEchoResult {
  /**
   * Persisted resource name of the health model root entity.
   * Always use this field directly and never parse the model identifier to derive entity identity.
   */
  rootEntityName: string;
  /** True when a health model exists for the requested id. */
  healthModelExists: boolean;
  /** Health state of the health model; omitted when the health model does not exist. */
  healthModelState?: HealthState;
}

export function queryEchoResultDeserializer(item: any): QueryEchoResult {
  return {
    rootEntityName: item["rootEntityName"],
    healthModelExists: item["healthModelExists"],
    healthModelState: item["healthModelState"],
  };
}

/** Health state */
export enum KnownHealthState {
  /** Healthy status */
  Healthy = "Healthy",
  /** Degraded status */
  Degraded = "Degraded",
  /** Unhealthy status */
  Unhealthy = "Unhealthy",
  /** Unknown status */
  Unknown = "Unknown",
}

/**
 * Health state \
 * {@link KnownHealthState} can be used interchangeably with HealthState,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Healthy**: Healthy status \
 * **Degraded**: Degraded status \
 * **Unhealthy**: Unhealthy status \
 * **Unknown**: Unknown status
 */
export type HealthState = string;

/** Returned when a data-plane request fails. */
export interface EntityDiagnosticDefaultError {
  /** The error object. */
  error: ErrorModel;
}

export function entityDiagnosticDefaultErrorDeserializer(item: any): EntityDiagnosticDefaultError {
  return {
    error: item["error"],
  };
}

/** Health-state transitions recorded for an entity, returned as a pageable result. */
export interface _EntityTransitionHistoryPage {
  /** The health-state transitions, ordered newest first. */
  value: HealthStateTransition[];
  /** The full URI to fetch the next page of results; absent when there is no next page. */
  nextLink?: string;
}

export function _entityTransitionHistoryPageDeserializer(item: any): _EntityTransitionHistoryPage {
  return {
    value: healthStateTransitionArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function healthStateTransitionArrayDeserializer(
  result: Array<HealthStateTransition>,
): any[] {
  return result.map((item) => {
    return healthStateTransitionDeserializer(item);
  });
}

/** A health state transition record */
export interface HealthStateTransition {
  /** Previous health state before the transition */
  previousState: HealthState;
  /** New health state after the transition */
  newState: HealthState;
  /** Timestamp when the transition occurred */
  occurredAt: Date;
  /** Opaque historical transition text recorded at event time; clients must treat this as descriptive history, not a typed current-state reason. */
  reason?: string;
}

export function healthStateTransitionDeserializer(item: any): HealthStateTransition {
  return {
    previousState: item["previousState"],
    newState: item["newState"],
    occurredAt: new Date(item["occurredAt"]),
    reason: item["reason"],
  };
}

/** Current diagnostic snapshot for an entity. */
export interface EntityDiagnosticSnapshot {
  /** Name of the entity represented by this diagnostic snapshot. */
  readonly entityName: string;
  /** Current health state of the entity. */
  healthState: HealthState;
  /** Timestamp when the current health state became active (UTC), when known. */
  lastHealthTransitionAt?: Date;
  /** Typed reason for the current health-state transition, when available. */
  lastHealthTransitionReason?: EntityTransitionReason;
  /** Current impact classification of the entity. */
  impact: EntityImpact;
  /** Signal inputs currently contributing to the entity health evaluation. */
  signalInputs: EntityDiagnosticHealthInput[];
  /** Dependency inputs currently contributing to the entity health evaluation. */
  dependencyInputs: EntityDiagnosticHealthInput[];
  /** Effective dependency aggregation currently applied to dependency inputs. */
  effectiveDependencyAggregation: EntityDiagnosticEffectiveAggregation;
  /** Signal-aggregation groups considered in the current health evaluation. */
  signalAggregationGroups: EntityDiagnosticSignalAggregationGroup[];
  /** Optional set of labels (key-value pairs) */
  tags?: Record<string, string>;
}

export function entityDiagnosticSnapshotDeserializer(item: any): EntityDiagnosticSnapshot {
  return {
    entityName: item["entityName"],
    healthState: item["healthState"],
    lastHealthTransitionAt: !item["lastHealthTransitionAt"]
      ? item["lastHealthTransitionAt"]
      : new Date(item["lastHealthTransitionAt"]),
    lastHealthTransitionReason: item["lastHealthTransitionReason"],
    impact: item["impact"],
    signalInputs: entityDiagnosticHealthInputArrayDeserializer(item["signalInputs"]),
    dependencyInputs: entityDiagnosticHealthInputArrayDeserializer(item["dependencyInputs"]),
    effectiveDependencyAggregation: entityDiagnosticEffectiveAggregationDeserializer(
      item["effectiveDependencyAggregation"],
    ),
    signalAggregationGroups: entityDiagnosticSignalAggregationGroupArrayDeserializer(
      item["signalAggregationGroups"],
    ),
    tags: !item["tags"]
      ? item["tags"]
      : Object.fromEntries(Object.entries(item["tags"]).map(([k, p]: [string, any]) => [k, p])),
  };
}

/** Reason recorded for the current entity's most recent composite health-state transition. The service emits documented values; the open string form lets clients retain future named values. */
export enum KnownEntityTransitionReason {
  /** Transition caused by an inbound signal transition. */
  SignalTransition = "SignalTransition",
  /** Transition caused by signal expiration. */
  SignalExpiration = "SignalExpiration",
  /** Transition caused by signal deletion. */
  SignalDeletion = "SignalDeletion",
  /** Transition caused by a child-entity transition. */
  ChildEntityTransition = "ChildEntityTransition",
  /** Transition caused by child-entity deletion. */
  ChildEntityDeletion = "ChildEntityDeletion",
  /** Transition caused by dependency aggregation configuration changes. */
  DependencyConfigChanged = "DependencyConfigChanged",
  /** Transition caused by signal-aggregation configuration changes. */
  SignalAggregationConfigChanged = "SignalAggregationConfigChanged",
}

/**
 * Reason recorded for the current entity's most recent composite health-state transition. The service emits documented values; the open string form lets clients retain future named values. \
 * {@link KnownEntityTransitionReason} can be used interchangeably with EntityTransitionReason,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **SignalTransition**: Transition caused by an inbound signal transition. \
 * **SignalExpiration**: Transition caused by signal expiration. \
 * **SignalDeletion**: Transition caused by signal deletion. \
 * **ChildEntityTransition**: Transition caused by a child-entity transition. \
 * **ChildEntityDeletion**: Transition caused by child-entity deletion. \
 * **DependencyConfigChanged**: Transition caused by dependency aggregation configuration changes. \
 * **SignalAggregationConfigChanged**: Transition caused by signal-aggregation configuration changes.
 */
export type EntityTransitionReason = string;

/** How an entity's health is transformed when propagated to its parent. The service emits documented values; the open string form lets clients retain future named values. */
export enum KnownEntityImpact {
  /** Propagate the entity health state unchanged. */
  Standard = "Standard",
  /** Reduce Degraded to Healthy and Unhealthy to Degraded before propagation; Healthy and Unknown remain unchanged. */
  Limited = "Limited",
  /** Propagate Degraded or Unhealthy as Healthy; Healthy and Unknown remain unchanged. */
  Suppressed = "Suppressed",
}

/**
 * How an entity's health is transformed when propagated to its parent. The service emits documented values; the open string form lets clients retain future named values. \
 * {@link KnownEntityImpact} can be used interchangeably with EntityImpact,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Standard**: Propagate the entity health state unchanged. \
 * **Limited**: Reduce Degraded to Healthy and Unhealthy to Degraded before propagation; Healthy and Unknown remain unchanged. \
 * **Suppressed**: Propagate Degraded or Unhealthy as Healthy; Healthy and Unknown remain unchanged.
 */
export type EntityImpact = string;

export function entityDiagnosticHealthInputArrayDeserializer(
  result: Array<EntityDiagnosticHealthInput>,
): any[] {
  return result.map((item) => {
    return entityDiagnosticHealthInputDeserializer(item);
  });
}

/** Name and effective health state of a diagnostic input member. */
export interface EntityDiagnosticHealthInput {
  /** Name of the contributing entity or signal. */
  name: string;
  /** Effective health state contributed by this input. */
  effectiveHealthState: HealthState;
}

export function entityDiagnosticHealthInputDeserializer(item: any): EntityDiagnosticHealthInput {
  return {
    name: item["name"],
    effectiveHealthState: item["effectiveHealthState"],
  };
}

/** Effective aggregation details applied by the service. */
export interface EntityDiagnosticEffectiveAggregation {
  /** Aggregation configuration that was applied. */
  configuration: EntityDiagnosticAggregationConfiguration;
  /** How the effective aggregation was resolved. */
  resolution: EntityDiagnosticAggregationResolution;
}

export function entityDiagnosticEffectiveAggregationDeserializer(
  item: any,
): EntityDiagnosticEffectiveAggregation {
  return {
    configuration: entityDiagnosticAggregationConfigurationDeserializer(item["configuration"]),
    resolution: item["resolution"],
  };
}

/** Aggregation configuration used by diagnostics for a dependency or signal group. */
export interface EntityDiagnosticAggregationConfiguration {
  /** Aggregation algorithm used to combine member health states. */
  aggregationType: AggregationType;
  /** Optional degraded threshold used when the aggregation algorithm supports thresholds. */
  degradedThreshold?: number;
  /** Optional unhealthy threshold used when the aggregation algorithm supports thresholds. */
  unhealthyThreshold?: number;
  /** Optional threshold unit used when thresholds are provided. */
  unit?: AggregationUnit;
  /** Unknown-input handling flag for threshold strategies: inert for WorstOf, always ignored for BestOf, and for MinHealthy/MaxNotHealthy controls Unknown inclusion in counts/percentages (and their denominator). */
  ignoreUnknown: boolean;
}

export function entityDiagnosticAggregationConfigurationDeserializer(
  item: any,
): EntityDiagnosticAggregationConfiguration {
  return {
    aggregationType: item["aggregationType"],
    degradedThreshold: item["degradedThreshold"],
    unhealthyThreshold: item["unhealthyThreshold"],
    unit: item["unit"],
    ignoreUnknown: item["ignoreUnknown"],
  };
}

/** Strategy used to combine a set of health inputs. The service emits documented values; the open string form lets clients retain future named values. */
export enum KnownAggregationType {
  /** Select the greatest-severity member health state, where severity order is Unknown, then Healthy, then Degraded, then Unhealthy. */
  WorstOf = "WorstOf",
  /** Select the least-severe non-Unknown member health state; Unknown is always excluded. */
  BestOf = "BestOf",
  /** Apply Healthy-count/percentage thresholds over included inputs: at or below the unhealthy threshold yields Unhealthy; otherwise at or below the degraded threshold yields Degraded; otherwise Healthy. */
  MinHealthy = "MinHealthy",
  /** Apply non-Healthy-count/percentage thresholds over included inputs: at or above the unhealthy threshold yields Unhealthy; otherwise at or above the degraded threshold yields Degraded; otherwise Healthy. */
  MaxNotHealthy = "MaxNotHealthy",
}

/**
 * Strategy used to combine a set of health inputs. The service emits documented values; the open string form lets clients retain future named values. \
 * {@link KnownAggregationType} can be used interchangeably with AggregationType,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **WorstOf**: Select the greatest-severity member health state, where severity order is Unknown, then Healthy, then Degraded, then Unhealthy. \
 * **BestOf**: Select the least-severe non-Unknown member health state; Unknown is always excluded. \
 * **MinHealthy**: Apply Healthy-count\/percentage thresholds over included inputs: at or below the unhealthy threshold yields Unhealthy; otherwise at or below the degraded threshold yields Degraded; otherwise Healthy. \
 * **MaxNotHealthy**: Apply non-Healthy-count\/percentage thresholds over included inputs: at or above the unhealthy threshold yields Unhealthy; otherwise at or above the degraded threshold yields Degraded; otherwise Healthy.
 */
export type AggregationType = string;

/** Unit applied to threshold-bearing aggregation strategies. The service emits documented values; the open string form lets clients retain future named values. */
export enum KnownAggregationUnit {
  /** Thresholds are interpreted as absolute counts of included inputs. */
  Absolute = "Absolute",
  /** Thresholds are interpreted as percentages of included inputs. */
  Percentage = "Percentage",
}

/**
 * Unit applied to threshold-bearing aggregation strategies. The service emits documented values; the open string form lets clients retain future named values. \
 * {@link KnownAggregationUnit} can be used interchangeably with AggregationUnit,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Absolute**: Thresholds are interpreted as absolute counts of included inputs. \
 * **Percentage**: Thresholds are interpreted as percentages of included inputs.
 */
export type AggregationUnit = string;

/** How the effective aggregation configuration was resolved for diagnostics. */
export enum KnownEntityDiagnosticAggregationResolution {
  /** The service applied an implicit default because no explicit configuration was present. */
  ImplicitDefault = "ImplicitDefault",
  /** The service used an explicitly configured aggregation. */
  Configured = "Configured",
  /** The service used a fallback aggregation because configuration could not be applied directly. */
  Fallback = "Fallback",
}

/**
 * How the effective aggregation configuration was resolved for diagnostics. \
 * {@link KnownEntityDiagnosticAggregationResolution} can be used interchangeably with EntityDiagnosticAggregationResolution,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **ImplicitDefault**: The service applied an implicit default because no explicit configuration was present. \
 * **Configured**: The service used an explicitly configured aggregation. \
 * **Fallback**: The service used a fallback aggregation because configuration could not be applied directly.
 */
export type EntityDiagnosticAggregationResolution = string;

export function entityDiagnosticSignalAggregationGroupArrayDeserializer(
  result: Array<EntityDiagnosticSignalAggregationGroup>,
): any[] {
  return result.map((item) => {
    return entityDiagnosticSignalAggregationGroupDeserializer(item);
  });
}

/** Diagnostic details for one signal-aggregation group. */
export interface EntityDiagnosticSignalAggregationGroup {
  /** Name of the signal-aggregation group. */
  name: string;
  /** Configured signal names for this group, preserving names exactly as configured (including spelling and occurrences). */
  members: string[];
  /** Effective aggregation applied to this group. */
  effectiveAggregation: EntityDiagnosticEffectiveAggregation;
  /** Aggregated health state produced for this group. */
  aggregatedHealthState: HealthState;
  /** Configured signal names that could not be resolved; names are preserved as configured (including spelling and occurrences) and are absent from active signals. */
  unresolvedMembers: string[];
}

export function entityDiagnosticSignalAggregationGroupDeserializer(
  item: any,
): EntityDiagnosticSignalAggregationGroup {
  return {
    name: item["name"],
    members: item["members"].map((p: any) => {
      return p;
    }),
    effectiveAggregation: entityDiagnosticEffectiveAggregationDeserializer(
      item["effectiveAggregation"],
    ),
    aggregatedHealthState: item["aggregatedHealthState"],
    unresolvedMembers: item["unresolvedMembers"].map((p: any) => {
      return p;
    }),
  };
}

/** One page of a bounded entity diagnosis. */
export interface _EntityDiagnosisResult {
  /** Diagnosis fragments on this page. */
  value: EntityDiagnosisFragment[];
  /** URI of the next page, preserving entity, api-version, maxDepth and timestamp. Sole indicator of more pages; absent on the last page. */
  nextLink?: string;
}

export function _entityDiagnosisResultDeserializer(item: any): _EntityDiagnosisResult {
  return {
    value: entityDiagnosisFragmentArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function entityDiagnosisFragmentArrayDeserializer(
  result: Array<EntityDiagnosisFragment>,
): any[] {
  return result.map((item) => {
    return entityDiagnosisFragmentDeserializer(item);
  });
}

/** A diagnosis fragment in the entity diagnosis response. */
export interface EntityDiagnosisFragment {
  /** Entity name represented by this diagnosis fragment. */
  entityName: string;
  /** Entity diagnosis evidence for this fragment. */
  evidence: EntityDiagnosisEntityEvidence;
  /** Parent entity name for nested evidence fragments, when applicable. */
  parentEntityName?: string;
  /** Health-state contribution from the fragment to its parent, when applicable. */
  contributedHealthState?: HealthState;
  /** Names of this entity's configured dependencies that are not causal contributors to its diagnosed state. Computed over the complete dependency set before any response paging or fragment slicing, so it is complete on every returned fragment; names only, and empty when none qualify. */
  nonContributingDependencyNames: string[];
  /** Azure resource ID of this entity when it is configured with a qualifying Azure resource; omitted otherwise. */
  azureResourceId?: string;
  /** Optional set of labels (key-value pairs) */
  tags?: Record<string, string>;
}

export function entityDiagnosisFragmentDeserializer(item: any): EntityDiagnosisFragment {
  return {
    entityName: item["entityName"],
    evidence: entityDiagnosisEntityEvidenceDeserializer(item["evidence"]),
    parentEntityName: item["parentEntityName"],
    contributedHealthState: item["contributedHealthState"],
    nonContributingDependencyNames: item["nonContributingDependencyNames"].map((p: any) => {
      return p;
    }),
    azureResourceId: item["azureResourceId"],
    tags: !item["tags"]
      ? item["tags"]
      : Object.fromEntries(Object.entries(item["tags"]).map(([k, p]: [string, any]) => [k, p])),
  };
}

/** Entity-level diagnosis evidence. */
export interface EntityDiagnosisEntityEvidence {
  /** Observed health state for the entity. */
  healthState: HealthState;
  /** Timestamp when the current health state became active (UTC), when known. */
  lastHealthTransitionAt?: Date;
  /** Outcome that explains how this entity health state was derived. */
  outcome: EntityDiagnosisOutcome;
  /** Input categories that determined this entity's diagnosed health state. */
  determiningInputCategories: EntityDiagnosisDeterminingInputCategory[];
  /** Signal evidence contributing to the entity diagnosis. */
  signals: EntityDiagnosisSignalEvidence[];
  /** Dependency evidence contributing to the entity diagnosis. */
  dependencies: EntityDiagnosisDependencyEvidence[];
  /** Dependency aggregation evidence explaining how dependency inputs were combined. */
  dependencyAggregation?: EntityDiagnosisAggregationEvidence;
  /** Causal signal-group aggregation evidence for groups that contributed to the entity state. */
  signalGroupAggregations: EntityDiagnosisSignalGroupAggregationEvidence[];
}

export function entityDiagnosisEntityEvidenceDeserializer(
  item: any,
): EntityDiagnosisEntityEvidence {
  return {
    healthState: item["healthState"],
    lastHealthTransitionAt: !item["lastHealthTransitionAt"]
      ? item["lastHealthTransitionAt"]
      : new Date(item["lastHealthTransitionAt"]),
    outcome: item["outcome"],
    determiningInputCategories: item["determiningInputCategories"].map((p: any) => {
      return p;
    }),
    signals: entityDiagnosisSignalEvidenceArrayDeserializer(item["signals"]),
    dependencies: entityDiagnosisDependencyEvidenceArrayDeserializer(item["dependencies"]),
    dependencyAggregation: !item["dependencyAggregation"]
      ? item["dependencyAggregation"]
      : entityDiagnosisAggregationEvidenceDeserializer(item["dependencyAggregation"]),
    signalGroupAggregations: entityDiagnosisSignalGroupAggregationEvidenceArrayDeserializer(
      item["signalGroupAggregations"],
    ),
  };
}

/** Outcome of evaluating an entity's health evidence. */
export enum KnownEntityDiagnosisOutcome {
  /** The entity health state is derived from contributing signal/dependency inputs and aggregation results. */
  ContributingInputsAndAggregation = "ContributingInputsAndAggregation",
  /** The entity health state is determined by aggregation configuration without active non-healthy contributors. */
  AggregationOnly = "AggregationOnly",
  /** No active degradation exists for the entity at observation time. */
  NoActiveDegradation = "NoActiveDegradation",
  /** The entity health state cannot be determined from available data. */
  HealthUnknown = "HealthUnknown",
  /** Evaluation is pending and has not yet produced final evidence. */
  EvaluationPending = "EvaluationPending",
}

/**
 * Outcome of evaluating an entity's health evidence. \
 * {@link KnownEntityDiagnosisOutcome} can be used interchangeably with EntityDiagnosisOutcome,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **ContributingInputsAndAggregation**: The entity health state is derived from contributing signal\/dependency inputs and aggregation results. \
 * **AggregationOnly**: The entity health state is determined by aggregation configuration without active non-healthy contributors. \
 * **NoActiveDegradation**: No active degradation exists for the entity at observation time. \
 * **HealthUnknown**: The entity health state cannot be determined from available data. \
 * **EvaluationPending**: Evaluation is pending and has not yet produced final evidence.
 */
export type EntityDiagnosisOutcome = string;

/** Category of input that determined an aggregation outcome. */
export enum KnownEntityDiagnosisDeterminingInputCategory {
  /** A direct signal input determined the aggregation outcome. */
  Signal = "Signal",
  /** A signal-group aggregation input determined the aggregation outcome. */
  SignalGroup = "SignalGroup",
  /** A dependency input determined the aggregation outcome. */
  Dependency = "Dependency",
}

/**
 * Category of input that determined an aggregation outcome. \
 * {@link KnownEntityDiagnosisDeterminingInputCategory} can be used interchangeably with EntityDiagnosisDeterminingInputCategory,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Signal**: A direct signal input determined the aggregation outcome. \
 * **SignalGroup**: A signal-group aggregation input determined the aggregation outcome. \
 * **Dependency**: A dependency input determined the aggregation outcome.
 */
export type EntityDiagnosisDeterminingInputCategory = string;

export function entityDiagnosisSignalEvidenceArrayDeserializer(
  result: Array<EntityDiagnosisSignalEvidence>,
): any[] {
  return result.map((item) => {
    return entityDiagnosisSignalEvidenceDeserializer(item);
  });
}

/** Signal-level diagnosis evidence. */
export interface EntityDiagnosisSignalEvidence {
  /** Signal evidence kind. */
  kind: EntityDiagnosisSignalKind;
  /** Signal name when this evidence maps to a configured signal. */
  signalName?: string;
  /** Observed health state of the signal evidence. */
  healthState: HealthState;
  /** Signal history evidence when available. */
  history?: EntityDiagnosisSignalHistory;
}

export function entityDiagnosisSignalEvidenceDeserializer(
  item: any,
): EntityDiagnosisSignalEvidence {
  return {
    kind: item["kind"],
    signalName: item["signalName"],
    healthState: item["healthState"],
    history: !item["history"]
      ? item["history"]
      : entityDiagnosisSignalHistoryDeserializer(item["history"]),
  };
}

/** Kind of signal evidence emitted by diagnosis. */
export enum KnownEntityDiagnosisSignalKind {
  /** Evidence from a direct signal on the entity. */
  Signal = "Signal",
  /** Evidence from a nested health model signal projection. */
  NestedHealthModel = "NestedHealthModel",
  /** Configured signal reference that could not be resolved. */
  UnresolvedSignal = "UnresolvedSignal",
}

/**
 * Kind of signal evidence emitted by diagnosis. \
 * {@link KnownEntityDiagnosisSignalKind} can be used interchangeably with EntityDiagnosisSignalKind,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Signal**: Evidence from a direct signal on the entity. \
 * **NestedHealthModel**: Evidence from a nested health model signal projection. \
 * **UnresolvedSignal**: Configured signal reference that could not be resolved.
 */
export type EntityDiagnosisSignalKind = string;

/** Signal history attached to diagnosis evidence. */
export interface EntityDiagnosisSignalHistory {
  /** Availability status for signal history in the current response. */
  status: EntityDiagnosisSignalHistoryStatus;
  /** True when history has additional points not included in this response. */
  truncated: boolean;
  /** Signal history points included in this response, newest first. */
  value: EntityDiagnosisSignalHistoryPoint[];
}

export function entityDiagnosisSignalHistoryDeserializer(item: any): EntityDiagnosisSignalHistory {
  return {
    status: item["status"],
    truncated: item["truncated"],
    value: entityDiagnosisSignalHistoryPointArrayDeserializer(item["value"]),
  };
}

/** Availability status of signal history in diagnosis evidence. */
export enum KnownEntityDiagnosisSignalHistoryStatus {
  /** Signal history is available in the response. */
  Available = "Available",
  /** Signal history is unavailable for this signal. */
  Unavailable = "Unavailable",
  /** Signal history was limited due to evaluation budget constraints. */
  BudgetLimited = "BudgetLimited",
}

/**
 * Availability status of signal history in diagnosis evidence. \
 * {@link KnownEntityDiagnosisSignalHistoryStatus} can be used interchangeably with EntityDiagnosisSignalHistoryStatus,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Available**: Signal history is available in the response. \
 * **Unavailable**: Signal history is unavailable for this signal. \
 * **BudgetLimited**: Signal history was limited due to evaluation budget constraints.
 */
export type EntityDiagnosisSignalHistoryStatus = string;

export function entityDiagnosisSignalHistoryPointArrayDeserializer(
  result: Array<EntityDiagnosisSignalHistoryPoint>,
): any[] {
  return result.map((item) => {
    return entityDiagnosisSignalHistoryPointDeserializer(item);
  });
}

/** A single signal history point in diagnosis evidence. */
export interface EntityDiagnosisSignalHistoryPoint {
  /** Timestamp when the signal point occurred (UTC). */
  occurredAt: Date;
  /** Health state of the signal at this point. */
  healthState: HealthState;
  /** Numeric signal value at this point, when available. */
  value?: number;
}

export function entityDiagnosisSignalHistoryPointDeserializer(
  item: any,
): EntityDiagnosisSignalHistoryPoint {
  return {
    occurredAt: new Date(item["occurredAt"]),
    healthState: item["healthState"],
    value: item["value"],
  };
}

export function entityDiagnosisDependencyEvidenceArrayDeserializer(
  result: Array<EntityDiagnosisDependencyEvidence>,
): any[] {
  return result.map((item) => {
    return entityDiagnosisDependencyEvidenceDeserializer(item);
  });
}

/** Dependency-level diagnosis evidence. */
export interface EntityDiagnosisDependencyEvidence {
  /** Dependency entity name. */
  entityName: string;
  /** Health state contribution propagated from the dependency. */
  contributedHealthState: HealthState;
  /** Boundary classification when dependency evidence is not expanded. Omitted when the child fragment is on a later page. */
  boundary?: EntityDiagnosisDependencyBoundary;
  /** Azure resource ID of the dependency entity when it is configured with a qualifying Azure resource; omitted otherwise. Present for boundary dependencies even when no child fragment is returned. */
  azureResourceId?: string;
}

export function entityDiagnosisDependencyEvidenceDeserializer(
  item: any,
): EntityDiagnosisDependencyEvidence {
  return {
    entityName: item["entityName"],
    contributedHealthState: item["contributedHealthState"],
    boundary: item["boundary"],
    azureResourceId: item["azureResourceId"],
  };
}

/** Boundary classification for dependency traversal in diagnosis evidence. */
export enum KnownEntityDiagnosisDependencyBoundary {
  /** Dependency traversal encountered a cycle. */
  Cycle = "Cycle",
  /** Dependency was shared and traversal stopped to avoid duplication. */
  Shared = "Shared",
  /** Dependency health was unknown at observation time. */
  HealthUnknown = "HealthUnknown",
  /** Dependency evidence is deferred beyond this diagnosis continuation chain. Not used for routine page breaks. */
  Deferred = "Deferred",
  /** Dependency evidence was unavailable. */
  Unavailable = "Unavailable",
  /** Dependency edge was not expanded because the child lies beyond the requested maxDepth. */
  MaxDepth = "MaxDepth",
}

/**
 * Boundary classification for dependency traversal in diagnosis evidence. \
 * {@link KnownEntityDiagnosisDependencyBoundary} can be used interchangeably with EntityDiagnosisDependencyBoundary,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Cycle**: Dependency traversal encountered a cycle. \
 * **Shared**: Dependency was shared and traversal stopped to avoid duplication. \
 * **HealthUnknown**: Dependency health was unknown at observation time. \
 * **Deferred**: Dependency evidence is deferred beyond this diagnosis continuation chain. Not used for routine page breaks. \
 * **Unavailable**: Dependency evidence was unavailable. \
 * **MaxDepth**: Dependency edge was not expanded because the child lies beyond the requested maxDepth.
 */
export type EntityDiagnosisDependencyBoundary = string;

/** Bounded aggregation evidence explaining a computed diagnosis state. */
export interface EntityDiagnosisAggregationEvidence {
  /** Effective aggregation and provenance used for this computation. */
  effectiveAggregation: EntityDiagnosticEffectiveAggregation;
  /** Health state from applying the effective aggregation. */
  healthState: HealthState;
  /** Input counts that explain the aggregation outcome. */
  inputCounts: EntityDiagnosisAggregationInputCounts;
  /** Optional calculation details for the aggregation outcome. */
  calculation?: EntityDiagnosisAggregationCalculation;
}

export function entityDiagnosisAggregationEvidenceDeserializer(
  item: any,
): EntityDiagnosisAggregationEvidence {
  return {
    effectiveAggregation: entityDiagnosticEffectiveAggregationDeserializer(
      item["effectiveAggregation"],
    ),
    healthState: item["healthState"],
    inputCounts: entityDiagnosisAggregationInputCountsDeserializer(item["inputCounts"]),
    calculation: !item["calculation"]
      ? item["calculation"]
      : entityDiagnosisAggregationCalculationDeserializer(item["calculation"]),
  };
}

/** Input counts used by bounded aggregation evidence. */
export interface EntityDiagnosisAggregationInputCounts {
  /** Total configured inputs considered by the aggregation. */
  total: number;
  /** Inputs evaluated after Unknown-handling rules were applied. */
  evaluated: number;
  /** Inputs in a Healthy state from the complete pre-filter aggregation input population. */
  healthy: number;
  /** Inputs in a Degraded state from the complete pre-filter aggregation input population. */
  degraded: number;
  /** Inputs in an Unhealthy state from the complete pre-filter aggregation input population. */
  unhealthy: number;
  /** Inputs in an Unknown state from the complete pre-filter aggregation input population. */
  unknown: number;
}

export function entityDiagnosisAggregationInputCountsDeserializer(
  item: any,
): EntityDiagnosisAggregationInputCounts {
  return {
    total: item["total"],
    evaluated: item["evaluated"],
    healthy: item["healthy"],
    degraded: item["degraded"],
    unhealthy: item["unhealthy"],
    unknown: item["unknown"],
  };
}

/** Optional aggregation calculation details. */
export interface EntityDiagnosisAggregationCalculation {
  /** Metric used for the calculation. */
  metric: EntityDiagnosisAggregationMetric;
  /** Numeric value produced by the calculation, when available. */
  value?: number;
  /** Unit for threshold-based calculations, when available. */
  unit?: AggregationUnit;
  /** Optional lower/upper classification boundaries. */
  classificationBand?: EntityDiagnosisAggregationClassificationBand;
}

export function entityDiagnosisAggregationCalculationDeserializer(
  item: any,
): EntityDiagnosisAggregationCalculation {
  return {
    metric: item["metric"],
    value: item["value"],
    unit: item["unit"],
    classificationBand: !item["classificationBand"]
      ? item["classificationBand"]
      : entityDiagnosisAggregationClassificationBandDeserializer(item["classificationBand"]),
  };
}

/** Metric describing how the aggregation calculation was derived. */
export enum KnownEntityDiagnosisAggregationMetric {
  /** Worst contributed input health state. */
  WorstInputHealthState = "WorstInputHealthState",
  /** Best contributed input health state. */
  BestInputHealthState = "BestInputHealthState",
  /** Count of healthy evaluated inputs. */
  HealthyInputs = "HealthyInputs",
  /** Count of non-healthy evaluated inputs. */
  NotHealthyInputs = "NotHealthyInputs",
}

/**
 * Metric describing how the aggregation calculation was derived. \
 * {@link KnownEntityDiagnosisAggregationMetric} can be used interchangeably with EntityDiagnosisAggregationMetric,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **WorstInputHealthState**: Worst contributed input health state. \
 * **BestInputHealthState**: Best contributed input health state. \
 * **HealthyInputs**: Count of healthy evaluated inputs. \
 * **NotHealthyInputs**: Count of non-healthy evaluated inputs.
 */
export type EntityDiagnosisAggregationMetric = string;

/** Optional lower and upper classification boundaries for aggregation values. */
export interface EntityDiagnosisAggregationClassificationBand {
  /** Optional lower boundary for the classification. */
  lowerBound?: EntityDiagnosisAggregationBound;
  /** Optional upper boundary for the classification. */
  upperBound?: EntityDiagnosisAggregationBound;
}

export function entityDiagnosisAggregationClassificationBandDeserializer(
  item: any,
): EntityDiagnosisAggregationClassificationBand {
  return {
    lowerBound: !item["lowerBound"]
      ? item["lowerBound"]
      : entityDiagnosisAggregationBoundDeserializer(item["lowerBound"]),
    upperBound: !item["upperBound"]
      ? item["upperBound"]
      : entityDiagnosisAggregationBoundDeserializer(item["upperBound"]),
  };
}

/** Numeric boundary used by aggregation classification bands. */
export interface EntityDiagnosisAggregationBound {
  /** Boundary value. */
  value: number;
  /** True when the boundary value is inclusive. */
  inclusive: boolean;
}

export function entityDiagnosisAggregationBoundDeserializer(
  item: any,
): EntityDiagnosisAggregationBound {
  return {
    value: item["value"],
    inclusive: item["inclusive"],
  };
}

export function entityDiagnosisSignalGroupAggregationEvidenceArrayDeserializer(
  result: Array<EntityDiagnosisSignalGroupAggregationEvidence>,
): any[] {
  return result.map((item) => {
    return entityDiagnosisSignalGroupAggregationEvidenceDeserializer(item);
  });
}

/** Causal signal-group aggregation evidence for one contributing group. */
export interface EntityDiagnosisSignalGroupAggregationEvidence {
  /** Signal-aggregation group name. */
  name: string;
  /** Bounded aggregation evidence for this signal group. */
  aggregation: EntityDiagnosisAggregationEvidence;
}

export function entityDiagnosisSignalGroupAggregationEvidenceDeserializer(
  item: any,
): EntityDiagnosisSignalGroupAggregationEvidence {
  return {
    name: item["name"],
    aggregation: entityDiagnosisAggregationEvidenceDeserializer(item["aggregation"]),
  };
}

/** Health-state periods overlapping the requested window, newest first. */
export interface _EntityHealthStateHistoryPage {
  /** The health-state periods, ordered newest first. */
  value: EntityHealthStatePeriod[];
  /** The full URI to fetch the next page of results; absent when there is no next page. */
  nextLink?: string;
}

export function _entityHealthStateHistoryPageDeserializer(
  item: any,
): _EntityHealthStateHistoryPage {
  return {
    value: entityHealthStatePeriodArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function entityHealthStatePeriodArrayDeserializer(
  result: Array<EntityHealthStatePeriod>,
): any[] {
  return result.map((item) => {
    return entityHealthStatePeriodDeserializer(item);
  });
}

/** A contiguous interval during which the entity held a single health state. */
export interface EntityHealthStatePeriod {
  /** Health state held during this period. */
  healthState: HealthState;
  /**
   * When this state became active (UTC). Omitted when the state was already active at the
   * earliest point observable from retained data — i.e. its true start is older than the
   * ~30-day data-retention window, predates the entity's first recorded transition, or lies
   * beyond the result cap.
   */
  startAt?: Date;
  /**
   * When the entity transitioned away from this state (UTC). Omitted when the state is still
   * active now (no later transition recorded).
   */
  endAt?: Date;
}

export function entityHealthStatePeriodDeserializer(item: any): EntityHealthStatePeriod {
  return {
    healthState: item["healthState"],
    startAt: !item["startAt"] ? item["startAt"] : new Date(item["startAt"]),
    endAt: !item["endAt"] ? item["endAt"] : new Date(item["endAt"]),
  };
}

/** Health analysis for an entity over the requested lookback windows. */
export interface EntityHealthAnalysisQueryResult {
  /** The analysis results, in the same order as the requested lookbacks. */
  value: EntityHealthAnalysisResult[];
}

export function entityHealthAnalysisQueryResultDeserializer(
  item: any,
): EntityHealthAnalysisQueryResult {
  return {
    value: entityHealthAnalysisResultArrayDeserializer(item["value"]),
  };
}

export function entityHealthAnalysisResultArrayDeserializer(
  result: Array<EntityHealthAnalysisResult>,
): any[] {
  return result.map((item) => {
    return entityHealthAnalysisResultDeserializer(item);
  });
}

/** Health-state durations and evaluation of the entity's configured Health Objective for one lookback window. */
export interface EntityHealthAnalysisResult {
  /** Requested ISO 8601 lookback duration. */
  lookback: string;
  /** Inclusive start of the requested analysis window; `endAt - lookback`. */
  startAt: Date;
  /** Effective exclusive end of the requested analysis window. */
  endAt: Date;
  /** Health-state durations observed within the window; every state is present, including zero-valued ones. */
  stateDurations: EntityHealthStateDurations;
  /** Health-objective calculation for the requested window. */
  objective: EntityHealthObjectiveAnalysis;
}

export function entityHealthAnalysisResultDeserializer(item: any): EntityHealthAnalysisResult {
  return {
    lookback: item["lookback"],
    startAt: new Date(item["startAt"]),
    endAt: new Date(item["endAt"]),
    stateDurations: entityHealthStateDurationsDeserializer(item["stateDurations"]),
    objective: entityHealthObjectiveAnalysisDeserializer(item["objective"]),
  };
}

/** Time spent in each health state within an analysis window. */
export interface EntityHealthStateDurations {
  /** Duration spent Healthy. */
  healthy: string;
  /** Duration spent Degraded. */
  degraded: string;
  /** Duration spent Unhealthy. */
  unhealthy: string;
  /** Duration spent Unknown. */
  unknown: string;
}

export function entityHealthStateDurationsDeserializer(item: any): EntityHealthStateDurations {
  return {
    healthy: item["healthy"],
    degraded: item["degraded"],
    unhealthy: item["unhealthy"],
    unknown: item["unknown"],
  };
}

/** Health-objective calculation for one analysis window. */
export interface EntityHealthObjectiveAnalysis {
  /**
   * Point in time whose entity configuration supplied `healthObjective`: the `timestamp` query parameter
   * when supplied, otherwise the current service time. Only the objective is resolved at this instant.
   */
  timestamp: Date;
  /** Whether the objective result is complete, inconclusive, or not configured. */
  evaluationStatus: EntityHealthObjectiveEvaluationStatus;
  /** Health Objective as a percentage of time the entity should be healthy. */
  healthObjective?: number;
  /** Percentage of measured time the objective allows the entity to spend Non-Healthy; `100 - healthObjective`. */
  allowedNonHealthyPercent?: number;
  /** Percentage of measured time — the summed `stateDurations` — spent Non-Healthy (Degraded, Unhealthy, or Unknown). */
  actualNonHealthyPercent?: number;
  /**
   * Percentage by which actual Non-Healthy time exceeded the allowance, relative to that allowance:
   * `max((actualNonHealthyPercent - allowedNonHealthyPercent) / allowedNonHealthyPercent * 100, 0)`.
   * Omitted when `allowedNonHealthyPercent` is zero because division by zero is undefined.
   */
  exceededNonHealthyPercent?: number;
  /** Non-Healthy duration `healthObjective` allows over the measured time; the time equivalent of `allowedNonHealthyPercent`. */
  allowedNonHealthyDuration?: string;
  /** Duration spent Non-Healthy (Degraded, Unhealthy, or Unknown) within the measured time. */
  actualNonHealthyDuration: string;
  /** Non-Healthy duration beyond the allowance; zero when the allowance was not exceeded. */
  exceededNonHealthyDuration?: string;
  /**
   * Whether the objective was met, judged using the exact values underlying `actualNonHealthyDuration` and
   * `allowedNonHealthyDuration` before response rounding. Omitted when the evaluation is not conclusive.
   * Comparing the rounded percentage fields instead can report a window that overspent its allowance as
   * having met the objective.
   */
  isMet?: boolean;
}

export function entityHealthObjectiveAnalysisDeserializer(
  item: any,
): EntityHealthObjectiveAnalysis {
  return {
    timestamp: new Date(item["timestamp"]),
    evaluationStatus: item["evaluationStatus"],
    healthObjective: item["healthObjective"],
    allowedNonHealthyPercent: item["allowedNonHealthyPercent"],
    actualNonHealthyPercent: item["actualNonHealthyPercent"],
    exceededNonHealthyPercent: item["exceededNonHealthyPercent"],
    allowedNonHealthyDuration: item["allowedNonHealthyDuration"],
    actualNonHealthyDuration: item["actualNonHealthyDuration"],
    exceededNonHealthyDuration: item["exceededNonHealthyDuration"],
    isMet: item["isMet"],
  };
}

/** Whether an objective result is conclusive for its requested window. */
export enum KnownEntityHealthObjectiveEvaluationStatus {
  /** The objective was evaluated over a completely covered window. */
  Complete = "Complete",
  /** The objective is not conclusive because the requested window has incomplete coverage. */
  InsufficientCoverage = "InsufficientCoverage",
  /** No Health Objective was available from the entity configuration effective at `objective.timestamp`. */
  NotConfigured = "NotConfigured",
}

/**
 * Whether an objective result is conclusive for its requested window. \
 * {@link KnownEntityHealthObjectiveEvaluationStatus} can be used interchangeably with EntityHealthObjectiveEvaluationStatus,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Complete**: The objective was evaluated over a completely covered window. \
 * **InsufficientCoverage**: The objective is not conclusive because the requested window has incomplete coverage. \
 * **NotConfigured**: No Health Objective was available from the entity configuration effective at `objective.timestamp`.
 */
export type EntityHealthObjectiveEvaluationStatus = string;

/** Signal data points recorded for an entity's signal, newest first. */
export interface _SignalDataPointHistoryPage {
  /** The signal data points, ordered newest first. */
  value: SignalHistoryDataPoint[];
  /** The full URI to fetch the next page of results; absent when there is no next page. */
  nextLink?: string;
}

export function _signalDataPointHistoryPageDeserializer(item: any): _SignalDataPointHistoryPage {
  return {
    value: signalHistoryDataPointArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function signalHistoryDataPointArrayDeserializer(
  result: Array<SignalHistoryDataPoint>,
): any[] {
  return result.map((item) => {
    return signalHistoryDataPointDeserializer(item);
  });
}

/** A single recorded signal data point. */
export interface SignalHistoryDataPoint {
  /** Timestamp when the data point occurred (UTC). */
  occurredAt: Date;
  /** Value of the signal at this point; omitted when the signal has no numeric value at this point. */
  value?: number;
  /** Health state of the signal at this point. */
  healthState: HealthState;
  /** Additional context for this data point; omitted when none is recorded. */
  additionalContext?: string;
}

export function signalHistoryDataPointDeserializer(item: any): SignalHistoryDataPoint {
  return {
    occurredAt: new Date(item["occurredAt"]),
    value: item["value"],
    healthState: item["healthState"],
    additionalContext: item["additionalContext"],
  };
}

/** Data annotations recorded for an entity, newest first. */
export interface _DataAnnotationsPage {
  /** The data annotations, ordered newest first. */
  value: DataAnnotation[];
  /** The full URI to fetch the next page of results; absent when there is no next page. */
  nextLink?: string;
}

export function _dataAnnotationsPageDeserializer(item: any): _DataAnnotationsPage {
  return {
    value: dataAnnotationArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function dataAnnotationArrayDeserializer(result: Array<DataAnnotation>): any[] {
  return result.map((item) => {
    return dataAnnotationDeserializer(item);
  });
}

/** A data annotation recorded for an entity. */
export interface DataAnnotation {
  /** Unique identifier of the annotation. */
  annotationId: string;
  /** Timestamp when the annotation was created (UTC). */
  createdAt: Date;
  /** Description of the annotation; omitted when none is recorded. */
  description?: string;
  /** Additional details for the annotation; omitted when none is recorded. */
  annotationDetails?: Record<string, string>;
}

export function dataAnnotationDeserializer(item: any): DataAnnotation {
  return {
    annotationId: item["annotationId"],
    createdAt: new Date(item["createdAt"]),
    description: item["description"],
    annotationDetails: !item["annotationDetails"]
      ? item["annotationDetails"]
      : Object.fromEntries(
          Object.entries(item["annotationDetails"]).map(([k, p]: [string, any]) => [k, p]),
        ),
  };
}

/** Current health observation submitted for a specific signal. */
export interface HealthReportPayload {
  /** Name of the entity signal to report health for. An unknown name creates an external signal instance. */
  signalName: string;
  /** Display name of the entity signal to report health for */
  displayName?: string;
  /** Authoritative health state reported by the submitter. The service does not recalculate it from the reported value or evaluation rules. */
  healthState: HealthState;
  /** Reported value of the signal. */
  value?: number;
  /** Optional snapshot of the evaluation rules used by the submitter to determine the reported health state. These rules are provenance and do not modify configured signal rules. */
  evaluationRules?: HealthReportEvaluationRule;
  /** Number of minutes until the health report expires. Defaults to 60 (1 hour) if not specified. */
  expiresInMinutes?: number;
  /** Optional additional context or description for the health report. */
  additionalContext?: string;
}

export function healthReportPayloadSerializer(item: HealthReportPayload): any {
  return {
    signalName: item["signalName"],
    displayName: item["displayName"],
    healthState: item["healthState"],
    value: item["value"],
    evaluationRules: !item["evaluationRules"]
      ? item["evaluationRules"]
      : healthReportEvaluationRuleSerializer(item["evaluationRules"]),
    expiresInMinutes: item["expiresInMinutes"],
    additionalContext: item["additionalContext"],
  };
}

/** Evaluation rules for the health report. */
export interface HealthReportEvaluationRule {
  /** Rule used to determine degraded state. */
  degradedRule?: ThresholdRule;
  /** Rule used to determine unhealthy state. */
  unhealthyRule: ThresholdRule;
}

export function healthReportEvaluationRuleSerializer(item: HealthReportEvaluationRule): any {
  return {
    degradedRule: !item["degradedRule"]
      ? item["degradedRule"]
      : thresholdRuleSerializer(item["degradedRule"]),
    unhealthyRule: thresholdRuleSerializer(item["unhealthyRule"]),
  };
}

/** Threshold-based rule used to evaluate health state. */
export interface ThresholdRule {
  /** Comparison operator for the threshold rule. */
  operator: SignalOperator;
  /** Threshold value used with the selected operator. */
  threshold?: number;
}

export function thresholdRuleSerializer(item: ThresholdRule): any {
  return { operator: item["operator"], threshold: item["threshold"] };
}

/** Comparison operators accepted by threshold rules. */
export enum KnownSignalOperator {
  /** Less than. */
  LessThan = "LessThan",
  /** Less than or equal. */
  LessThanOrEqual = "LessThanOrEqual",
  /** Greater than. */
  GreaterThan = "GreaterThan",
  /** Greater than or equal. */
  GreaterThanOrEqual = "GreaterThanOrEqual",
  /** Equal. */
  Equal = "Equal",
  /** Not equal. */
  NotEqual = "NotEqual",
  /** Dynamic operator. */
  Dynamic = "Dynamic",
}

/**
 * Comparison operators accepted by threshold rules. \
 * {@link KnownSignalOperator} can be used interchangeably with SignalOperator,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **LessThan**: Less than. \
 * **LessThanOrEqual**: Less than or equal. \
 * **GreaterThan**: Greater than. \
 * **GreaterThanOrEqual**: Greater than or equal. \
 * **Equal**: Equal. \
 * **NotEqual**: Not equal. \
 * **Dynamic**: Dynamic operator.
 */
export type SignalOperator = string;

/** Confirmation that a health report was durably accepted for processing. */
export interface IngestHealthReportResult {
  /** Indicates that the health report was durably accepted into the ingestion pipeline. */
  accepted: boolean;
}

export function ingestHealthReportResultDeserializer(item: any): IngestHealthReportResult {
  return {
    accepted: item["accepted"],
  };
}

/** The health-report ingestion request payload exceeded the size limit of 32 KiB (32768 bytes). */
export interface PayloadTooLargeError {
  /** The error object. */
  error: ErrorModel;
}

export function payloadTooLargeErrorDeserializer(item: any): PayloadTooLargeError {
  return {
    error: item["error"],
  };
}

/** Returned when the ingestion request's Content-Type is not supported. */
export interface UnsupportedMediaTypeError {
  /** The error object. */
  error: ErrorModel;
}

export function unsupportedMediaTypeErrorDeserializer(item: any): UnsupportedMediaTypeError {
  return {
    error: item["error"],
  };
}

/** Too many health-report ingestion requests were received. */
export interface TooManyRequestsError {
  /** The error object. */
  error: ErrorModel;
}

export function tooManyRequestsErrorDeserializer(item: any): TooManyRequestsError {
  return {
    error: item["error"],
  };
}

/** Health-report ingestion service is temporarily unavailable; the client may retry after the given delay. */
export interface ServiceUnavailableError {
  /** The error object. */
  error: ErrorModel;
}

export function serviceUnavailableErrorDeserializer(item: any): ServiceUnavailableError {
  return {
    error: item["error"],
  };
}

/** Repeatability Result header options */
export type RepeatabilityResult = "accepted" | "rejected";

/** Service API versions. */
export enum KnownVersions {
  /** The 2026-10-01-preview version. */
  V20261001Preview = "2026-10-01-preview",
}
