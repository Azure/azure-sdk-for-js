# API review: `@azure/monitor-cloudhealth`

## Entry points

| Export path | Conditions |
| --- | --- |
| `.` | `import`, `require`, `browser` |
| `./api` | `import`, `require`, `browser` |
| `./api/dataAnnotations` | `import`, `require`, `browser` |
| `./api/entity` | `import`, `require`, `browser` |
| `./api/entityHealthAnalysis` | `import`, `require`, `browser` |
| `./api/entityHealthStateHistory` | `import`, `require`, `browser` |
| `./api/entityTransitionHistory` | `import`, `require`, `browser` |
| `./api/healthReportIngestion` | `import`, `require`, `browser` |
| `./api/model` | `import`, `require`, `browser` |
| `./api/signalHistory` | `import`, `require`, `browser` |
| `./models` | `import`, `require`, `browser` |

## Dependencies

Only Hashed version is part of the review hash.

| Package | Version specifier | Resolved version | Hashed version | Type |
| --- | --- | --- | --- | --- |
| `@azure-rest/core-client` | `^2.7.0` | `^2.7.0` | `2` | runtime |
| `@azure/core-auth` | `^1.9.0` | `^1.9.0` | `1` | runtime |
| `@azure/core-rest-pipeline` | `^1.24.0` | `^1.24.0` | `1` | runtime |
| `@azure/core-util` | `^1.12.0` | `^1.12.0` | `1` | runtime |
| `@azure/logger` | `^1.2.0` | `^1.2.0` | `1` | runtime |
| `tslib` | `catalog:` | `^2.8.1` | `2` | runtime |

## References

```ts
import {
    Client,
    ClientOptions,
    ErrorModel,
    OperationOptions,
} from "@azure-rest/core-client";
import { TokenCredential } from "@azure/core-auth";
import { Pipeline } from "@azure/core-rest-pipeline";
```

## Export `.`

