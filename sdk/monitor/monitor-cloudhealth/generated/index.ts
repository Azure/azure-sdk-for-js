// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type {
  PageSettings,
  ContinuablePage,
  PagedAsyncIterableIterator,
} from "./static-helpers/pagingHelpers.js";

export { DataPlaneClient } from "./dataPlaneClient.js";
export type {
  QueryEchoResult,
  HealthState,
  EntityDiagnosticDefaultError,
  HealthStateTransition,
  EntityDiagnosticSnapshot,
  EntityTransitionReason,
  EntityImpact,
  EntityDiagnosticHealthInput,
  EntityDiagnosticEffectiveAggregation,
  EntityDiagnosticAggregationConfiguration,
  AggregationType,
  AggregationUnit,
  EntityDiagnosticAggregationResolution,
  EntityDiagnosticSignalAggregationGroup,
  EntityDiagnosisFragment,
  EntityDiagnosisEntityEvidence,
  EntityDiagnosisOutcome,
  EntityDiagnosisDeterminingInputCategory,
  EntityDiagnosisSignalEvidence,
  EntityDiagnosisSignalKind,
  EntityDiagnosisSignalHistory,
  EntityDiagnosisSignalHistoryStatus,
  EntityDiagnosisSignalHistoryPoint,
  EntityDiagnosisDependencyEvidence,
  EntityDiagnosisDependencyBoundary,
  EntityDiagnosisAggregationEvidence,
  EntityDiagnosisAggregationInputCounts,
  EntityDiagnosisAggregationCalculation,
  EntityDiagnosisAggregationMetric,
  EntityDiagnosisAggregationClassificationBand,
  EntityDiagnosisAggregationBound,
  EntityDiagnosisSignalGroupAggregationEvidence,
  EntityHealthStatePeriod,
  EntityHealthAnalysisQueryResult,
  EntityHealthAnalysisResult,
  EntityHealthStateDurations,
  EntityHealthObjectiveAnalysis,
  EntityHealthObjectiveEvaluationStatus,
  SignalHistoryDataPoint,
  DataAnnotation,
  HealthReportPayload,
  HealthReportEvaluationRule,
  ThresholdRule,
  SignalOperator,
  IngestHealthReportResult,
  PayloadTooLargeError,
  UnsupportedMediaTypeError,
  TooManyRequestsError,
  ServiceUnavailableError,
  RepeatabilityResult,
} from "./models/index.js";
export {
  KnownHealthState,
  KnownEntityTransitionReason,
  KnownEntityImpact,
  KnownAggregationType,
  KnownAggregationUnit,
  KnownEntityDiagnosticAggregationResolution,
  KnownEntityDiagnosisOutcome,
  KnownEntityDiagnosisDeterminingInputCategory,
  KnownEntityDiagnosisSignalKind,
  KnownEntityDiagnosisSignalHistoryStatus,
  KnownEntityDiagnosisDependencyBoundary,
  KnownEntityDiagnosisAggregationMetric,
  KnownEntityHealthObjectiveEvaluationStatus,
  KnownSignalOperator,
  KnownVersions,
} from "./models/index.js";
export type { DataPlaneClientOptionalParams } from "./api/index.js";
export type { DataAnnotationsListOptionalParams } from "./api/dataAnnotations/index.js";
export type {
  EntityListDiagnosisOptionalParams,
  EntityGetOptionalParams,
} from "./api/entity/index.js";
export type { EntityHealthAnalysisGetHealthAnalysisOptionalParams } from "./api/entityHealthAnalysis/index.js";
export type { EntityHealthStateHistoryListOptionalParams } from "./api/entityHealthStateHistory/index.js";
export type { EntityTransitionHistoryListOptionalParams } from "./api/entityTransitionHistory/index.js";
export type { HealthReportIngestionIngestHealthReportOptionalParams } from "./api/healthReportIngestion/index.js";
export type { ModelStatusOptionalParams } from "./api/model/index.js";
export type { SignalHistoryListOptionalParams } from "./api/signalHistory/index.js";
export type {
  DataAnnotationsOperations,
  EntityOperations,
  EntityHealthAnalysisOperations,
  EntityHealthStateHistoryOperations,
  EntityTransitionHistoryOperations,
  HealthReportIngestionOperations,
  ModelOperations,
  SignalHistoryOperations,
} from "./classic/index.js";
export type { PageSettings, ContinuablePage, PagedAsyncIterableIterator };
export { RestError, isRestError } from "@azure/core-rest-pipeline";