```ts
export type AggregationType = string;

export type AggregationUnit = string;

export type ContinuablePage<TElement, TPage = TElement[]> = TPage & {
    continuationToken?: string;
};

export interface DataAnnotation {
    annotationId: string;
    createdAt: Date;
    description?: string;
    annotationDetails?: Record<string, string>;
}

export interface DataAnnotationsListOptionalParams extends OperationOptions {
    startAt?: Date;
    endAt?: Date;
    maxPageSize?: number;
    nextMarker?: string;
}

export interface DataAnnotationsOperations {
    list: (entityName: string, options?: DataAnnotationsListOptionalParams) => PagedAsyncIterableIterator<DataAnnotation>;
}

export class DataPlaneClient {
    readonly pipeline: Pipeline;
    constructor(endpointParam: string, credential: TokenCredential, options?: DataPlaneClientOptionalParams);
    readonly healthReportIngestion: HealthReportIngestionOperations;
    readonly dataAnnotations: DataAnnotationsOperations;
    readonly signalHistory: SignalHistoryOperations;
    readonly entityHealthAnalysis: EntityHealthAnalysisOperations;
    readonly entityHealthStateHistory: EntityHealthStateHistoryOperations;
    readonly entity: EntityOperations;
    readonly entityTransitionHistory: EntityTransitionHistoryOperations;
    readonly model: ModelOperations;
}

export interface DataPlaneClientOptionalParams extends ClientOptions {
    apiVersion?: string;
}

export interface EntityDiagnosisAggregationBound {
    value: number;
    inclusive: boolean;
}

export interface EntityDiagnosisAggregationCalculation {
    metric: EntityDiagnosisAggregationMetric;
    value?: number;
    unit?: AggregationUnit;
    classificationBand?: EntityDiagnosisAggregationClassificationBand;
}

export interface EntityDiagnosisAggregationClassificationBand {
    lowerBound?: EntityDiagnosisAggregationBound;
    upperBound?: EntityDiagnosisAggregationBound;
}

export interface EntityDiagnosisAggregationEvidence {
    effectiveAggregation: EntityDiagnosticEffectiveAggregation;
    healthState: HealthState;
    inputCounts: EntityDiagnosisAggregationInputCounts;
    calculation?: EntityDiagnosisAggregationCalculation;
}

export interface EntityDiagnosisAggregationInputCounts {
    total: number;
    evaluated: number;
    healthy: number;
    degraded: number;
    unhealthy: number;
    unknown: number;
}

export type EntityDiagnosisAggregationMetric = string;

export type EntityDiagnosisDependencyBoundary = string;

export interface EntityDiagnosisDependencyEvidence {
    entityName: string;
    contributedHealthState: HealthState;
    boundary?: EntityDiagnosisDependencyBoundary;
    azureResourceId?: string;
}

export type EntityDiagnosisDeterminingInputCategory = string;

export interface EntityDiagnosisEntityEvidence {
    healthState: HealthState;
    lastHealthTransitionAt?: Date;
    outcome: EntityDiagnosisOutcome;
    determiningInputCategories: EntityDiagnosisDeterminingInputCategory[];
    signals: EntityDiagnosisSignalEvidence[];
    dependencies: EntityDiagnosisDependencyEvidence[];
    dependencyAggregation?: EntityDiagnosisAggregationEvidence;
    signalGroupAggregations: EntityDiagnosisSignalGroupAggregationEvidence[];
}

export interface EntityDiagnosisFragment {
    entityName: string;
    evidence: EntityDiagnosisEntityEvidence;
    parentEntityName?: string;
    contributedHealthState?: HealthState;
    nonContributingDependencyNames: string[];
    azureResourceId?: string;
    tags?: Record<string, string>;
}

export type EntityDiagnosisOutcome = string;

export interface EntityDiagnosisSignalEvidence {
    kind: EntityDiagnosisSignalKind;
    signalName?: string;
    healthState: HealthState;
    history?: EntityDiagnosisSignalHistory;
}

export interface EntityDiagnosisSignalGroupAggregationEvidence {
    name: string;
    aggregation: EntityDiagnosisAggregationEvidence;
}

export interface EntityDiagnosisSignalHistory {
    status: EntityDiagnosisSignalHistoryStatus;
    truncated: boolean;
    value: EntityDiagnosisSignalHistoryPoint[];
}

export interface EntityDiagnosisSignalHistoryPoint {
    occurredAt: Date;
    healthState: HealthState;
    value?: number;
}

export type EntityDiagnosisSignalHistoryStatus = string;

export type EntityDiagnosisSignalKind = string;

export interface EntityDiagnosticAggregationConfiguration {
    aggregationType: AggregationType;
    degradedThreshold?: number;
    unhealthyThreshold?: number;
    unit?: AggregationUnit;
    ignoreUnknown: boolean;
}

export type EntityDiagnosticAggregationResolution = string;

export interface EntityDiagnosticDefaultError {
    error: ErrorModel;
}

export interface EntityDiagnosticEffectiveAggregation {
    configuration: EntityDiagnosticAggregationConfiguration;
    resolution: EntityDiagnosticAggregationResolution;
}

export interface EntityDiagnosticHealthInput {
    name: string;
    effectiveHealthState: HealthState;
}

export interface EntityDiagnosticSignalAggregationGroup {
    name: string;
    members: string[];
    effectiveAggregation: EntityDiagnosticEffectiveAggregation;
    aggregatedHealthState: HealthState;
    unresolvedMembers: string[];
}

export interface EntityDiagnosticSnapshot {
    readonly entityName: string;
    healthState: HealthState;
    lastHealthTransitionAt?: Date;
    lastHealthTransitionReason?: EntityTransitionReason;
    impact: EntityImpact;
    signalInputs: EntityDiagnosticHealthInput[];
    dependencyInputs: EntityDiagnosticHealthInput[];
    effectiveDependencyAggregation: EntityDiagnosticEffectiveAggregation;
    signalAggregationGroups: EntityDiagnosticSignalAggregationGroup[];
    tags?: Record<string, string>;
}

export interface EntityGetOptionalParams extends OperationOptions {
    timestamp?: Date;
}

export interface EntityHealthAnalysisGetHealthAnalysisOptionalParams extends OperationOptions {
    endAt?: Date;
    timestamp?: Date;
}

export interface EntityHealthAnalysisOperations {
    getHealthAnalysis: (entityName: string, lookbacks: string[], options?: EntityHealthAnalysisGetHealthAnalysisOptionalParams) => Promise<EntityHealthAnalysisQueryResult>;
}

export interface EntityHealthAnalysisQueryResult {
    value: EntityHealthAnalysisResult[];
}

export interface EntityHealthAnalysisResult {
    lookback: string;
    startAt: Date;
    endAt: Date;
    stateDurations: EntityHealthStateDurations;
    objective: EntityHealthObjectiveAnalysis;
}

export interface EntityHealthObjectiveAnalysis {
    timestamp: Date;
    evaluationStatus: EntityHealthObjectiveEvaluationStatus;
    healthObjective?: number;
    allowedNonHealthyPercent?: number;
    actualNonHealthyPercent?: number;
    exceededNonHealthyPercent?: number;
    allowedNonHealthyDuration?: string;
    actualNonHealthyDuration: string;
    exceededNonHealthyDuration?: string;
    isMet?: boolean;
}

export type EntityHealthObjectiveEvaluationStatus = string;

export interface EntityHealthStateDurations {
    healthy: string;
    degraded: string;
    unhealthy: string;
    unknown: string;
}

export interface EntityHealthStateHistoryListOptionalParams extends OperationOptions {
    startAt?: Date;
    endAt?: Date;
    maxPageSize?: number;
    nextMarker?: string;
}

export interface EntityHealthStateHistoryOperations {
    list: (entityName: string, options?: EntityHealthStateHistoryListOptionalParams) => PagedAsyncIterableIterator<EntityHealthStatePeriod>;
}

export interface EntityHealthStatePeriod {
    healthState: HealthState;
    startAt?: Date;
    endAt?: Date;
}

export type EntityImpact = string;

export interface EntityListDiagnosisOptionalParams extends OperationOptions {
    maxDepth?: number;
    nextMarker?: string;
    timestamp?: Date;
}

export interface EntityOperations {
    listDiagnosis: (entityName: string, options?: EntityListDiagnosisOptionalParams) => PagedAsyncIterableIterator<EntityDiagnosisFragment>;
    get: (entityName: string, options?: EntityGetOptionalParams) => Promise<EntityDiagnosticSnapshot>;
}

export interface EntityTransitionHistoryListOptionalParams extends OperationOptions {
    startAt?: Date;
    endAt?: Date;
    maxPageSize?: number;
    nextMarker?: string;
}

export interface EntityTransitionHistoryOperations {
    list: (entityName: string, options?: EntityTransitionHistoryListOptionalParams) => PagedAsyncIterableIterator<HealthStateTransition>;
}

export type EntityTransitionReason = string;

export interface HealthReportEvaluationRule {
    degradedRule?: ThresholdRule;
    unhealthyRule: ThresholdRule;
}

export interface HealthReportIngestionIngestHealthReportOptionalParams extends OperationOptions {
    repeatabilityRequestId?: string;
    repeatabilityFirstSent?: Date;
}

export interface HealthReportIngestionOperations {
    ingestHealthReport: (entityName: string, body: HealthReportPayload, options?: HealthReportIngestionIngestHealthReportOptionalParams) => Promise<IngestHealthReportResult>;
}

export interface HealthReportPayload {
    signalName: string;
    displayName?: string;
    healthState: HealthState;
    value?: number;
    evaluationRules?: HealthReportEvaluationRule;
    expiresInMinutes?: number;
    additionalContext?: string;
}

export type HealthState = string;

export interface HealthStateTransition {
    previousState: HealthState;
    newState: HealthState;
    occurredAt: Date;
    reason?: string;
}

export interface IngestHealthReportResult {
    accepted: boolean;
}

export declare enum KnownAggregationType {
    WorstOf = "WorstOf",
    BestOf = "BestOf",
    MinHealthy = "MinHealthy",
    MaxNotHealthy = "MaxNotHealthy"
}

export declare enum KnownAggregationUnit {
    Absolute = "Absolute",
    Percentage = "Percentage"
}

export declare enum KnownEntityDiagnosisAggregationMetric {
    WorstInputHealthState = "WorstInputHealthState",
    BestInputHealthState = "BestInputHealthState",
    HealthyInputs = "HealthyInputs",
    NotHealthyInputs = "NotHealthyInputs"
}

export declare enum KnownEntityDiagnosisDependencyBoundary {
    Cycle = "Cycle",
    Shared = "Shared",
    HealthUnknown = "HealthUnknown",
    Deferred = "Deferred",
    Unavailable = "Unavailable",
    MaxDepth = "MaxDepth"
}

export declare enum KnownEntityDiagnosisDeterminingInputCategory {
    Signal = "Signal",
    SignalGroup = "SignalGroup",
    Dependency = "Dependency"
}

export declare enum KnownEntityDiagnosisOutcome {
    ContributingInputsAndAggregation = "ContributingInputsAndAggregation",
    AggregationOnly = "AggregationOnly",
    NoActiveDegradation = "NoActiveDegradation",
    HealthUnknown = "HealthUnknown",
    EvaluationPending = "EvaluationPending"
}

export declare enum KnownEntityDiagnosisSignalHistoryStatus {
    Available = "Available",
    Unavailable = "Unavailable",
    BudgetLimited = "BudgetLimited"
}

export declare enum KnownEntityDiagnosisSignalKind {
    Signal = "Signal",
    NestedHealthModel = "NestedHealthModel",
    UnresolvedSignal = "UnresolvedSignal"
}

export declare enum KnownEntityDiagnosticAggregationResolution {
    ImplicitDefault = "ImplicitDefault",
    Configured = "Configured",
    Fallback = "Fallback"
}

export declare enum KnownEntityHealthObjectiveEvaluationStatus {
    Complete = "Complete",
    InsufficientCoverage = "InsufficientCoverage",
    NotConfigured = "NotConfigured"
}

export declare enum KnownEntityImpact {
    Standard = "Standard",
    Limited = "Limited",
    Suppressed = "Suppressed"
}

export declare enum KnownEntityTransitionReason {
    SignalTransition = "SignalTransition",
    SignalExpiration = "SignalExpiration",
    SignalDeletion = "SignalDeletion",
    ChildEntityTransition = "ChildEntityTransition",
    ChildEntityDeletion = "ChildEntityDeletion",
    DependencyConfigChanged = "DependencyConfigChanged",
    SignalAggregationConfigChanged = "SignalAggregationConfigChanged"
}

export declare enum KnownHealthState {
    Healthy = "Healthy",
    Degraded = "Degraded",
    Unhealthy = "Unhealthy",
    Unknown = "Unknown"
}

export declare enum KnownSignalOperator {
    LessThan = "LessThan",
    LessThanOrEqual = "LessThanOrEqual",
    GreaterThan = "GreaterThan",
    GreaterThanOrEqual = "GreaterThanOrEqual",
    Equal = "Equal",
    NotEqual = "NotEqual",
    Dynamic = "Dynamic"
}

export declare enum KnownVersions {
    V20261001Preview = "2026-10-01-preview"
}

export interface ModelOperations {
    status: (options?: ModelStatusOptionalParams) => Promise<QueryEchoResult>;
}

export interface ModelStatusOptionalParams extends OperationOptions {
}

export interface PagedAsyncIterableIterator<TElement, TPage = TElement[], TPageSettings extends PageSettings = PageSettings> {
    next(): Promise<IteratorResult<TElement>>;
    [Symbol.asyncIterator](): PagedAsyncIterableIterator<TElement, TPage, TPageSettings>;
    byPage: (settings?: TPageSettings) => AsyncIterableIterator<ContinuablePage<TElement, TPage>>;
}

export interface PageSettings {
    continuationToken?: string;
}

export interface PayloadTooLargeError {
    error: ErrorModel;
}

export interface QueryEchoResult {
    rootEntityName: string;
    healthModelExists: boolean;
    healthModelState?: HealthState;
}

export type RepeatabilityResult = "accepted" | "rejected";

export interface ServiceUnavailableError {
    error: ErrorModel;
}

export interface SignalHistoryDataPoint {
    occurredAt: Date;
    value?: number;
    healthState: HealthState;
    additionalContext?: string;
}

export interface SignalHistoryListOptionalParams extends OperationOptions {
    startAt?: Date;
    endAt?: Date;
    maxPageSize?: number;
    nextMarker?: string;
}

export interface SignalHistoryOperations {
    list: (entityName: string, signalName: string, options?: SignalHistoryListOptionalParams) => PagedAsyncIterableIterator<SignalHistoryDataPoint>;
}

export type SignalOperator = string;

export interface ThresholdRule {
    operator: SignalOperator;
    threshold?: number;
}

export interface TooManyRequestsError {
    error: ErrorModel;
}

export interface UnsupportedMediaTypeError {
    error: ErrorModel;
}

export {
    isRestError,
    RestError,
} from "@azure/core-rest-pipeline";
```

## Export `./api`

### Not exported from `.`

```ts
export declare function createDataPlane(endpointParam: string, credential: TokenCredential, options?: DataPlaneClientOptionalParams): DataPlaneContext;

export interface DataPlaneContext extends Client {
    apiVersion?: string;
}
```

### Also exported from `.`

Definitions are shown under Export `.`.

- `DataPlaneClientOptionalParams`

## Export `./api/dataAnnotations`

### Not exported from `.`

```ts
export declare function list(context: DataPlaneContext, entityName: string, options?: DataAnnotationsListOptionalParams): PagedAsyncIterableIterator<DataAnnotation>;
```

### Also exported from `.`

Definitions are shown under Export `.`.

- `DataAnnotationsListOptionalParams`

## Export `./api/entity`

### Not exported from `.`

```ts
export declare function get(context: DataPlaneContext, entityName: string, options?: EntityGetOptionalParams): Promise<EntityDiagnosticSnapshot>;

export declare function listDiagnosis(context: DataPlaneContext, entityName: string, options?: EntityListDiagnosisOptionalParams): PagedAsyncIterableIterator<EntityDiagnosisFragment>;
```

### Also exported from `.`

Definitions are shown under Export `.`.

- `EntityGetOptionalParams`
- `EntityListDiagnosisOptionalParams`

## Export `./api/entityHealthAnalysis`

### Not exported from `.`

```ts
export declare function getHealthAnalysis(context: DataPlaneContext, entityName: string, lookbacks: string[], options?: EntityHealthAnalysisGetHealthAnalysisOptionalParams): Promise<EntityHealthAnalysisQueryResult>;
```

### Also exported from `.`

Definitions are shown under Export `.`.

- `EntityHealthAnalysisGetHealthAnalysisOptionalParams`

## Export `./api/entityHealthStateHistory`

### Not exported from `.`

```ts
export declare function list(context: DataPlaneContext, entityName: string, options?: EntityHealthStateHistoryListOptionalParams): PagedAsyncIterableIterator<EntityHealthStatePeriod>;
```

### Also exported from `.`

Definitions are shown under Export `.`.

- `EntityHealthStateHistoryListOptionalParams`

## Export `./api/entityTransitionHistory`

### Not exported from `.`

```ts
export declare function list(context: DataPlaneContext, entityName: string, options?: EntityTransitionHistoryListOptionalParams): PagedAsyncIterableIterator<HealthStateTransition>;
```

### Also exported from `.`

Definitions are shown under Export `.`.

- `EntityTransitionHistoryListOptionalParams`

## Export `./api/healthReportIngestion`

### Not exported from `.`

```ts
export declare function ingestHealthReport(context: DataPlaneContext, entityName: string, body: HealthReportPayload, options?: HealthReportIngestionIngestHealthReportOptionalParams): Promise<IngestHealthReportResult>;
```

### Also exported from `.`

Definitions are shown under Export `.`.

- `HealthReportIngestionIngestHealthReportOptionalParams`

## Export `./api/model`

### Not exported from `.`

```ts
export declare function status(context: DataPlaneContext, options?: ModelStatusOptionalParams): Promise<QueryEchoResult>;
```

### Also exported from `.`

Definitions are shown under Export `.`.

- `ModelStatusOptionalParams`

## Export `./api/signalHistory`

### Not exported from `.`

```ts
export declare function list(context: DataPlaneContext, entityName: string, signalName: string, options?: SignalHistoryListOptionalParams): PagedAsyncIterableIterator<SignalHistoryDataPoint>;
```

### Also exported from `.`

Definitions are shown under Export `.`.

- `SignalHistoryListOptionalParams`

## Export `./models`

### Also exported from `.`

Definitions are shown under Export `.`.

- `AggregationType`
- `AggregationUnit`
- `DataAnnotation`
- `EntityDiagnosisAggregationBound`
- `EntityDiagnosisAggregationCalculation`
- `EntityDiagnosisAggregationClassificationBand`
- `EntityDiagnosisAggregationEvidence`
- `EntityDiagnosisAggregationInputCounts`
- `EntityDiagnosisAggregationMetric`
- `EntityDiagnosisDependencyBoundary`
- `EntityDiagnosisDependencyEvidence`
- `EntityDiagnosisDeterminingInputCategory`
- `EntityDiagnosisEntityEvidence`
- `EntityDiagnosisFragment`
- `EntityDiagnosisOutcome`
- `EntityDiagnosisSignalEvidence`
- `EntityDiagnosisSignalGroupAggregationEvidence`
- `EntityDiagnosisSignalHistory`
- `EntityDiagnosisSignalHistoryPoint`
- `EntityDiagnosisSignalHistoryStatus`
- `EntityDiagnosisSignalKind`
- `EntityDiagnosticAggregationConfiguration`
- `EntityDiagnosticAggregationResolution`
- `EntityDiagnosticDefaultError`
- `EntityDiagnosticEffectiveAggregation`
- `EntityDiagnosticHealthInput`
- `EntityDiagnosticSignalAggregationGroup`
- `EntityDiagnosticSnapshot`
- `EntityHealthAnalysisQueryResult`
- `EntityHealthAnalysisResult`
- `EntityHealthObjectiveAnalysis`
- `EntityHealthObjectiveEvaluationStatus`
- `EntityHealthStateDurations`
- `EntityHealthStatePeriod`
- `EntityImpact`
- `EntityTransitionReason`
- `HealthReportEvaluationRule`
- `HealthReportPayload`
- `HealthState`
- `HealthStateTransition`
- `IngestHealthReportResult`
- `KnownAggregationType`
- `KnownAggregationUnit`
- `KnownEntityDiagnosisAggregationMetric`
- `KnownEntityDiagnosisDependencyBoundary`
- `KnownEntityDiagnosisDeterminingInputCategory`
- `KnownEntityDiagnosisOutcome`
- `KnownEntityDiagnosisSignalHistoryStatus`
- `KnownEntityDiagnosisSignalKind`
- `KnownEntityDiagnosticAggregationResolution`
- `KnownEntityHealthObjectiveEvaluationStatus`
- `KnownEntityImpact`
- `KnownEntityTransitionReason`
- `KnownHealthState`
- `KnownSignalOperator`
- `KnownVersions`
- `PayloadTooLargeError`
- `QueryEchoResult`
- `RepeatabilityResult`
- `ServiceUnavailableError`
- `SignalHistoryDataPoint`
- `SignalOperator`
- `ThresholdRule`
- `TooManyRequestsError`
- `UnsupportedMediaTypeError`

## Runtime differences

Identical to the ESM view: `require`, `browser`.
