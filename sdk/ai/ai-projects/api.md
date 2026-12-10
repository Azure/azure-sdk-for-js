# API review: `@azure/ai-projects`

## Entry points

| Export path | Conditions |
| --- | --- |
| `.` | `import`, `require`, `browser`, `react-native` |

## Dependencies

Only Hashed version is part of the review hash.

| Package | Version specifier | Resolved version | Hashed version | Type |
| --- | --- | --- | --- | --- |
| `@azure-rest/core-client` | `^2.1.0` | `^2.1.0` | `2` | runtime |
| `@azure/abort-controller` | `^2.1.2` | `^2.1.2` | `2` | runtime |
| `@azure/core-auth` | `^1.6.0` | `^1.6.0` | `1` | runtime |
| `@azure/core-lro` | `^3.1.0` | `^3.1.0` | `3` | runtime |
| `@azure/core-paging` | `^1.5.0` | `^1.5.0` | `1` | runtime |
| `@azure/core-rest-pipeline` | `^1.5.0` | `^1.5.0` | `1` | runtime |
| `@azure/core-sse` | `^2.1.3` | `^2.1.3` | `2` | runtime |
| `@azure/core-util` | `^1.9.0` | `^1.9.0` | `1` | runtime |
| `@azure/identity` | `^4.13.0` | `^4.13.0` | `4` | runtime |
| `@azure/logger` | `^1.1.4` | `^1.1.4` | `1` | runtime |
| `@azure/storage-blob` | `^12.26.0` | `^12.26.0` | `12` | runtime |
| `@opentelemetry/api` | `^1.9.1` | `^1.9.1` | `1` | runtime |
| `https-proxy-agent` | `^7.0.0` | `^7.0.0` | `7` | runtime |
| `openai` | `^7.28.0` | `^7.28.0` | `7` | runtime |
| `tslib` | `^2.6.2` | `^2.6.2` | `2` | runtime |
| `ws` | `^8.21.0` | `^8.21.0` | `8` | runtime |

## References

```ts
import {
    ClientOptions,
    OperationOptions,
} from "@azure-rest/core-client";
import { AbortSignalLike } from "@azure/abort-controller";
import { TokenCredential } from "@azure/core-auth";
import {
    OperationState as OperationState_2,
    PollerLike,
} from "@azure/core-lro";
import { PagedAsyncIterableIterator } from "@azure/core-paging";
import {
    ClientOptions as ClientOptions_2,
    default as OpenAI,
} from "openai";
```

## Export `.`

```ts
export interface A2APreviewTool extends Tool {
    type: "a2a_preview";
    base_url?: string;
    agent_card_path?: string;
    project_connection_id?: string;
    send_credentials_for_agent_card?: boolean;
}

export interface A2APreviewToolboxTool extends ToolboxTool {
    type: "a2a_preview";
    base_url?: string;
    agent_card_path?: string;
    project_connection_id?: string;
    send_credentials_for_agent_card?: boolean;
}

export interface A2AProtocolConfiguration {
}

export type A2AProtocolVersion = "1.0";

export interface A2ATool extends Tool {
    type: "a2a";
    base_url?: string;
    agent_card_path?: string;
    project_connection_id?: string;
    send_credentials_for_agent_card?: boolean;
    a2a_version: A2AProtocolVersion;
}

export interface A2AToolboxTool extends ToolboxTool {
    type: "a2a";
    base_url?: string;
    agent_card_path?: string;
    project_connection_id?: string;
    send_credentials_for_agent_card?: boolean;
    a2a_version: A2AProtocolVersion;
}

export interface AccessBoundaryAuthorizationScheme extends AgentEndpointAuthorizationScheme {
    type: "AccessBoundary";
    read: ReadAccessPolicy;
}

export type ActivityProtocolAccessBoundary = "read.1on1.developers" | "read.1on1.manager" | "read.1on1.allowlisted" | "read.1on1.tenant" | "write.1on1.developers" | "write.1on1.manager" | "write.1on1.allowlisted" | "write.1on1.tenant" | "read.group.developers" | "read.group.allowlisted" | "read.group.manager-invited" | "read.group.manager-present" | "read.group.tenant" | "write.group.developers" | "write.group.allowlisted" | "write.group.manager-invited" | "write.group.manager-present" | "write.group.tenant";

export interface ActivityProtocolConfiguration {
    enable_m365_public_endpoint?: boolean;
    readonly access_boundaries?: ActivityProtocolAccessBoundary[];
}

export interface Agent {
    object: "agent";
    id: string;
    name: string;
    readonly state: AgentState;
    readonly configuration_state?: AgentState;
    readonly state_source?: AgentStateSource;
    versions: {
        latest: AgentVersion;
    };
    agent_endpoint?: AgentEndpointConfig;
    digital_worker_type?: DigitalWorkerType;
    readonly instance_identity?: AgentIdentity;
    readonly blueprint?: AgentIdentity;
    readonly blueprint_reference?: AgentBlueprintReferenceUnion;
    agent_card?: AgentCard;
}

export interface AgentBlueprintReference {
    type: AgentBlueprintReferenceType;
}

export type AgentBlueprintReferenceType = "ManagedAgentIdentityBlueprint";

export type AgentBlueprintReferenceUnion = ManagedAgentIdentityBlueprintReference | AgentBlueprintReference;

export interface AgentCard {
    version: string;
    description?: string;
    skills: AgentCardSkill[];
}

export interface AgentCardSkill {
    id: string;
    name: string;
    description?: string;
    tags?: string[];
    examples?: string[];
}

export interface AgentClusterInsightRequest extends InsightRequest {
    type: "AgentClusterInsight";
    agentName: string;
    modelConfiguration?: InsightModelConfiguration;
}

export interface AgentClusterInsightResult extends InsightResult {
    type: "AgentClusterInsight";
    clusterInsight: ClusterInsightResult;
}

export interface AgentDataGenerationJobSource extends DataGenerationJobSource {
    description?: string;
    type: "agent";
    agent_name: string;
    agent_version?: string;
}

export interface AgentDefinition {
    kind: AgentKind;
    rai_config?: RaiConfig;
}

export type AgentDefinitionOptInKeys = "A2AAgents=V1Preview" | "WorkflowAgents=V1Preview" | "ExternalAgents=V1Preview" | "DraftAgents=V1Preview" | "VoiceAgents=V1Preview" | "DigitalWorker=V1Preview" | "GitHubCopilot=V1Preview" | "Skills=V1Preview" | "EgressCredentialRules=V1Preview" | "MicrosoftCopilot=V1Preview";

export type AgentDefinitionUnion = HostedAgentDefinition | PromptAgentDefinition | WorkflowAgentDefinition | ExternalAgentDefinition | VoiceAgentBaseDefinitionUnion | AgentDefinition;

// @deprecated
export type AgentEndpoint = AgentEndpointConfig;

export interface AgentEndpointAuthorizationScheme {
    type: AgentEndpointAuthorizationSchemeType;
}

export type AgentEndpointAuthorizationSchemeType = "Entra" | "BotService" | "BotServiceRbac" | "BotServiceTenant" | "AccessBoundary";

export type AgentEndpointAuthorizationSchemeUnion = EntraAuthorizationScheme | BotServiceAuthorizationScheme | BotServiceRbacAuthorizationScheme | BotServiceTenantAuthorizationScheme | AccessBoundaryAuthorizationScheme | AgentEndpointAuthorizationScheme;

export interface AgentEndpointConfig {
    version_selector?: VersionSelector;
    protocol_configuration?: ProtocolConfiguration;
    authorization_schemes?: AgentEndpointAuthorizationSchemeUnion[];
    readonly publish_approval_status?: PublishApprovalStatus;
}

export interface AgentEvaluatorGenerationJobSource extends EvaluatorGenerationJobSource {
    description?: string;
    type: "agent";
    agent_name: string;
    agent_version?: string;
}

export interface AgentFilterTraceSource extends TraceSource {
    type: "agent_filter";
    agent_id?: string;
    agent_name?: string;
    agent_version?: string;
    start_time?: Date;
    end_time?: Date;
    max_traces?: number;
    filter_strategy?: FilterStrategyType;
}

export interface AgentHarness {
    type: string;
}

export type AgentHarnessUnion = MicrosoftCopilotHarness | GitHubCopilotHarness | AgentHarness;

export interface AgenticIdentityPreviewCredentials extends BaseCredentials {
    readonly type: "AgenticIdentityToken_Preview";
}

export interface AgentIdentity {
    principal_id: string;
    client_id: string;
    status?: AgentIdentityStatus;
}

export type AgentIdentityStatus = "active" | "disabled";

export interface AgentInsight {
    readonly id: string;
    readonly monitor_id: string;
    readonly agent_name: string;
    readonly agent_version: string;
    readonly title: string;
    readonly severity: AgentInsightSeverity;
    readonly category: string;
    readonly status: AgentInsightStatus;
    readonly trace_count: number;
    readonly created_at: Date;
    readonly updated_at: Date;
    readonly description: string;
    readonly details?: AgentInsightDetails;
}

export interface AgentInsightDetails {
    highlighted_traces: AgentInsightHighlightedTrace[];
    linked_traces: AgentInsightLinkedTrace[];
    recommended_actions: AgentInsightRecommendedAction;
}

export interface AgentInsightEstimatedCost {
    amount: number;
    currency: "USD";
}

export interface AgentInsightHighlightedTrace {
    readonly trace_id: string;
    summary: string;
    duration_ms: number;
    total_tokens?: number;
    timestamp: Date;
}

export interface AgentInsightJsonObject {
    [key: string]: AgentInsightJsonValue;
}

export type AgentInsightJsonValue = string | number | boolean | null | AgentInsightJsonObject | AgentInsightJsonValue[];

export interface AgentInsightLinkedTrace {
    readonly trace_id: string;
    readonly timestamp: Date;
}

export interface AgentInsightMonitor {
    readonly id: string;
    readonly agent_name: string;
    readonly enabled: boolean;
    readonly run_interval_hours: number;
    readonly model_deployment_name: string;
    readonly next_scheduled_run_at?: Date;
    readonly estimated_cost?: AgentInsightEstimatedCost;
    readonly suspension: AgentInsightSuspension | null;
    readonly agent_summary?: AgentInsightSummary;
    readonly priorities?: AgentInsightPrioritiesRead;
    readonly updated_at: Date;
}

export interface AgentInsightMonitorCreate {
    agent_name: string;
    enabled?: boolean;
    run_interval_hours?: number;
    model_deployment_name: string;
}

export interface AgentInsightMonitorListItem {
    readonly id: string;
    readonly agent_name: string;
    readonly enabled: boolean;
    readonly run_interval_hours: number;
    readonly model_deployment_name: string;
    readonly next_scheduled_run_at?: Date;
    readonly estimated_cost?: AgentInsightEstimatedCost;
    readonly suspension: AgentInsightSuspension | null;
    readonly priorities?: AgentInsightPrioritiesRead;
    readonly updated_at: Date;
}

export interface AgentInsightMonitorsCancelRunOptionalParams extends OperationOptions {
}

export interface AgentInsightMonitorsCreateOptionalParams extends OperationOptions {
    enabled?: boolean;
    runIntervalHours?: number;
    priorities?: AgentInsightPriorities;
}

export interface AgentInsightMonitorsCreateRunOptionalParams extends OperationOptions {
    updateIntervalInMs?: number;
    operationId?: string;
    lookbackHours?: number;
}

export interface AgentInsightMonitorsDeleteOptionalParams extends OperationOptions {
}

export interface AgentInsightMonitorsGetInsightOptionalParams extends OperationOptions {
    includeDetails?: boolean;
}

export interface AgentInsightMonitorsGetOptionalParams extends OperationOptions {
}

export interface AgentInsightMonitorsGetRunOptionalParams extends OperationOptions {
}

export interface AgentInsightMonitorsListInsightsOptionalParams extends OperationOptions {
    after?: string;
    before?: string;
    limit?: number;
    order?: PageOrder;
    categories?: string[];
    severities?: AgentInsightSeverity[];
    statuses?: AgentInsightStatus[];
    includeDetails?: boolean;
}

export interface AgentInsightMonitorsListOptionalParams extends OperationOptions {
    after?: string;
    before?: string;
    limit?: number;
    order?: PageOrder;
    agentName?: string;
}

export interface AgentInsightMonitorsListRunsOptionalParams extends OperationOptions {
    after?: string;
    before?: string;
    limit?: number;
    order?: PageOrder;
    status?: JobStatus;
    trigger?: AgentInsightRunTrigger;
}

export interface AgentInsightMonitorsOperations {
    updateInsight: (monitorId: string, insightId: string, options?: AgentInsightMonitorsUpdateInsightOptionalParams) => Promise<AgentInsight>;
    getInsight: (monitorId: string, insightId: string, options?: AgentInsightMonitorsGetInsightOptionalParams) => Promise<AgentInsight>;
    listInsights: (monitorId: string, options?: AgentInsightMonitorsListInsightsOptionalParams) => PagedAsyncIterableIterator<AgentInsight>;
    cancelRun: (monitorId: string, runId: string, options?: AgentInsightMonitorsCancelRunOptionalParams) => Promise<AgentInsightRun>;
    getRun: (monitorId: string, runId: string, options?: AgentInsightMonitorsGetRunOptionalParams) => Promise<AgentInsightRun>;
    listRuns: (monitorId: string, options?: AgentInsightMonitorsListRunsOptionalParams) => PagedAsyncIterableIterator<AgentInsightRun>;
    createRun: (monitorId: string, options?: AgentInsightMonitorsCreateRunOptionalParams) => RunPoller<AgentInsightRunResult>;
    reset: (monitorId: string, options?: AgentInsightMonitorsResetOptionalParams) => Promise<void>;
    update: (monitorId: string, options?: AgentInsightMonitorsUpdateOptionalParams) => Promise<AgentInsightMonitor>;
    deleteAgentInsightMonitor: (monitorId: string, options?: AgentInsightMonitorsDeleteOptionalParams) => Promise<void>;
    get: (monitorId: string, options?: AgentInsightMonitorsGetOptionalParams) => Promise<AgentInsightMonitor>;
    create: (agentName: string, modelDeploymentName: string, options?: AgentInsightMonitorsCreateOptionalParams) => Promise<AgentInsightMonitor>;
    list: (options?: AgentInsightMonitorsListOptionalParams) => PagedAsyncIterableIterator<AgentInsightMonitorListItem>;
}

export interface AgentInsightMonitorsResetOptionalParams extends OperationOptions {
}

export interface AgentInsightMonitorsUpdateInsightOptionalParams extends OperationOptions {
    status?: AgentInsightStatus;
}

export interface AgentInsightMonitorsUpdateOptionalParams extends OperationOptions {
    enabled?: boolean;
    runIntervalHours?: number;
    modelDeploymentName?: string;
    priorities?: AgentInsightPriorities;
}

export interface AgentInsightMonitorUpdate {
    enabled?: boolean;
    run_interval_hours?: number;
    model_deployment_name?: string;
    overview_override?: AgentInsightsOverviewOverride;
}

export type AgentInsightOverviewSource = "generated" | "user_override";

export interface AgentInsightPriorities {
    categories: string[];
    instructions?: string;
}

export interface AgentInsightPrioritiesRead {
    categories: string[];
    instructions?: string;
}

export type AgentInsightPromptSurface = "instructions" | "tool";

export interface AgentInsightProposedFix {
    kind: AgentInsightProposedFixKind;
    text: string;
    changes?: AgentInsightProposedFixChange[];
}

export interface AgentInsightProposedFixChange {
    path?: string;
    language?: string;
    diff?: string;
    surface?: AgentInsightPromptSurface;
    target?: string;
    old_value?: AgentInsightJsonValue;
    new_value?: AgentInsightJsonValue;
}

export type AgentInsightProposedFixKind = "prose" | "code_change" | "prompt_change";

export interface AgentInsightRecommendedAction {
    proposed_fix: AgentInsightProposedFix;
}

export interface AgentInsightRun {
    readonly id: string;
    inputs?: AgentInsightRunInputs;
    readonly result?: AgentInsightRunResult;
    readonly status: JobStatus;
    readonly error?: ErrorModel;
    readonly monitor_id: string;
    readonly agent_name: string;
    readonly trigger: AgentInsightRunTrigger;
    readonly created_at: Date;
    readonly updated_at: Date;
    readonly window_start: Date;
    readonly window_end: Date;
    readonly started_at?: Date;
    readonly completed_at?: Date;
    readonly model_deployment_name: string;
}

export interface AgentInsightRunCreate {
    lookback_hours?: number;
}

export interface AgentInsightRunInputs {
    lookback_hours?: number;
}

export interface AgentInsightRunResult {
    traces_in_window: number;
    traces_analyzed: number;
    insights_created: number;
    insights_updated: number;
    insights_reopened: number;
    token_usage: AgentInsightTokenUsage;
}

export type AgentInsightRunTrigger = "on_demand" | "scheduled";

export type AgentInsightSeverity = "high" | "medium" | "low";

export interface AgentInsightsOverview {
    content: string;
    source: AgentInsightOverviewSource;
    updated_at: Date;
}

export interface AgentInsightsOverviewOverride {
    content: string;
}

export type AgentInsightStatus = "active" | "resolved" | "ignored";

export interface AgentInsightSummary {
    readonly markdown: string;
}

export interface AgentInsightSuspension {
    code: string;
    message: string;
    occurred_at: Date;
    details?: AgentInsightJsonObject;
}

export interface AgentInsightTokenUsage {
    input_tokens: number;
    output_tokens: number;
    cached_tokens?: number;
    total_tokens: number;
}

export interface AgentInsightUpdate {
    status?: AgentInsightStatus;
}

export type AgentKind = "prompt" | "hosted" | "workflow" | "external" | "voice";

export interface AgentOptimizationAgentCandidateOutput extends AgentOptimizationCandidateOutput {
    type: "agent_optimization";
    mutations?: AgentOptimizationMutationUnion[];
}

export interface AgentOptimizationAppInsightsTraceConnectionConfiguration extends AgentOptimizationTraceConnectionConfiguration {
    type: "application_insights";
    resource_id: string;
    agent_name?: string;
}

export interface AgentOptimizationBaselineAgentConfiguration {
    system_prompt?: string;
    current_model?: string;
    skills?: AgentOptimizationSkill[];
    tools?: ChatCompletionTool[];
}

export interface AgentOptimizationCandidate {
    candidate_id: string;
    job_id: string;
    name: string;
    status: AgentOptimizationCandidateStatus;
    error?: ErrorModel;
    started_at: Date;
    output?: AgentOptimizationCandidateOutputUnion;
    execution_summary?: AgentOptimizationSkillExecutionSummary;
    resolved_context?: AgentOptimizationSkillResolvedContext;
    rationale?: string;
    files?: AgentOptimizationCandidateFile[];
    agent_version?: string;
    evaluation?: AgentOptimizationCandidateEvaluation;
    promotion?: AgentOptimizationCandidatePromotionInfo;
}

export interface AgentOptimizationCandidateEvaluation {
    score?: number;
    avg_tokens?: number;
    avg_latency_ms?: number;
    eval_id?: string;
    eval_run_id?: string;
    completed_at?: Date;
}

export type AgentOptimizationCandidateExpand = "mutations";

export interface AgentOptimizationCandidateFile {
    path: string;
    type: string;
    size_in_bytes: number;
}

export interface AgentOptimizationCandidateOutput {
    type: AgentOptimizationConfigurationType;
}

export type AgentOptimizationCandidateOutputUnion = AgentOptimizationAgentCandidateOutput | AgentOptimizationPromptCandidateOutput | AgentOptimizationSkillCandidateOutput | AgentOptimizationCandidateOutput;

export interface AgentOptimizationCandidatePromotionInfo {
    promoted_at: Date;
    promoted_agent: AgentReference;
}

export interface AgentOptimizationCandidateSearchConfiguration {
    max_candidates?: number;
}

export type AgentOptimizationCandidateStatus = "generating" | "evaluating" | "completed" | "failed" | "skipped";

export interface AgentOptimizationConfiguration extends AgentOptimizationConfigurationBase {
    type: "agent_optimization";
    goal?: AgentOptimizationGoal;
    evaluation_configuration: AgentOptimizationEvaluationConfiguration;
    candidate_search_configuration: AgentOptimizationCandidateSearchConfiguration;
    baseline_agent_configuration?: AgentOptimizationBaselineAgentConfiguration;
    agent_optimization_space: AgentOptimizationSpace;
}

export interface AgentOptimizationConfigurationBase {
    type: AgentOptimizationConfigurationType;
}

export type AgentOptimizationConfigurationBaseUnion = AgentOptimizationConfiguration | PromptOptimizationConfiguration | SkillOptimizationConfiguration | AgentOptimizationConfigurationBase;

export type AgentOptimizationConfigurationType = "agent_optimization" | "prompt_optimization" | "skill_optimization";

export interface AgentOptimizationCostEstimate {
    currency: string;
    total?: AgentOptimizationEstimateBand;
    by_stage?: AgentOptimizationStageEstimate;
    unpriced_stages?: AgentOptimizationStage[];
}

export type AgentOptimizationDataSourceType = "inline" | "dataset_reference";

export interface AgentOptimizationEstimateBand {
    low: number;
    typical: number;
    ceiling: number;
}

export interface AgentOptimizationEstimateInputs {
    target_configuration?: AgentOptimizationTargetConfigurationUnion;
    optimization_model_configuration: AgentOptimizationModelConfiguration;
    optimization_configuration: AgentOptimizationConfiguration;
}

export interface AgentOptimizationEstimateResult {
    call_counts?: AgentOptimizationStageEstimate;
    cost?: AgentOptimizationCostEstimate;
    prices_as_of?: Date;
}

export interface AgentOptimizationEvaluationConfiguration {
    training_set: AgentOptimizationEvaluationSetUnion;
    validation_set?: AgentOptimizationEvaluationSetUnion;
    evaluators: AgentOptimizationEvaluator[];
    evaluation_model: EvaluationModelConfiguration;
    max_concurrent_agent_runs?: number;
}

export interface AgentOptimizationEvaluationSet {
    type: AgentOptimizationEvaluationSetType;
}

export type AgentOptimizationEvaluationSetType = "target_completion" | "user_conversation_simulation";

export type AgentOptimizationEvaluationSetUnion = AgentOptimizationTargetCompletionEvaluationSet | AgentOptimizationUserConversationSimulationEvaluationSet | AgentOptimizationEvaluationSet;

export interface AgentOptimizationEvaluator {
    name: string;
    version?: string;
    initialization_parameters?: Record<string, any>;
}

export interface AgentOptimizationEvaluatorGenerationConfiguration {
    type: AgentOptimizationEvaluatorGenerationSourceType;
    prompt?: string;
}

export type AgentOptimizationEvaluatorGenerationConfigurationUnion = AgentOptimizationTraceEvaluatorGenerationConfiguration | AgentOptimizationEvaluatorGenerationConfiguration;

export type AgentOptimizationEvaluatorGenerationSourceType = "agent_traces";

export interface AgentOptimizationFixedTraceWindow extends AgentOptimizationTraceWindow {
    type: "fixed";
    start_time: Date;
    end_time: Date;
    max_traces?: number;
}

export interface AgentOptimizationFoundryAgentTargetConfiguration extends AgentOptimizationTargetConfiguration {
    type: "foundry_agent";
    name: string;
    version?: string;
}

export interface AgentOptimizationFoundrySkillOutputReference extends AgentOptimizationSkillOutputReference {
    type: "foundry_skill";
    name: string;
    version?: string;
}

export interface AgentOptimizationFoundrySkillReference extends AgentOptimizationSkillReference {
    type: "foundry_skill";
    name: string;
    version: string;
}

export type AgentOptimizationGoal = "improve_quality";

export interface AgentOptimizationInstructionsMutation extends AgentOptimizationMutation {
    type: "instructions";
    value?: string;
}

export interface AgentOptimizationJob {
    readonly id?: string;
    readonly result?: AgentOptimizationJobResult;
    readonly status?: JobStatus;
    readonly error?: ErrorModel;
    display_name?: string;
    target_configuration?: AgentOptimizationTargetConfigurationUnion;
    optimization_model_configuration: AgentOptimizationModelConfiguration;
    optimization_configuration: AgentOptimizationConfigurationBaseUnion;
    readonly run_duration_ms?: number;
    readonly created_at?: Date;
    readonly updated_at?: Date;
    readonly warnings?: string[];
}

export interface AgentOptimizationJobLatency {
    stage: AgentOptimizationStage;
    model?: string;
    avg_latency_ms: number;
    call_count: number;
}

export interface AgentOptimizationJobResult {
    candidate_summary?: AgentOptimizationResultCandidateSummary;
    token_usage: AgentOptimizationJobTokenUsage[];
    latency_metrics: AgentOptimizationJobLatency[];
    termination_reason?: AgentOptimizationTerminationReason;
}

export interface AgentOptimizationJobTokenUsage {
    stage: AgentOptimizationStage;
    model?: string;
    input_tokens?: number;
    output_tokens?: number;
    total_tokens?: number;
    cached_tokens?: number;
    reasoning_tokens?: number;
}

export interface AgentOptimizationModelConfiguration {
    model: string;
}

export interface AgentOptimizationModelMutation extends AgentOptimizationMutation {
    type: "model";
    value?: string;
}

export interface AgentOptimizationMutation {
    type: TargetAttribute;
}

export type AgentOptimizationMutationUnion = AgentOptimizationInstructionsMutation | AgentOptimizationModelMutation | AgentOptimizationSkillsMutation | AgentOptimizationToolsMutation | AgentOptimizationMutation;

export interface AgentOptimizationPromptCandidateOutput extends AgentOptimizationCandidateOutput {
    type: "prompt_optimization";
    mutations?: AgentOptimizationMutationUnion[];
}

export interface AgentOptimizationResultCandidateSummary {
    completed_candidate_count: number;
    baseline_id?: string;
    best_id?: string;
    baseline_score?: number;
    best_score?: number;
    latest_promoted_candidate?: AgentOptimizationCandidatePromotionInfo;
}

export interface AgentOptimizationSkill {
    name: string;
    description: string;
    body?: string;
}

export interface AgentOptimizationSkillArtifactValidation extends AgentOptimizationSkillValidation {
    type: "artifact";
    id: AgentOptimizationSkillValidationId;
    status: AgentOptimizationSkillValidationStatus;
    details: string;
    error_code?: string;
    score?: number;
}

export interface AgentOptimizationSkillCandidateOutput extends AgentOptimizationCandidateOutput {
    type: "skill_optimization";
    skill_results?: AgentOptimizationSkillResult[];
}

export interface AgentOptimizationSkillExecutionStep {
    name: string;
    status: AgentOptimizationSkillExecutionStepStatus;
    summary?: string;
    step_details?: Record<string, any>;
    error_code?: string;
}

export type AgentOptimizationSkillExecutionStepStatus = "not_started" | "in_progress" | "completed" | "failed" | "skipped" | "cancelled";

export interface AgentOptimizationSkillExecutionSummary {
    updated_at: Date;
    steps: AgentOptimizationSkillExecutionStep[];
}

export interface AgentOptimizationSkillOutputReference {
    type: AgentOptimizationSkillReferenceType;
}

export type AgentOptimizationSkillOutputReferenceUnion = AgentOptimizationFoundrySkillOutputReference | AgentOptimizationSkillOutputReference;

export interface AgentOptimizationSkillReference {
    type: AgentOptimizationSkillReferenceType;
}

export type AgentOptimizationSkillReferenceType = "foundry_skill";

export type AgentOptimizationSkillReferenceUnion = AgentOptimizationFoundrySkillReference | AgentOptimizationSkillReference;

export interface AgentOptimizationSkillResolvedContext {
    source_trace_ids?: string[];
    agent_skills?: AgentOptimizationSkillReferenceUnion[];
}

export interface AgentOptimizationSkillResult {
    status: AgentOptimizationSkillResultStatus;
    input_skill?: AgentOptimizationSkillReferenceUnion;
    output_skill: AgentOptimizationSkillOutputReferenceUnion;
    rationale?: string;
    validations?: AgentOptimizationSkillValidationUnion[];
    error?: AgentOptimizationSkillResultError;
}

export interface AgentOptimizationSkillResultError {
    code: string;
    message: string;
}

export type AgentOptimizationSkillResultStatus = "created" | "no_change" | "rejected" | "pending" | "failed" | "publication_unknown";

export interface AgentOptimizationSkillsMutation extends AgentOptimizationMutation {
    type: "skills";
    value?: AgentOptimizationSkill[];
}

export interface AgentOptimizationSkillValidation {
    type: AgentOptimizationSkillValidationType;
}

export type AgentOptimizationSkillValidationId = "schema" | "format" | "pii" | "lint-scripts" | "quality" | "security-scan" | "overlap" | "package_integrity" | "target_compatibility" | "evidence_provenance";

export type AgentOptimizationSkillValidationStatus = "passed" | "failed" | "warning" | "skipped" | "unavailable";

export type AgentOptimizationSkillValidationType = "artifact";

export type AgentOptimizationSkillValidationUnion = AgentOptimizationSkillArtifactValidation | AgentOptimizationSkillValidation;

export interface AgentOptimizationSpace {
    target_attributes?: TargetAttribute[];
    model_search_space?: string[];
}

export type AgentOptimizationStage = "agent" | "evaluation" | "optimization";

export interface AgentOptimizationStageEstimate {
    agent?: AgentOptimizationEstimateBand;
    evaluation?: AgentOptimizationEstimateBand;
    optimization?: AgentOptimizationEstimateBand;
}

export interface AgentOptimizationTargetCompletionDatasetReferenceDataSource extends AgentOptimizationTargetCompletionDataSource {
    type: "dataset_reference";
    name: string;
    version: string;
}

export interface AgentOptimizationTargetCompletionDataSource {
    type: AgentOptimizationDataSourceType;
}

export type AgentOptimizationTargetCompletionDataSourceUnion = AgentOptimizationTargetCompletionInlineDataSource | AgentOptimizationTargetCompletionDatasetReferenceDataSource | AgentOptimizationTargetCompletionDataSource;

export interface AgentOptimizationTargetCompletionEvaluationSet extends AgentOptimizationEvaluationSet {
    type: "target_completion";
    source: AgentOptimizationTargetCompletionDataSourceUnion;
}

export interface AgentOptimizationTargetCompletionInlineDataSource extends AgentOptimizationTargetCompletionDataSource {
    type: "inline";
    test_cases: AgentOptimizationTargetCompletionTestCase[];
}

export interface AgentOptimizationTargetCompletionTestCase {
    query: string;
    ground_truth?: string;
}

export interface AgentOptimizationTargetConfiguration {
    type: AgentOptimizationTargetConfigurationType;
}

export type AgentOptimizationTargetConfigurationType = "foundry_agent";

export type AgentOptimizationTargetConfigurationUnion = AgentOptimizationFoundryAgentTargetConfiguration | AgentOptimizationTargetConfiguration;

export type AgentOptimizationTerminationReason = "completed" | "budget_exhausted" | "candidate_screening_stalled";

export interface AgentOptimizationToolsMutation extends AgentOptimizationMutation {
    type: "tools";
    value?: ChatCompletionTool[];
}

export interface AgentOptimizationTraceConnectionConfiguration {
    type: AgentOptimizationTraceConnectionType;
}

export type AgentOptimizationTraceConnectionConfigurationUnion = AgentOptimizationAppInsightsTraceConnectionConfiguration | AgentOptimizationTraceConnectionConfiguration;

export type AgentOptimizationTraceConnectionType = "application_insights";

export interface AgentOptimizationTraceEvaluatorGenerationConfiguration extends AgentOptimizationEvaluatorGenerationConfiguration {
    type: "agent_traces";
    trace_window?: AgentOptimizationTraceWindowUnion;
}

export interface AgentOptimizationTraceIdsTraceWindow extends AgentOptimizationTraceWindow {
    type: "trace_ids";
    trace_ids: string[];
    lookback_hours: number;
}

export interface AgentOptimizationTraceWindow {
    type: AgentOptimizationTraceWindowType;
}

export type AgentOptimizationTraceWindowType = "fixed" | "trace_ids";

export type AgentOptimizationTraceWindowUnion = AgentOptimizationFixedTraceWindow | AgentOptimizationTraceIdsTraceWindow | AgentOptimizationTraceWindow;

export interface AgentOptimizationUserConversationSimulationDatasetReferenceDataSource extends AgentOptimizationUserConversationSimulationDataSource {
    type: "dataset_reference";
    name: string;
    version: string;
}

export interface AgentOptimizationUserConversationSimulationDataSource {
    type: AgentOptimizationDataSourceType;
}

export type AgentOptimizationUserConversationSimulationDataSourceUnion = AgentOptimizationUserConversationSimulationInlineDataSource | AgentOptimizationUserConversationSimulationDatasetReferenceDataSource | AgentOptimizationUserConversationSimulationDataSource;

export interface AgentOptimizationUserConversationSimulationEvaluationSet extends AgentOptimizationEvaluationSet {
    type: "user_conversation_simulation";
    source: AgentOptimizationUserConversationSimulationDataSourceUnion;
    default_simulation_configuration?: UserConversationSimulationConfiguration;
}

export interface AgentOptimizationUserConversationSimulationInlineDataSource extends AgentOptimizationUserConversationSimulationDataSource {
    type: "inline";
    test_cases: UserConversationSimulationTestCase[];
}

export type AgentProtocol = "activity" | "responses" | "a2a" | "mcp" | "invocations" | "voice" | "invocations_ws" | "voice_conversation_engine";

export interface AgentReference {
    type: "agent_reference";
    name: string;
    version?: string;
}

export interface AgentsCancelOptimizationJobOptionalParams extends OperationOptions {
}

export interface AgentsCreateAgentFromManifestOptionalParams extends OperationOptions {
    foundryFeatures?: "A2AAgents=V1Preview";
    metadata?: Record<string, string>;
    description?: string;
}

export interface AgentsCreateAgentVersionFromManifestOptionalParams extends OperationOptions {
    foundryFeatures?: "A2AAgents=V1Preview";
    metadata?: Record<string, string>;
    description?: string;
}

export interface AgentsCreateFromPromptOptionalParams extends OperationOptions {
}

export interface AgentsCreateOptimizationJobOptionalParams extends OperationOptions {
    updateIntervalInMs?: number;
    operationId?: string;
}

export interface AgentsCreateOptionalParams extends OperationOptions {
    foundryFeatures?: AgentDefinitionOptInKeys;
    state?: AgentState;
    metadata?: Record<string, string>;
    description?: string;
    blueprintReference?: AgentBlueprintReferenceUnion;
    digitalWorkerType?: DigitalWorkerType;
    draft?: boolean;
    agentEndpoint?: AgentEndpointConfig;
    agentCard?: AgentCard;
}

export interface AgentsCreateSessionOptionalParams extends OperationOptions {
    agentSessionId?: string;
}

export interface AgentsCreateTelephonyBindingOptionalParams extends OperationOptions {
    foundryFeatures?: "VoiceAgents=V1Preview";
    repeatabilityRequestId?: string;
    repeatabilityFirstSent?: Date;
}

export interface AgentsCreateVersionFromCodeOptionalParams extends OperationOptions {
    foundryFeatures?: AgentDefinitionOptInKeys;
}

export interface AgentsCreateVersionOptionalParams extends OperationOptions {
    foundryFeatures?: AgentDefinitionOptInKeys;
    metadata?: Record<string, string>;
    description?: string;
    blueprintReference?: AgentBlueprintReferenceUnion;
    digitalWorkerType?: DigitalWorkerType;
    draft?: boolean;
}

export interface AgentsDeleteOptimizationJobOptionalParams extends OperationOptions {
}

export interface AgentsDeleteOptionalParams extends OperationOptions {
    force?: boolean;
}

export interface AgentsDeleteSessionFileOptionalParams extends OperationOptions {
    recursive?: boolean;
}

export interface AgentsDeleteSessionOptionalParams extends OperationOptions {
}

export interface AgentsDeleteTelephonyBindingOptionalParams extends OperationOptions {
    foundryFeatures?: "VoiceAgents=V1Preview";
}

export interface AgentsDeleteVersionOptionalParams extends OperationOptions {
    force?: boolean;
}

export interface AgentsDisableOptionalParams extends OperationOptions {
}

export interface AgentsDownloadAgentCodeOptionalParams extends OperationOptions {
    agentVersion?: string;
}

export type AgentsDownloadAgentCodeResponse = {
    blobBody?: Promise<Blob>;
    readableStreamBody?: NodeReadableStream;
};

export interface AgentsDownloadOptimizationJobFileOptionalParams extends OperationOptions {
    candidateId?: string;
}

export type AgentsDownloadOptimizationJobFileResponse = {
    blobBody?: Promise<Blob>;
    readableStreamBody?: NodeReadableStream;
};

export interface AgentsDownloadSessionFileOptionalParams extends OperationOptions {
}

export type AgentsDownloadSessionFileResponse = {
    blobBody?: Promise<Blob>;
    readableStreamBody?: NodeReadableStream;
};

export interface AgentsEnableOptionalParams extends OperationOptions {
}

export interface AgentSessionResource {
    agent_session_id: string;
    version_indicator: VersionIndicatorUnion;
    status: AgentSessionStatus;
    readonly created_at: Date;
    readonly last_accessed_at: Date;
    readonly expires_at: Date;
    readonly stopped_at?: Date;
}

export type AgentSessionStatus = "creating" | "active" | "idle" | "updating" | "failed" | "deleting" | "deleted" | "expired";

export interface AgentsEstimateOptimizationJobOptionalParams extends OperationOptions {
}

export interface AgentsGetAuthorizationOptionalParams extends OperationOptions {
}

export interface AgentsGetOptimizationCandidateOptionalParams extends OperationOptions {
}

export interface AgentsGetOptimizationJobOptionalParams extends OperationOptions {
}

export interface AgentsGetOptionalParams extends OperationOptions {
}

export interface AgentsGetSessionLogStreamOptionalParams extends OperationOptions {
}

export interface AgentsGetSessionOptionalParams extends OperationOptions {
}

export interface AgentsGetTelephonyBindingOptionalParams extends OperationOptions {
    foundryFeatures?: "VoiceAgents=V1Preview";
}

export interface AgentsGetVersionOptionalParams extends OperationOptions {
}

export interface AgentsGrantAuthorizationOptionalParams extends OperationOptions {
}

export interface AgentsListOptimizationCandidatesOptionalParams extends OperationOptions {
    expand?: AgentOptimizationCandidateExpand[];
    limit?: number;
    order?: PageOrder;
    after?: string;
    before?: string;
}

export interface AgentsListOptimizationJobsOptionalParams extends OperationOptions {
    limit?: number;
    order?: PageOrder;
    after?: string;
    before?: string;
    status?: JobStatus;
    agentName?: string;
}

export interface AgentsListOptionalParams extends OperationOptions {
    kind?: AgentKind;
    limit?: number;
    order?: PageOrder;
    after?: string;
    before?: string;
}

export interface AgentsListSessionFilesOptionalParams extends OperationOptions {
    path?: string;
    limit?: number;
    order?: PageOrder;
    after?: string;
    before?: string;
}

export interface AgentsListSessionsOptionalParams extends OperationOptions {
    limit?: number;
    order?: PageOrder;
    after?: string;
    before?: string;
}

export interface AgentsListTelephonyBindingsOptionalParams extends OperationOptions {
    foundryFeatures?: "VoiceAgents=V1Preview";
    provider?: TelephonyProvider;
    limit?: number;
    order?: PageOrder;
    after?: string;
    before?: string;
}

export interface AgentsListTelephonyCallsOptionalParams extends OperationOptions {
    foundryFeatures?: "VoiceAgents=V1Preview";
    provider?: TelephonyProvider;
    status?: TelephonyCallStatus;
    startedAfter?: Date;
    startedBefore?: Date;
    limit?: number;
    order?: PageOrder;
    after?: string;
    before?: string;
}

export interface AgentsListVersionsOptionalParams extends OperationOptions {
    foundryFeatures?: "DraftAgents=V1Preview";
    limit?: number;
    order?: PageOrder;
    after?: string;
    before?: string;
    includeDrafts?: boolean;
}

export interface AgentsOperations {
    revokeAuthorization: (agentName: string, connection: string, options?: AgentsRevokeAuthorizationOptionalParams) => Promise<void>;
    grantAuthorization: (agentName: string, connection: string, options?: AgentsGrantAuthorizationOptionalParams) => Promise<ConnectionAuthorization>;
    getAuthorization: (agentName: string, connection: string, options?: AgentsGetAuthorizationOptionalParams) => Promise<ConnectionAuthorization>;
    deleteSessionFile: (agentName: string, sessionId: string, path: string, options?: AgentsDeleteSessionFileOptionalParams) => Promise<void>;
    listSessionFiles: (agentName: string, sessionId: string, options?: AgentsListSessionFilesOptionalParams) => PagedAsyncIterableIterator<SessionDirectoryEntry>;
    downloadSessionFile: (agentName: string, sessionId: string, path: string, options?: AgentsDownloadSessionFileOptionalParams) => Promise<AgentsDownloadSessionFileResponse>;
    uploadSessionFile: (agentName: string, sessionId: string, path: string, content: Uint8Array, options?: AgentsUploadSessionFileOptionalParams) => Promise<SessionFileWriteResponse>;
    getMicrosoft365PublishDefaults: (agentName: string, options?: GetMicrosoft365PublishDefaultsOptionalParams) => Promise<Microsoft365PublishDefaults>;
    getMicrosoft365Package: (agentName: string, publishScope: Microsoft365PublishScope, options?: GetMicrosoft365PackageOptionalParams) => Promise<GetMicrosoft365PackageResponse>;
    unpublishFromMicrosoft365: (agentName: string, options?: UnpublishFromMicrosoft365OptionalParams) => Promise<void>;
    publishToMicrosoft365: (agentName: string, publishScope: Microsoft365PublishScope, options?: PublishToMicrosoft365OptionalParams) => Promise<Microsoft365PublishResponse>;
    promoteOptimizationCandidate: (jobId: string, candidateId: string, options?: AgentsPromoteOptimizationCandidateOptionalParams) => Promise<AgentOptimizationCandidate>;
    getOptimizationCandidate: (jobId: string, candidateId: string, options?: AgentsGetOptimizationCandidateOptionalParams) => Promise<AgentOptimizationCandidate>;
    listOptimizationCandidates: (jobId: string, options?: AgentsListOptimizationCandidatesOptionalParams) => PagedAsyncIterableIterator<AgentOptimizationCandidate>;
    deleteOptimizationJob: (jobId: string, options?: AgentsDeleteOptimizationJobOptionalParams) => Promise<void>;
    cancelOptimizationJob: (jobId: string, options?: AgentsCancelOptimizationJobOptionalParams) => Promise<AgentOptimizationJob>;
    listOptimizationJobs: (options?: AgentsListOptimizationJobsOptionalParams) => PagedAsyncIterableIterator<AgentOptimizationJob>;
    downloadOptimizationJobFile: (jobId: string, path: string, options?: AgentsDownloadOptimizationJobFileOptionalParams) => Promise<AgentsDownloadOptimizationJobFileResponse>;
    getOptimizationJob: (jobId: string, options?: AgentsGetOptimizationJobOptionalParams) => Promise<AgentOptimizationJob>;
    estimateOptimizationJob: (inputs: AgentOptimizationEstimateInputs, options?: AgentsEstimateOptimizationJobOptionalParams) => Promise<AgentOptimizationEstimateResult>;
    createOptimizationJob: (job: AgentOptimizationJob, options?: AgentsCreateOptimizationJobOptionalParams) => JobPoller<AgentOptimizationJobResult>;
    getSessionLogStream: (agentName: string, agentVersion: string, sessionId: string, options?: AgentsGetSessionLogStreamOptionalParams) => Promise<AgentsDownloadSessionFileResponse>;
    listSessions: (agentName: string, options?: AgentsListSessionsOptionalParams) => PagedAsyncIterableIterator<AgentSessionResource>;
    stopSession: (agentName: string, sessionId: string, options?: AgentsStopSessionOptionalParams) => Promise<void>;
    deleteSession: (agentName: string, sessionId: string, options?: AgentsDeleteSessionOptionalParams) => Promise<void>;
    getSession: (agentName: string, sessionId: string, options?: AgentsGetSessionOptionalParams) => Promise<AgentSessionResource>;
    createSession: (agentName: string, versionIndicator: VersionIndicatorUnion, options?: AgentsCreateSessionOptionalParams) => Promise<AgentSessionResource>;
    disable: (agentName: string, options?: AgentsDisableOptionalParams) => Promise<void>;
    enable: (agentName: string, options?: AgentsEnableOptionalParams) => Promise<void>;
    downloadAgentCode: (agentName: string, options?: AgentsDownloadAgentCodeOptionalParams) => Promise<AgentsDownloadAgentCodeResponse>;
    createVersionFromCode: (agentName: string, codeZipSha256: string, content: CreateAgentVersionFromCodeContent, options?: AgentsCreateVersionFromCodeOptionalParams) => Promise<AgentVersion>;
    updateAgent: (agentName: string, options?: AgentsUpdateAgentObjectOptionalParams) => Promise<Agent>;
    createFromPrompt: (body: GenerateAgentRequest, options?: AgentsCreateFromPromptOptionalParams) => Promise<Agent>;
    patchAgentObject: (agentName: string, options?: AgentsPatchAgentObjectOptionalParams) => Promise<Agent>;
    listVersions: (agentName: string, options?: AgentsListVersionsOptionalParams) => PagedAsyncIterableIterator<AgentVersion>;
    deleteVersion: (agentName: string, agentVersion: string, options?: AgentsDeleteVersionOptionalParams) => Promise<DeleteAgentVersionResponse>;
    getVersion: (agentName: string, agentVersion: string, options?: AgentsGetVersionOptionalParams) => Promise<AgentVersion>;
    createVersion(agentName: string, definition: AgentDefinitionUnion, options?: AgentsCreateVersionOptionalParams): Promise<AgentVersion>;
    createVersion(agentName: string, manifestId: string, parameterValues: Record<string, unknown>, options?: AgentsCreateAgentVersionFromManifestOptionalParams): Promise<AgentVersion>;
    list: (options?: AgentsListOptionalParams) => PagedAsyncIterableIterator<Agent>;
    delete: (agentName: string, options?: AgentsDeleteOptionalParams) => Promise<DeleteAgentResponse>;
    update(agentName: string, manifestId: string, parameterValues: Record<string, unknown>, options?: AgentsUpdateAgentFromManifestOptionalParams): Promise<Agent>;
    update(agentName: string, definition: AgentDefinitionUnion, options?: AgentsUpdateOptionalParams): Promise<Agent>;
    create(name: string, definition: AgentDefinitionUnion, options?: AgentsCreateOptionalParams): Promise<Agent>;
    create(name: string, manifestId: string, parameterValues: Record<string, unknown>, options?: AgentsCreateAgentFromManifestOptionalParams): Promise<Agent>;
    get: (agentName: string, options?: AgentsGetOptionalParams) => Promise<Agent>;
}

export type AgentsPatchAgentObjectOptionalParams = AgentsUpdateAgentObjectOptionalParams;

export interface AgentsPromoteOptimizationCandidateOptionalParams extends OperationOptions {
}

export interface AgentsRevokeAuthorizationOptionalParams extends OperationOptions {
}

export interface AgentsStopSessionOptionalParams extends OperationOptions {
}

export type AgentState = "enabled" | "disabled";

export type AgentStateSource = "agent_instance_identity" | "agent_blueprint";

export interface AgentsUpdateAgentFromManifestOptionalParams extends OperationOptions {
    foundryFeatures?: "A2AAgents=V1Preview";
    metadata?: Record<string, string>;
    description?: string;
}

export interface AgentsUpdateAgentObjectOptionalParams extends OperationOptions {
    foundryFeatures?: "A2AAgents=V1Preview" | "DigitalWorker=V1Preview";
    agentEndpoint?: AgentEndpointConfig;
    agentCard?: AgentCard;
}

export interface AgentsUpdateOptionalParams extends OperationOptions {
    foundryFeatures?: AgentDefinitionOptInKeys;
    metadata?: Record<string, string>;
    description?: string;
    blueprintReference?: AgentBlueprintReferenceUnion;
}

export interface AgentsUpdateTelephonyBindingOptionalParams extends OperationOptions {
    foundryFeatures?: "VoiceAgents=V1Preview";
}

export interface AgentsUploadSessionFileOptionalParams extends OperationOptions {
}

export interface AgentTaxonomyInput extends EvaluationTaxonomyInput {
    type: "agent";
    target: EvaluationTargetUnion;
    riskCategories: RiskCategory[];
}

export interface AgentTracesOptimizationContext extends OptimizationContext {
    type: "agent_traces";
    trace_connection_configuration?: AgentOptimizationTraceConnectionConfigurationUnion;
    trace_window: AgentOptimizationTraceWindowUnion;
}

export type AgentType = "agent" | "agent.version" | "agent.deleted" | "agent.version.deleted" | "agent.container";

export interface AgentVersion {
    metadata?: Record<string, string>;
    object: "agent.version";
    id: string;
    name: string;
    version: string;
    description?: string;
    created_at: Date;
    definition: AgentDefinitionUnion;
    draft?: boolean;
    status?: AgentVersionStatus;
    readonly instance_identity?: AgentIdentity;
    readonly blueprint?: AgentIdentity;
    readonly blueprint_reference?: AgentBlueprintReferenceUnion;
    readonly agent_guid?: string;
}

export type AgentVersionStatus = "creating" | "active" | "failed" | "deleting" | "deleted";

export class AIProjectClient {
    readonly skills: BetaSkillsOperations;
    readonly agentInsightMonitors: AgentInsightMonitorsOperations;
    readonly voiceAgents: VoiceAgentsOperations;
    constructor(endpoint: string, credential: TokenCredential, options?: AIProjectClientOptionalParams);
    readonly toolboxes: ToolboxesOperations;
    readonly evaluators: EvaluatorsOperations;
    readonly indexes: IndexesOperations;
    readonly deployments: DeploymentsOperations;
    readonly datasets: DatasetsOperations;
    readonly connections: ConnectionsOperations;
    readonly evaluationRules: EvaluationRulesOperations;
    readonly agents: AgentsOperations;
    readonly beta: BetaOperations;
    readonly telemetry: TelemetryOperations;
    getOpenAIClient(optsWithAzureAgent?: OpenAIClientOptionsWithAzureAgent): OpenAI;
    get endpoint(): string;
}

export interface AIProjectClientOptionalParams extends ClientOptions {
    apiVersion?: KnownApiVersions;
    tracingOptions?: GenAITracingOptions;
    realtimeOptions?: VoiceAgentRealtimeClientOptions;
    liveOptions?: VoiceAgentLiveClientOptions;
}

export interface AISearchIndexResource {
    project_connection_id?: string;
    index_name?: string;
    query_type?: AzureAISearchQueryType;
    top_k?: number;
    filter?: string;
    index_asset_id?: string;
}

export interface AnswerResource {
    type: AnswerResourceType;
}

export interface AnswerResourceChoice extends AnswerResource {
    type: "choice";
    name: string | null;
    choice: ChoiceValueResource;
    probabilities: ChoiceProbabilityResource[];
    confidence: number;
}

export interface AnswerResourcePredicate extends AnswerResource {
    type: "predicate";
    name: string | null;
    probability: number;
}

export interface AnswerResourceRefusal extends AnswerResource {
    type: "refusal";
    name: string | null;
}

export interface AnswerResourceScore extends AnswerResource {
    type: "score";
    name: string | null;
    score: number;
    probabilities: ScoreProbabilityResource[];
    confidence: number;
}

export type AnswerResourceType = "predicate" | "choice" | "score" | "refusal";

export type AnswerResourceUnion = AnswerResourcePredicate | AnswerResourceChoice | AnswerResourceScore | AnswerResourceRefusal | AnswerResource;

export interface ApiErrorResponse {
    error: ErrorModel;
}

export interface ApiKeyCredentials extends BaseCredentials {
    readonly type: "ApiKey";
    readonly apiKey?: string;
}

export interface ApplyPatchToolParam extends Tool {
    type: "apply_patch";
    allowed_callers?: CallableToolAllowedCaller[];
}

export interface ApproximateLocation {
    type: "approximate";
    country?: string;
    region?: string;
    city?: string;
    timezone?: string;
}

export interface ArtifactProfile {
    category: FoundryModelArtifactProfileCategory;
    signals?: FoundryModelArtifactProfileSignal[];
}

export type AttackStrategy = "easy" | "moderate" | "difficult" | "ascii_art" | "ascii_smuggler" | "atbash" | "base64" | "binary" | "caesar" | "character_space" | "jailbreak" | "ansi_attack" | "character_swap" | "suffix_append" | "string_join" | "unicode_confusable" | "unicode_substitution" | "diacritic" | "flip" | "leetspeak" | "rot13" | "morse" | "url" | "baseline" | "indirect_jailbreak" | "tense" | "multi_turn" | "crescendo";

export interface AtTimeSchedule extends TelephonyCampaignSchedule {
    type: "scheduled";
    scheduled_at: Date;
}

export interface AutoCodeInterpreterToolParam {
    type: "auto";
    file_ids?: string[];
    memory_limit?: ContainerMemoryLimit;
    network_policy?: ContainerNetworkPolicyParamUnion;
}

export interface AzureAgentConfig {
    allowPreview: boolean;
    agentName: string;
}

export interface AzureAIAgentTarget extends EvaluationTarget {
    type: "azure_ai_agent";
    name: string;
    version?: string;
    tool_descriptions?: ToolDescription[];
    tools?: ToolUnion[];
}

export interface AzureAIModelTarget extends EvaluationTarget {
    type: "azure_ai_model";
    model?: string;
    sampling_params?: ModelSamplingParams;
}

export interface AzureAISearchIndex extends Index {
    type: "AzureSearch";
    connectionName: string;
    indexName: string;
    fieldMapping?: FieldMapping;
}

export type AzureAISearchQueryType = "simple" | "semantic" | "vector" | "vector_simple_hybrid" | "vector_semantic_hybrid";

export interface AzureAISearchTool extends Tool {
    type: "azure_ai_search";
    name?: string;
    description?: string;
    tool_configs?: Record<string, ToolConfig>;
    azure_ai_search: AzureAISearchToolResource;
}

export interface AzureAISearchToolboxTool extends ToolboxTool {
    type: "azure_ai_search";
    azure_ai_search: AzureAISearchToolResource;
}

export interface AzureAISearchToolResource {
    indexes: AISearchIndexResource[];
}

export interface AzureFunctionBinding {
    type: "storage_queue";
    storage_queue: AzureFunctionStorageQueue;
}

export interface AzureFunctionDefinition {
    function: {
        name: string;
        description?: string;
        parameters: Record<string, unknown>;
    };
    input_binding: AzureFunctionBinding;
    output_binding: AzureFunctionBinding;
}

export interface AzureFunctionStorageQueue {
    queue_service_endpoint: string;
    queue_name: string;
}

export interface AzureFunctionTool extends Tool {
    type: "azure_function";
    tool_configs?: Record<string, ToolConfig>;
    azure_function: AzureFunctionDefinition;
}

export interface AzureOpenAIModelConfiguration extends RedTeamTargetConfig {
    type: "AzureOpenAIModel";
    modelDeploymentName: string;
}

export interface BaseCredentials {
    readonly type: CredentialType;
}

export type BaseCredentialsUnion = ApiKeyCredentials | EntraIDCredentials | CustomCredential | SASTokenCredentials | NoAuthenticationCredentials | AgenticIdentityPreviewCredentials | BaseCredentials;

export interface BetaEvaluationTaxonomiesCreateOptionalParams extends OperationOptions {
}

export interface BetaEvaluationTaxonomiesDeleteOptionalParams extends OperationOptions {
}

export interface BetaEvaluationTaxonomiesGetOptionalParams extends OperationOptions {
}

export interface BetaEvaluationTaxonomiesListOptionalParams extends OperationOptions {
    inputName?: string;
    inputType?: string;
}

export interface BetaEvaluationTaxonomiesOperations {
    update: (name: string, taxonomy: EvaluationTaxonomy, options?: BetaEvaluationTaxonomiesUpdateOptionalParams) => Promise<EvaluationTaxonomy>;
    create: (name: string, taxonomy: EvaluationTaxonomy, options?: BetaEvaluationTaxonomiesCreateOptionalParams) => Promise<EvaluationTaxonomy>;
    delete: (name: string, options?: BetaEvaluationTaxonomiesDeleteOptionalParams) => Promise<void>;
    list: (options?: BetaEvaluationTaxonomiesListOptionalParams) => PagedAsyncIterableIterator<EvaluationTaxonomy>;
    get: (name: string, options?: BetaEvaluationTaxonomiesGetOptionalParams) => Promise<EvaluationTaxonomy>;
}

export interface BetaEvaluationTaxonomiesUpdateOptionalParams extends OperationOptions {
}

export interface BetaEvaluatorsGetCredentialsOptionalParams extends OperationOptions {
}

export interface BetaEvaluatorsListDiagnosticsOptionalParams extends OperationOptions {
    after?: string;
    before?: string;
    limit?: number;
    order?: PageOrder;
    startTime?: Date;
    endTime?: Date;
    evaluatorVersion?: string;
    dimensionId?: string;
    typeParam?: EvaluatorDiagnosticType[];
}

export interface BetaEvaluatorsOperations {
    getCredentials: (name: string, credentialRequest: EvaluatorCredentialRequest, version: string, options?: BetaEvaluatorsGetCredentialsOptionalParams) => Promise<DatasetCredential>;
    pendingUpload: (name: string, version: string, pendingUploadRequest: PendingUploadRequest, options?: BetaEvaluatorsPendingUploadOptionalParams) => Promise<PendingUploadResponse>;
    listDiagnostics: (name: string, options?: BetaEvaluatorsListDiagnosticsOptionalParams) => PagedAsyncIterableIterator<EvaluatorDiagnosticUnion>;
}

export interface BetaEvaluatorsPendingUploadOptionalParams extends OperationOptions {
}

export interface BetaInsightsGenerateOptionalParams extends OperationOptions {
    foundryFeatures?: "Insights=V1Preview";
    repeatabilityRequestId?: string;
    repeatabilityFirstSent?: Date;
}

export interface BetaInsightsGetOptionalParams extends OperationOptions {
    foundryFeatures?: "Insights=V1Preview";
    includeCoordinates?: boolean;
}

export interface BetaInsightsListOptionalParams extends OperationOptions {
    foundryFeatures?: "Insights=V1Preview";
    insightType?: InsightType;
    evalId?: string;
    runId?: string;
    agentName?: string;
    includeCoordinates?: boolean;
}

export interface BetaInsightsOperations {
    list: (options?: BetaInsightsListOptionalParams) => PagedAsyncIterableIterator<Insight>;
    get: (insightId: string, options?: BetaInsightsGetOptionalParams) => Promise<Insight>;
    generate: (insight: InsightGenerationRequest, options?: BetaInsightsGenerateOptionalParams) => Promise<Insight>;
}

export interface BetaMemoryStoresCreateMemoryOptionalParams extends OperationOptions {
}

export interface BetaMemoryStoresCreateOptionalParams extends OperationOptions {
    description?: string;
    metadata?: Record<string, string>;
}

export interface BetaMemoryStoresDeleteMemoryOptionalParams extends OperationOptions {
}

export interface BetaMemoryStoresDeleteOptionalParams extends OperationOptions {
}

export interface BetaMemoryStoresDeleteScopeOptionalParams extends OperationOptions {
}

export interface BetaMemoryStoresGetMemoryOptionalParams extends OperationOptions {
}

export interface BetaMemoryStoresGetOptionalParams extends OperationOptions {
}

export interface BetaMemoryStoresGetUpdateResultOptionalParams extends OperationOptions {
}

export interface BetaMemoryStoresListMemoriesOptionalParams extends OperationOptions {
    kind?: MemoryItemKind;
    limit?: number;
    order?: PageOrder;
    after?: string;
    before?: string;
}

export interface BetaMemoryStoresListOptionalParams extends OperationOptions {
    limit?: number;
    order?: PageOrder;
    after?: string;
    before?: string;
}

export interface BetaMemoryStoresOperations {
    deleteMemory: (name: string, memoryId: string, options?: BetaMemoryStoresDeleteMemoryOptionalParams) => Promise<DeleteMemoryResponse>;
    listMemories: (name: string, scope: string, options?: BetaMemoryStoresListMemoriesOptionalParams) => PagedAsyncIterableIterator<MemoryItemUnion>;
    getMemory: (name: string, memoryId: string, options?: BetaMemoryStoresGetMemoryOptionalParams) => Promise<MemoryItemUnion>;
    updateMemory: (name: string, memoryId: string, content: string, options?: BetaMemoryStoresUpdateMemoryOptionalParams) => Promise<MemoryItemUnion>;
    createMemory: (name: string, scope: string, content: string, kind: MemoryItemKind, options?: BetaMemoryStoresCreateMemoryOptionalParams) => Promise<MemoryItemUnion>;
    deleteScope: (name: string, scope: string, options?: BetaMemoryStoresDeleteScopeOptionalParams) => Promise<MemoryStoreDeleteScopeResponse>;
    getUpdateResult: (name: string, updateId: string, options?: BetaMemoryStoresGetUpdateResultOptionalParams) => Promise<MemoryStoreUpdateResponse>;
    updateMemories: (name: string, scope: string, options?: BetaMemoryStoresUpdateMemoriesOptionalParams) => PollerLike<OperationState_2<MemoryStoreUpdateCompletedResult>, MemoryStoreUpdateCompletedResult>;
    searchMemories: (name: string, scope: string, options?: BetaMemoryStoresSearchMemoriesOptionalParams) => Promise<MemoryStoreSearchResponse>;
    delete: (name: string, options?: BetaMemoryStoresDeleteOptionalParams) => Promise<DeleteMemoryStoreResponse>;
    list: (options?: BetaMemoryStoresListOptionalParams) => PagedAsyncIterableIterator<MemoryStore>;
    get: (name: string, options?: BetaMemoryStoresGetOptionalParams) => Promise<MemoryStore>;
    update: (name: string, options?: BetaMemoryStoresUpdateOptionalParams) => Promise<MemoryStore>;
    create: (name: string, definition: MemoryStoreDefinitionUnion, options?: BetaMemoryStoresCreateOptionalParams) => Promise<MemoryStore>;
}

export interface BetaMemoryStoresSearchMemoriesOptionalParams extends OperationOptions {
    items?: Record<string, unknown>[];
    previousSearchId?: string;
    options?: MemorySearchOptions;
}

export interface BetaMemoryStoresUpdateMemoriesOptionalParams extends OperationOptions {
    updateIntervalInMs?: number;
    items?: Record<string, unknown>[];
    previousUpdateId?: string;
    updateDelayInSecs?: number;
}

export interface BetaMemoryStoresUpdateMemoryOptionalParams extends OperationOptions {
}

export interface BetaMemoryStoresUpdateOptionalParams extends OperationOptions {
    description?: string;
    metadata?: Record<string, string>;
}

export interface BetaModelsCreateOptions extends OperationOptions {
    weightType?: FoundryModelWeightType;
    baseModel?: string;
    description?: string;
    tags?: Record<string, string>;
    pollingTimeout?: number;
    pollingInterval?: number;
}

export interface BetaModelsDeleteOptionalParams extends OperationOptions {
}

export interface BetaModelsGetCredentialsOptionalParams extends OperationOptions {
}

export interface BetaModelsGetOptionalParams extends OperationOptions {
}

export interface BetaModelsListOptionalParams extends OperationOptions {
}

export interface BetaModelsListVersionsOptionalParams extends OperationOptions {
}

export interface BetaModelsOperations {
    getCredentials: (name: string, version: string, credentialRequest: ModelCredentialRequest, options?: BetaModelsGetCredentialsOptionalParams) => Promise<DatasetCredential>;
    pendingUpload: (name: string, version: string, pendingUploadRequest: ModelPendingUploadRequest, options?: BetaModelsPendingUploadOptionalParams) => Promise<ModelPendingUploadResponse>;
    create: (name: string, version: string, source: string, options?: BetaModelsCreateOptions) => Promise<ModelVersion>;
    update: (name: string, modelVersionUpdate: UpdateModelVersionRequest, version: string, options?: BetaModelsUpdateOptionalParams) => Promise<ModelVersion>;
    delete: (name: string, version: string, options?: BetaModelsDeleteOptionalParams) => Promise<void>;
    get: (name: string, version: string, options?: BetaModelsGetOptionalParams) => Promise<ModelVersion>;
    list: (options?: BetaModelsListOptionalParams) => PagedAsyncIterableIterator<ModelVersion>;
    listVersions: (name: string, options?: BetaModelsListVersionsOptionalParams) => PagedAsyncIterableIterator<ModelVersion>;
}

export interface BetaModelsPendingCreateVersionOptionalParams extends OperationOptions {
}

export interface BetaModelsPendingUploadOptionalParams extends OperationOptions {
}

export interface BetaModelsUpdateOptionalParams extends OperationOptions {
}

export interface BetaOperations {
    schedules: BetaSchedulesOperations;
    routines: BetaRoutinesOperations;
    redTeams: BetaRedTeamsOperations;
    models: BetaModelsOperations;
    memoryStores: BetaMemoryStoresOperations;
    insights: BetaInsightsOperations;
    evaluators: BetaEvaluatorsOperations;
    evaluationTaxonomies: BetaEvaluationTaxonomiesOperations;
    voiceAgents: BetaVoiceAgentsOperations;
}

export interface BetaRedTeamsCreateOptionalParams extends OperationOptions {
}

export interface BetaRedTeamsGetOptionalParams extends OperationOptions {
}

export interface BetaRedTeamsListOptionalParams extends OperationOptions {
}

export interface BetaRedTeamsOperations {
    create: (redTeam: RedTeam, options?: BetaRedTeamsCreateOptionalParams) => Promise<RedTeam>;
    list: (options?: BetaRedTeamsListOptionalParams) => PagedAsyncIterableIterator<RedTeam>;
    get: (name: string, options?: BetaRedTeamsGetOptionalParams) => Promise<RedTeam>;
}

export interface BetaRoutinesCreateOrUpdateOptionalParams extends OperationOptions {
    foundryFeatures?: "Routines=V2Preview";
    description?: string;
    enabled?: boolean;
    triggers?: Record<string, RoutineTriggerUnion>;
    action?: RoutineActionUnion;
    authorization?: RoutineAuthorization;
}

export interface BetaRoutinesDeleteOptionalParams extends OperationOptions {
    foundryFeatures?: "Routines=V2Preview";
}

export interface BetaRoutinesDisableOptionalParams extends OperationOptions {
    foundryFeatures?: "Routines=V2Preview";
}

export interface BetaRoutinesDispatchOptionalParams extends OperationOptions {
    foundryFeatures?: "Routines=V2Preview";
    payload?: RoutineDispatchPayloadUnion;
}

export interface BetaRoutinesEnableOptionalParams extends OperationOptions {
    foundryFeatures?: "Routines=V2Preview";
}

export interface BetaRoutinesGetOptionalParams extends OperationOptions {
    foundryFeatures?: "Routines=V2Preview";
}

export interface BetaRoutinesListOptionalParams extends OperationOptions {
    foundryFeatures?: "Routines=V2Preview";
    limit?: number;
    after?: string;
    order?: PageOrder;
}

export interface BetaRoutinesListRunsOptionalParams extends OperationOptions {
    foundryFeatures?: "Routines=V2Preview";
    filter?: string;
    limit?: number;
    after?: string;
    order?: PageOrder;
}

export interface BetaRoutinesOperations {
    dispatch: (routineName: string, options?: BetaRoutinesDispatchOptionalParams) => Promise<DispatchRoutineResponse>;
    listRuns: (routineName: string, options?: BetaRoutinesListRunsOptionalParams) => PagedAsyncIterableIterator<RoutineRun>;
    delete: (routineName: string, options?: BetaRoutinesDeleteOptionalParams) => Promise<void>;
    list: (options?: BetaRoutinesListOptionalParams) => PagedAsyncIterableIterator<Routine>;
    disable: (routineName: string, options?: BetaRoutinesDisableOptionalParams) => Promise<Routine>;
    enable: (routineName: string, options?: BetaRoutinesEnableOptionalParams) => Promise<Routine>;
    get: (routineName: string, options?: BetaRoutinesGetOptionalParams) => Promise<Routine>;
    createOrUpdate: (routineName: string, options?: BetaRoutinesCreateOrUpdateOptionalParams) => Promise<Routine>;
}

export interface BetaSchedulesCreateOrUpdateOptionalParams extends OperationOptions {
}

export interface BetaSchedulesDeleteOptionalParams extends OperationOptions {
}

export interface BetaSchedulesGetOptionalParams extends OperationOptions {
}

export interface BetaSchedulesGetRunOptionalParams extends OperationOptions {
}

export interface BetaSchedulesListOptionalParams extends OperationOptions {
    scheduleType?: ScheduleTaskType;
    enabled?: boolean;
}

export interface BetaSchedulesListRunsOptionalParams extends OperationOptions {
    scheduleType?: ScheduleTaskType;
    enabled?: boolean;
}

export interface BetaSchedulesOperations {
    listRuns: (scheduleId: string, options?: BetaSchedulesListRunsOptionalParams) => PagedAsyncIterableIterator<ScheduleRun>;
    getRun: (scheduleId: string, runId: string, options?: BetaSchedulesGetRunOptionalParams) => Promise<ScheduleRun>;
    createOrUpdate: (scheduleId: string, schedule: Schedule, options?: BetaSchedulesCreateOrUpdateOptionalParams) => Promise<Schedule>;
    list: (options?: BetaSchedulesListOptionalParams) => PagedAsyncIterableIterator<Schedule>;
    get: (scheduleId: string, options?: BetaSchedulesGetOptionalParams) => Promise<Schedule>;
    delete: (scheduleId: string, options?: BetaSchedulesDeleteOptionalParams) => Promise<void>;
}

export interface BetaSkillsCreateOptionalParams extends OperationOptions {
    inlineContent?: SkillInlineContent;
    defaultParam?: boolean;
}

export interface BetaSkillsCreateVersionFromFilesOptionalParams extends OperationOptions {
}

export interface BetaSkillsDeleteOptionalParams extends OperationOptions {
}

export interface BetaSkillsDeleteVersionOptionalParams extends OperationOptions {
}

export interface BetaSkillsDownloadOptionalParams extends OperationOptions {
}

export type BetaSkillsDownloadResponse = {
    blobBody?: Promise<Blob>;
    readableStreamBody?: NodeReadableStream;
};

export interface BetaSkillsDownloadVersionOptionalParams extends OperationOptions {
}

export interface BetaSkillsGetOptionalParams extends OperationOptions {
}

export interface BetaSkillsGetVersionOptionalParams extends OperationOptions {
}

export interface BetaSkillsListOptionalParams extends OperationOptions {
    limit?: number;
    order?: PageOrder;
    after?: string;
    before?: string;
}

export interface BetaSkillsListVersionsOptionalParams extends OperationOptions {
    limit?: number;
    order?: PageOrder;
    after?: string;
    before?: string;
}

export interface BetaSkillsOperations {
    deleteVersion: (name: string, version: string, options?: BetaSkillsDeleteVersionOptionalParams) => Promise<DeleteSkillVersionResponse>;
    downloadVersion: (name: string, version: string, options?: BetaSkillsDownloadVersionOptionalParams) => Promise<DownloadVersionResponse>;
    download: (name: string, options?: BetaSkillsDownloadOptionalParams) => Promise<SkillsDownloadResponse>;
    getVersion: (name: string, version: string, options?: BetaSkillsGetVersionOptionalParams) => Promise<SkillVersion>;
    listVersions: (name: string, options?: BetaSkillsListVersionsOptionalParams) => PagedAsyncIterableIterator<SkillVersion>;
    createFromFiles: (name: string, content: CreateSkillFromFilesBody, options?: BetaSkillsCreateVersionFromFilesOptionalParams) => Promise<SkillVersion>;
    create: (name: string, options?: BetaSkillsCreateOptionalParams) => Promise<SkillVersion>;
    delete: (name: string, options?: BetaSkillsDeleteOptionalParams) => Promise<DeleteSkillResponse>;
    update: (name: string, defaultVersion: string, options?: BetaSkillsUpdateOptionalParams) => Promise<Skill>;
    list: (options?: BetaSkillsListOptionalParams) => PagedAsyncIterableIterator<Skill>;
    get: (name: string, options?: BetaSkillsGetOptionalParams) => Promise<Skill>;
}

export interface BetaSkillsUpdateOptionalParams extends OperationOptions {
}

export interface BetaVoiceAgentsLiveConversationsDeleteOptionalParams extends OperationOptions {
}

export interface BetaVoiceAgentsLiveConversationsDownloadAudioItemOptionalParams extends OperationOptions {
}

export type BetaVoiceAgentsLiveConversationsDownloadAudioItemResponse = {
    blobBody?: Promise<Blob>;
    readableStreamBody?: NodeReadableStream;
};

export interface BetaVoiceAgentsLiveConversationsDownloadAudioOptionalParams extends OperationOptions {
}

export type BetaVoiceAgentsLiveConversationsDownloadAudioResponse = {
    blobBody?: Promise<Blob>;
    readableStreamBody?: NodeReadableStream;
};

export interface BetaVoiceAgentsLiveConversationsGetAudioItemOptionalParams extends OperationOptions {
}

export interface BetaVoiceAgentsLiveConversationsGetAudioOptionalParams extends OperationOptions {
}

export interface BetaVoiceAgentsLiveConversationsGetItemOptionalParams extends OperationOptions {
}

export interface BetaVoiceAgentsLiveConversationsGetOptionalParams extends OperationOptions {
}

export interface BetaVoiceAgentsLiveConversationsListItemsOptionalParams extends OperationOptions {
    limit?: number;
    order?: PageOrder;
    after?: string;
    before?: string;
}

export interface BetaVoiceAgentsLiveConversationsListOptionalParams extends OperationOptions {
    limit?: number;
    order?: PageOrder;
    after?: string;
    before?: string;
}

export interface BetaVoiceAgentsLiveConversationsOperations {
    downloadAudio: (agentName: string, conversationId: string, options?: BetaVoiceAgentsLiveConversationsDownloadAudioOptionalParams) => Promise<BetaVoiceAgentsLiveConversationsDownloadAudioResponse>;
    getAudio: (agentName: string, conversationId: string, options?: BetaVoiceAgentsLiveConversationsGetAudioOptionalParams) => Promise<VoiceRecording>;
    downloadAudioItem: (agentName: string, conversationId: string, itemId: string, options?: BetaVoiceAgentsLiveConversationsDownloadAudioItemOptionalParams) => Promise<BetaVoiceAgentsLiveConversationsDownloadAudioItemResponse>;
    getAudioItem: (agentName: string, conversationId: string, itemId: string, options?: BetaVoiceAgentsLiveConversationsGetAudioItemOptionalParams) => Promise<VoiceAudioItem>;
    getItem: (agentName: string, conversationId: string, itemId: string, options?: BetaVoiceAgentsLiveConversationsGetItemOptionalParams) => Promise<VoiceAgentLiveConversationItemUnion>;
    listItems: (agentName: string, conversationId: string, options?: BetaVoiceAgentsLiveConversationsListItemsOptionalParams) => PagedAsyncIterableIterator<VoiceAgentLiveConversationItemUnion>;
    delete: (agentName: string, conversationId: string, options?: BetaVoiceAgentsLiveConversationsDeleteOptionalParams) => Promise<void>;
    get: (agentName: string, conversationId: string, options?: BetaVoiceAgentsLiveConversationsGetOptionalParams) => Promise<VoiceAgentLiveConversation>;
    list: (agentName: string, options?: BetaVoiceAgentsLiveConversationsListOptionalParams) => PagedAsyncIterableIterator<VoiceAgentLiveConversation>;
}

export interface BetaVoiceAgentsOperations {
    telephony: BetaVoiceAgentsTelephonyOperations;
    liveConversations: BetaVoiceAgentsLiveConversationsOperations;
    // @deprecated
    realtime: VoiceAgentRealtimeClient;
    live: VoiceAgentLiveClient;
}

export interface BetaVoiceAgentsTelephonyCancelOptionalParams extends OperationOptions {
    updateIntervalInMs?: number;
    operationId?: string;
}

export interface BetaVoiceAgentsTelephonyCreateOptionalParams extends OperationOptions {
    updateIntervalInMs?: number;
    operationId?: string;
    ifMatch?: string;
}

export interface BetaVoiceAgentsTelephonyDeleteOptionalParams extends OperationOptions {
    updateIntervalInMs?: number;
    operationId?: string;
}

export interface BetaVoiceAgentsTelephonyGetOperationOptionalParams extends OperationOptions {
}

export interface BetaVoiceAgentsTelephonyGetOptionalParams extends OperationOptions {
    operationId?: string;
}

export interface BetaVoiceAgentsTelephonyListOptionalParams extends OperationOptions {
    limit?: number;
    order?: PageOrder;
    after?: string;
    before?: string;
    status?: TelephonyCampaignStatus;
}

export interface BetaVoiceAgentsTelephonyListValidationErrorsOptionalParams extends OperationOptions {
    limit?: number;
    after?: string;
    before?: string;
    order?: PageOrder;
}

export interface BetaVoiceAgentsTelephonyOperations {
    getOperation: (agentName: string, campaignName: string, operationId: string, options?: BetaVoiceAgentsTelephonyGetOperationOptionalParams) => Promise<TelephonyCampaignOperation>;
    listValidationErrors: (agentName: string, campaignName: string, options?: BetaVoiceAgentsTelephonyListValidationErrorsOptionalParams) => PagedAsyncIterableIterator<TelephonyCampaignValidationError>;
    deleteCampaign: (agentName: string, campaignName: string, ifMatch: string, options?: BetaVoiceAgentsTelephonyDeleteOptionalParams) => PollerLike<OperationState_2<void>, void>;
    // @deprecated
    deleteTelephony: (agentName: string, campaignName: string, ifMatch: string, options?: BetaVoiceAgentsTelephonyDeleteOptionalParams) => PollerLike<OperationState_2<void>, void>;
    cancel: (agentName: string, campaignName: string, ifMatch: string, options?: BetaVoiceAgentsTelephonyCancelOptionalParams) => PollerLike<OperationState_2<TelephonyCampaign>, TelephonyCampaign>;
    list: (agentName: string, options?: BetaVoiceAgentsTelephonyListOptionalParams) => PagedAsyncIterableIterator<TelephonyCampaign>;
    get: (agentName: string, campaignName: string, options?: BetaVoiceAgentsTelephonyGetOptionalParams) => Promise<TelephonyCampaign>;
    create: (agentName: string, campaignName: string, campaign: TelephonyCampaignCreate, options?: BetaVoiceAgentsTelephonyCreateOptionalParams) => PollerLike<OperationState_2<TelephonyCampaign>, TelephonyCampaign>;
}

export interface BingCustomSearchConfiguration {
    project_connection_id: string;
    instance_name: string;
    market?: string;
    set_lang?: string;
    count?: number;
    freshness?: string;
}

export interface BingCustomSearchPreviewTool extends Tool {
    type: "bing_custom_search_preview";
    bing_custom_search_preview: BingCustomSearchToolParameters;
}

export interface BingCustomSearchToolParameters {
    search_configurations: BingCustomSearchConfiguration[];
}

export interface BingGroundingSearchConfiguration {
    project_connection_id: string;
    market?: string;
    set_lang?: string;
    count?: number;
    freshness?: string;
}

export interface BingGroundingSearchToolParameters {
    search_configurations: BingGroundingSearchConfiguration[];
}

export interface BingGroundingTool extends Tool {
    type: "bing_grounding";
    name?: string;
    description?: string;
    tool_configs?: Record<string, ToolConfig>;
    bing_grounding: BingGroundingSearchToolParameters;
}

export interface BlobReference {
    blobUri: string;
    storageAccountArmId: string;
    credential: SasCredential;
}

export interface BotServiceAuthorizationScheme extends AgentEndpointAuthorizationScheme {
    type: "BotService";
}

export interface BotServiceRbacAuthorizationScheme extends AgentEndpointAuthorizationScheme {
    type: "BotServiceRbac";
}

export interface BotServiceTenantAuthorizationScheme extends AgentEndpointAuthorizationScheme {
    type: "BotServiceTenant";
}

export interface BrowserAutomationPreviewTool extends Tool {
    type: "browser_automation_preview";
    browser_automation_preview: BrowserAutomationToolParameters;
}

export interface BrowserAutomationPreviewToolboxTool extends ToolboxTool {
    type: "browser_automation_preview";
    browser_automation_preview: BrowserAutomationToolParameters;
}

export interface BrowserAutomationTool extends Tool {
    type: "browser_automation";
    browser_automation: BrowserAutomationToolParameters;
}

export interface BrowserAutomationToolboxTool extends ToolboxTool {
    type: "browser_automation";
    browser_automation: BrowserAutomationToolParameters;
}

export interface BrowserAutomationToolConnectionParameters {
    project_connection_id: string;
}

export interface BrowserAutomationToolParameters {
    connection: BrowserAutomationToolConnectionParameters;
}

export interface CacheWriteTokensDetails {
    ttl_30m_tokens: number;
    ttl_12h_tokens: number;
}

export type CallableToolAllowedCaller = "direct" | "programmatic";

export interface CaptureStructuredOutputsTool extends Tool {
    type: "capture_structured_outputs";
    name?: string;
    description?: string;
    tool_configs?: Record<string, ToolConfig>;
    outputs: StructuredOutputDefinition;
}

export interface ChartCoordinate {
    x: number;
    y: number;
    size: number;
}

export interface ChatCompletionTool {
    type: "function";
    function: FunctionObject;
}

export interface ChatSummaryMemoryItem extends MemoryItem {
    kind: "chat_summary";
}

export interface ChoiceProbabilityResource {
    value: ChoiceValueResource;
    probability: number;
}

export type ChoiceValueResource = string | boolean;

export interface ClusterInsightResult {
    summary: InsightSummary;
    clusters: InsightCluster[];
    coordinates?: Record<string, ChartCoordinate>;
}

export interface ClusterTokenUsage {
    inputTokenUsage: number;
    outputTokenUsage: number;
    totalTokenUsage: number;
}

export interface CodeBasedEvaluatorDefinition extends EvaluatorDefinition {
    type: "code";
    code_text?: string;
    entry_point?: string;
    image_tag?: string;
    blob_uri?: string;
}

export interface CodeConfiguration {
    runtime: string;
    entry_point: string[];
    dependency_resolution: CodeDependencyResolution;
    readonly content_hash?: string;
}

export type CodeDependencyResolution = "bundled" | "remote_build";

export interface CodeInterpreterTool extends Tool {
    type: "code_interpreter";
    allowed_callers?: CallableToolAllowedCaller[];
    name?: string;
    description?: string;
    tool_configs?: Record<string, ToolConfig>;
    container?: string | AutoCodeInterpreterToolParam;
}

export interface CodeInterpreterToolboxTool extends ToolboxTool {
    type: "code_interpreter";
    allowed_callers?: CallableToolAllowedCaller[];
    container?: string | AutoCodeInterpreterToolParam;
}

export interface ComparisonFilter {
    type: "eq" | "ne" | "gt" | "gte" | "lt" | "lte" | "in" | "nin";
    key: string;
    value: string | number | boolean | ComparisonFilterValueItems[];
}

export type ComparisonFilterValueItems = string | number;

export interface CompoundFilter {
    type: "and" | "or";
    filters: (ComparisonFilter | CompoundFilter)[];
}

export type ComputerEnvironment = "windows" | "mac" | "linux" | "ubuntu" | "browser";

export interface ComputerTool extends Tool {
    type: "computer";
}

export interface ComputerUsePreviewTool extends Tool {
    type: "computer_use_preview";
    environment: ComputerEnvironment;
    display_width: number;
    display_height: number;
}

export interface Connection {
    readonly name: string;
    readonly id: string;
    readonly type: ConnectionType;
    readonly target: string;
    readonly isDefault: boolean;
    readonly credentials: BaseCredentialsUnion;
    readonly metadata: Record<string, string>;
}

export interface ConnectionAuthorization {
    connection: string;
    status: ConnectionAuthorizationStatus;
    url?: string;
    expires_at?: Date;
}

export type ConnectionAuthorizationStatus = "authorized" | "authorization_required";

export interface ConnectionCredentialRule extends CredentialRule {
    type: "connection";
    connection_id: string;
    mode?: CredentialRuleMode;
    destinations: CredentialDestination[];
}

export interface ConnectionsGetOptionalParams extends OperationOptions {
    includeCredentials?: boolean;
    clientRequestId?: string;
}

export interface ConnectionsGetWithCredentialsOptionalParams extends OperationOptions {
    clientRequestId?: string;
}

export interface ConnectionsListOptionalParams extends OperationOptions {
    connectionType?: ConnectionType;
    defaultConnection?: boolean;
    clientRequestId?: string;
}

export interface ConnectionsOperations {
    list: (options?: ConnectionsListOptionalParams) => PagedAsyncIterableIterator<Connection>;
    getWithCredentials: (name: string, options?: ConnectionsGetWithCredentialsOptionalParams) => Promise<Connection>;
    get: (name: string, options?: ConnectionsGetOptionalParams) => Promise<Connection>;
    // Warning: (arh-forgotten-export: ConnectionsGetDefaultOptionalParams)
    getDefault: (connectionType: ConnectionType, options?: ConnectionsGetDefaultOptionalParams) => Promise<Connection>;
}

export type ConnectionType = "AzureOpenAI" | "AzureBlob" | "AzureStorageAccount" | "CognitiveSearch" | "CosmosDB" | "ApiKey" | "AppConfig" | "AppInsights" | "CustomKeys" | "RemoteTool_Preview" | "OpenAPI" | "RemoteA2A";

export interface ContainerAutoParam extends FunctionShellToolParamEnvironment {
    type: "container_auto";
    file_ids?: string[];
    memory_limit?: ContainerMemoryLimit;
    skills?: ContainerSkillUnion[];
    network_policy?: ContainerNetworkPolicyParamUnion;
}

export interface ContainerConfiguration {
    image: string;
    registry_connection_id?: string;
}

export type ContainerMemoryLimit = "1g" | "4g" | "16g" | "64g";

export interface ContainerNetworkPolicyAllowlistParam extends ContainerNetworkPolicyParam {
    type: "allowlist";
    allowed_domains: string[];
    domain_secrets?: ContainerNetworkPolicyDomainSecretParam[];
}

export interface ContainerNetworkPolicyDisabledParam extends ContainerNetworkPolicyParam {
    type: "disabled";
}

export interface ContainerNetworkPolicyDomainSecretParam {
    domain: string;
    name: string;
    value: string;
}

export interface ContainerNetworkPolicyParam {
    type: ContainerNetworkPolicyParamType;
}

export type ContainerNetworkPolicyParamType = "disabled" | "allowlist";

export type ContainerNetworkPolicyParamUnion = ContainerNetworkPolicyDisabledParam | ContainerNetworkPolicyAllowlistParam | ContainerNetworkPolicyParam;

export interface ContainerSkill {
    type: ContainerSkillType;
}

export type ContainerSkillType = "skill_reference" | "inline";

export type ContainerSkillUnion = SkillReferenceParam | InlineSkillParam | ContainerSkill;

export type ContinuablePage<TElement, TPage = TElement[]> = TPage & {
    continuationToken?: string;
};

export interface ContinuousEvaluationRuleAction extends EvaluationRuleAction {
    type: "continuousEvaluation";
    evalId: string;
    maxHourlyRuns?: number;
    samplingRate?: number;
}

export interface ConversationIdTraceSource extends TraceSource {
    type: "conversation_id_source";
    conversation_ids: string[];
}

export interface ConversationsDataGenerationJobConfiguration extends DataGenerationJobConfiguration {
    type: "conversations";
    max_samples?: number;
    redact_private_content?: boolean;
    generate_test_case_description?: boolean;
    generate_test_case_rubric?: boolean;
    model_options?: DataGenerationModelOptions;
}

export interface CosmosDBIndex extends Index {
    type: "CosmosDBNoSqlVectorStore";
    connectionName: string;
    databaseName: string;
    containerName: string;
    embeddingConfiguration: EmbeddingConfiguration;
    fieldMapping: FieldMapping;
}

export interface CreateAgentVersionFromCodeContent {
    metadata: CreateAgentVersionFromCodeMetadata;
    // Warning: (arh-forgotten-export: FileWithMetadata)
    code: FileContents | FileWithMetadata;
}

export interface CreateAgentVersionFromCodeMetadata {
    description?: string;
    metadata?: Record<string, string>;
    definition: HostedAgentDefinition;
}

export interface CreateChatCompletionRequestResponseFormat {
    type: CreateChatCompletionRequestResponseFormatType;
}

export type CreateChatCompletionRequestResponseFormatType = "text" | "json_schema" | "json_object";

export type CreateChatCompletionRequestResponseFormatUnion = ResponseFormatJsonSchema | CreateChatCompletionRequestResponseFormat;

export interface CreateEvalCompletionsRunDataSource {
    type: "completions";
    input_messages?: CreateEvalCompletionsRunDataSourceInputMessagesTemplate | CreateEvalCompletionsRunDataSourceInputMessagesItemReference;
    sampling_params?: CreateEvalCompletionsRunDataSourceSamplingParams;
    model?: string;
    source: EvalJsonlFileContentSource | EvalJsonlFileIdSource | EvalStoredCompletionsSource;
}

export interface CreateEvalCompletionsRunDataSourceInputMessagesItemReference {
    type: "item_reference";
    item_reference: string;
}

export interface CreateEvalCompletionsRunDataSourceInputMessagesTemplate {
    type: "template";
    template: (EasyInputMessage | EvalItem)[];
}

export interface CreateEvalCompletionsRunDataSourceSamplingParams {
    reasoning_effort?: ReasoningEffort;
    temperature?: number;
    max_completion_tokens?: number;
    top_p?: number;
    seed?: number;
    response_format?: ResponseFormatText | ResponseFormatJsonSchema | ResponseFormatJsonObject;
    tools?: ChatCompletionTool[];
}

export interface CreateEvalJsonlRunDataSource {
    type: "jsonl";
    source: EvalJsonlFileContentSource | EvalJsonlFileIdSource;
}

export interface CreateSkillFromFilesBody {
    files: Array<FileContents | {
        contents: FileContents;
        contentType?: string;
        filename?: string;
    }>;
    default?: boolean;
}

export interface CreateTranscriptionResponseJsonUsage {
    type: CreateTranscriptionResponseJsonUsageType;
}

export type CreateTranscriptionResponseJsonUsageType = "tokens" | "duration";

export type CreateTranscriptionResponseJsonUsageUnion = TranscriptTextUsageTokens | TranscriptTextUsageDuration | CreateTranscriptionResponseJsonUsage;

export interface CredentialDestination {
    match: CredentialMatch[];
    headers?: CredentialHeader[];
    inject?: boolean;
}

export interface CredentialHeader {
    name?: string;
    type?: CredentialHeaderType;
    format?: string;
}

export type CredentialHeaderType = "bearer" | "raw";

export interface CredentialMatch {
    host: string;
    path?: string;
    methods?: string[];
}

export interface CredentialRule {
    name: string;
    type: CredentialRuleType;
}

export type CredentialRuleIdentity = "agent" | "agent_on_behalf_of_user";

export type CredentialRuleMode = "mask" | "real";

export type CredentialRuleType = "entra" | "entra_wildcard" | "connection";

export type CredentialRuleUnion = EntraCredentialRule | EntraWildcardCredentialRule | ConnectionCredentialRule | CredentialRule;

export type CredentialType = "ApiKey" | "AAD" | "SAS" | "CustomKeys" | "None" | "AgenticIdentityToken_Preview";

export interface CronTrigger extends Trigger {
    type: "Cron";
    expression: string;
    timeZone?: string;
    startTime?: string;
    endTime?: string;
}

export interface CsvEvalRunDataSource extends EvalRunDataSource {
    type: "csv";
    source: EvalCsvFileIdSource;
}

export interface CustomCredential extends BaseCredentials {
    readonly type: "CustomKeys";
    additionalProperties?: Record<string, string>;
}

export interface CustomGrammarFormatParam extends CustomToolParamFormat {
    type: "grammar";
    syntax: GrammarSyntax;
    definition: string;
}

export interface CustomRoutineTrigger extends RoutineTrigger {
    type: "custom";
    provider: string;
    event_name?: string;
    parameters: Record<string, any>;
}

export interface CustomTextFormatParam extends CustomToolParamFormat {
    type: "text";
}

export interface CustomToolParam extends Tool {
    type: "custom";
    name: string;
    description?: string;
    format?: CustomToolParamFormatUnion;
    defer_loading?: boolean;
    allowed_callers?: CallableToolAllowedCaller[];
    async?: boolean;
}

export interface CustomToolParamFormat {
    type: CustomToolParamFormatType;
}

export type CustomToolParamFormatType = "text" | "grammar";

export type CustomToolParamFormatUnion = CustomTextFormatParam | CustomGrammarFormatParam | CustomToolParamFormat;

export interface DailyRecurrenceSchedule extends RecurrenceSchedule {
    type: "Daily";
    hours?: number[];
}

export interface DataGenerationJob {
    readonly id?: string;
    readonly result?: DataGenerationJobResult;
    readonly status?: JobStatus;
    readonly error?: ErrorModel;
    name: string;
    sources: DataGenerationJobSourceUnion[];
    generation_configuration: DataGenerationJobConfigurationUnion;
    scenario: DataGenerationJobScenario;
    readonly created_at?: Date;
    readonly finished_at?: Date;
}

export interface DataGenerationJobConfiguration {
    type: DataGenerationJobType;
    train_split?: number;
    model_options?: DataGenerationModelOptions;
}

export type DataGenerationJobConfigurationUnion = SimpleQnADataGenerationJobConfiguration | TracesDataGenerationJobConfiguration | ConversationsDataGenerationJobConfiguration | SimulationSeedDataGenerationJobConfiguration | ToolUseFineTuningDataGenerationJobConfiguration | DataGenerationJobConfiguration;

export interface DataGenerationJobInputs {
    name: string;
    sources: DataGenerationJobSourceUnion[];
    generation_configuration: DataGenerationJobConfigurationUnion;
    scenario: DataGenerationJobScenario;
}

export type DataGenerationJobInputsUnion = EvaluationDataGenerationJobInputs | SupervisedFineTuningDataGenerationJobInputs | ReinforcementFineTuningDataGenerationJobInputs | DataGenerationJobInputs;

export interface DataGenerationJobOutput {
    type: DataGenerationJobOutputType;
}

export type DataGenerationJobOutputType = "file" | "dataset";

export type DataGenerationJobOutputUnion = FileDataGenerationJobOutput | DatasetDataGenerationJobOutput | DataGenerationJobOutput;

export type DataGenerationJobOutputWriteMode = "overwrite" | "merge";

export interface DataGenerationJobResult {
    outputs?: DataGenerationJobOutputUnion[];
    generated_samples: number;
    token_usage?: DataGenerationTokenUsage;
    warnings?: DataGenerationWarning[];
}

export type DataGenerationJobScenario = "supervised_finetuning_preview" | "reinforcement_finetuning_preview" | "evaluation";

export interface DataGenerationJobSource {
    type: DataGenerationJobSourceType;
    description?: string;
}

export type DataGenerationJobSourceType = "prompt" | "agent" | "traces" | "file";

export type DataGenerationJobSourceUnion = PromptDataGenerationJobSource | AgentDataGenerationJobSource | TracesDataGenerationJobSource | FileDataGenerationJobSource | DataGenerationJobSource;

export type DataGenerationJobType = "simple_qna" | "traces" | "tool_use" | "simulation_seed" | "conversations";

export type DataGenerationJobUnion = EvaluationDataGenerationJob | SupervisedFineTuningDataGenerationJob | ReinforcementFineTuningDataGenerationJob | DataGenerationJob;

export interface DataGenerationModelOptions {
    model: string;
}

export interface DataGenerationTokenUsage {
    readonly prompt_tokens: number;
    readonly completion_tokens: number;
    readonly total_tokens: number;
}

export interface DataGenerationWarning {
    code?: DataGenerationWarningCode;
    message: string;
}

export type DataGenerationWarningCode = "test_case_description_generation_incomplete";

export interface DatasetCredential {
    blobReference: BlobReference;
}

export interface DatasetDataGenerationJobOutput extends DataGenerationJobOutput {
    type: "dataset";
    readonly id?: string;
    readonly name?: string;
    readonly version?: string;
    readonly description?: string;
    readonly tags?: Record<string, string>;
}

export interface DatasetEvaluationRuleAction extends EvaluationRuleAction {
    type: "datasetEvaluation";
    evalId: string;
    source: DatasetEvaluationSource;
    evaluation_level?: EvaluationLevel;
}

export type DatasetEvaluationSource = CreateEvalJsonlRunDataSource | CsvEvalRunDataSource | CreateEvalCompletionsRunDataSource | TargetCompletionEvalRunDataSource | UserConversationSimulationEvalRunDataSource | UserConversationSimulationPreviewEvalRunDataSource;

export interface DatasetEvaluatorGenerationJobSource extends EvaluatorGenerationJobSource {
    description?: string;
    type: "dataset";
    name: string;
    version?: string;
}

export interface DatasetReference {
    name: string;
    version: string;
}

export interface DatasetsCancelGenerationJobOptionalParams extends OperationOptions {
    foundryFeatures?: "DataGenerationJobs=V1Preview";
}

export interface DatasetsCreateGenerationJobOptionalParams extends OperationOptions {
    updateIntervalInMs?: number;
    foundryFeatures?: "DataGenerationJobs=V1Preview";
    operationId?: string;
}

export interface DatasetsCreateOrUpdateOptionalParams extends OperationOptions {
}

export interface DatasetsDeleteGenerationJobOptionalParams extends OperationOptions {
    foundryFeatures?: "DataGenerationJobs=V1Preview";
}

export interface DatasetsDeleteOptionalParams extends OperationOptions {
}

export interface DatasetsGetCredentialsOptionalParams extends OperationOptions {
}

export interface DatasetsGetGenerationJobOptionalParams extends OperationOptions {
    foundryFeatures?: "DataGenerationJobs=V1Preview";
}

export interface DatasetsGetOptionalParams extends OperationOptions {
}

export interface DatasetsListGenerationJobsOptionalParams extends OperationOptions {
    foundryFeatures?: "DataGenerationJobs=V1Preview";
    limit?: number;
    order?: PageOrder;
    after?: string;
    before?: string;
}

export interface DatasetsListOptionalParams extends OperationOptions {
}

export interface DatasetsListVersionsOptionalParams extends OperationOptions {
}

export interface DatasetsOperations {
    deleteGenerationJob: (jobId: string, options?: DatasetsDeleteGenerationJobOptionalParams) => Promise<void>;
    cancelGenerationJob: (jobId: string, options?: DatasetsCancelGenerationJobOptionalParams) => Promise<DataGenerationJobUnion>;
    createGenerationJob: (job: DataGenerationJobInputsUnion, options?: DatasetsCreateGenerationJobOptionalParams) => JobPoller<DataGenerationJobResult>;
    listGenerationJobs: (options?: DatasetsListGenerationJobsOptionalParams) => PagedAsyncIterableIterator<DataGenerationJobUnion>;
    getGenerationJob: (jobId: string, options?: DatasetsGetGenerationJobOptionalParams) => Promise<DataGenerationJobUnion>;
    getCredentials: (name: string, version: string, options?: DatasetsGetCredentialsOptionalParams) => Promise<DatasetCredential>;
    pendingUpload: (name: string, version: string, pendingUploadRequest: PendingUploadRequest, options?: DatasetsPendingUploadOptionalParams) => Promise<PendingUploadResponse>;
    createOrUpdate: (name: string, version: string, datasetVersion: DatasetVersionUnion, options?: DatasetsCreateOrUpdateOptionalParams) => Promise<DatasetVersionUnion>;
    delete: (name: string, version: string, options?: DatasetsDeleteOptionalParams) => Promise<void>;
    get: (name: string, version: string, options?: DatasetsGetOptionalParams) => Promise<DatasetVersionUnion>;
    list: (options?: DatasetsListOptionalParams) => PagedAsyncIterableIterator<DatasetVersionUnion>;
    listVersions: (name: string, options?: DatasetsListVersionsOptionalParams) => PagedAsyncIterableIterator<DatasetVersionUnion>;
    // Warning: (arh-forgotten-export: DatasetUploadOptions)
    uploadFile: (name: string, version: string, filePath: string, options?: DatasetUploadOptions) => Promise<DatasetVersionUnion>;
    // Warning: (arh-forgotten-export: DatasetUploadOptions)
    uploadFolder: (name: string, version: string, folderPath: string, options?: DatasetUploadOptions) => Promise<DatasetVersionUnion>;
}

export interface DatasetsPendingUploadOptionalParams extends OperationOptions {
}

export type DatasetType = "uri_file" | "uri_folder";

export interface DatasetVersion {
    dataUri: string;
    type: DatasetType;
    readonly isReference?: boolean;
    connectionName?: string;
    readonly id?: string;
    readonly name: string;
    readonly version: string;
    description?: string;
    tags?: Record<string, string>;
}

export type DatasetVersionUnion = FileDatasetVersion | FolderDatasetVersion | DatasetVersion;

export type DayOfWeek = "Sunday" | "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday";

export interface DecisionResponse {
    model: string;
    answers: AnswerResourceUnion[];
    usage: ResponseUsageResource;
}

export interface DefinitionUpdatedDiagnosticChange extends EvaluatorDiagnostic {
    actor: EvaluatorDiagnosticActorUnion;
    type: "definition_updated";
    field_changes: EvaluatorFieldChange[];
}

export interface DeleteAgentResponse {
    object: "agent.deleted";
    name: string;
    deleted: boolean;
}

export interface DeleteAgentVersionResponse {
    object: "agent.version.deleted";
    name: string;
    version: string;
    deleted: boolean;
}

export interface DeleteMemoryResponse {
    object: "memory_store.item.deleted";
    memory_id: string;
    deleted: boolean;
}

export interface DeleteMemoryStoreResponse {
    object: "memory_store.deleted";
    name: string;
    deleted: boolean;
}

export interface DeleteSkillResponse {
    id: string;
    name: string;
    deleted: boolean;
}

export interface DeleteSkillVersionResponse {
    id: string;
    name: string;
    deleted: boolean;
    version: string;
}

export interface Deployment {
    type: DeploymentType;
    readonly name: string;
}

export interface DeploymentsGetOptionalParams extends OperationOptions {
    clientRequestId?: string;
}

export interface DeploymentsListOptionalParams extends OperationOptions {
    modelPublisher?: string;
    modelName?: string;
    deploymentType?: DeploymentType;
    clientRequestId?: string;
}

export interface DeploymentsOperations {
    list: (options?: DeploymentsListOptionalParams) => PagedAsyncIterableIterator<DeploymentUnion>;
    get: (name: string, options?: DeploymentsGetOptionalParams) => Promise<DeploymentUnion>;
}

export type DeploymentType = "ModelDeployment";

export type DeploymentUnion = ModelDeployment | Deployment;

export type DigitalWorkerType = "m365";

export interface Dimension {
    id: string;
    description: string;
    allowed?: boolean;
    weight?: number;
    readonly generated_weight?: number;
    always_applicable?: boolean;
}

export interface DimensionAddedDiagnosticChange extends EvaluatorDiagnostic {
    actor: EvaluatorDiagnosticActorUnion;
    type: "dimension_added";
    dimension_id: string;
    after: Dimension;
    changed_fields?: string[];
}

export interface DimensionRemovedDiagnosticChange extends EvaluatorDiagnostic {
    actor: EvaluatorDiagnosticActorUnion;
    type: "dimension_removed";
    dimension_id: string;
    before: Dimension;
    changed_fields?: string[];
}

export interface DimensionUpdatedDiagnosticChange extends EvaluatorDiagnostic {
    actor: EvaluatorDiagnosticActorUnion;
    type: "dimension_updated";
    dimension_id: string;
    before: Dimension;
    after: Dimension;
    changed_fields?: string[];
}

export interface DispatchRoutineResponse {
    dispatch_id?: string;
    action_correlation_id?: string;
    task_id?: string;
}

export type DownloadVersionResponse = {
    blobBody?: Promise<Blob>;
    readableStreamBody?: NodeReadableStream;
};

export interface EasyInputMessage {
    role: "user" | "assistant" | "system" | "developer";
    content: string | InputContentUnion[];
    phase?: MessagePhase;
    type: "message";
    status?: "in_progress" | "completed" | "incomplete";
    additionalProperties?: Record<string, any>;
}

export interface EgressPolicy {
    credential_rules?: CredentialRuleUnion[];
}

export interface EmbeddingConfiguration {
    modelDeploymentName: string;
    embeddingField: string;
}

export interface EmptyModelParam {
}

export interface EndpointBasedEvaluatorDefinition extends EvaluatorDefinition {
    type: "endpoint";
    connection_name: string;
    schema_version?: EndpointEvaluatorSchemaVersion;
}

export type EndpointEvaluatorSchemaVersion = "0.0.1" | "0.0.2";

export interface EntraAuthorizationScheme extends AgentEndpointAuthorizationScheme {
    type: "Entra";
}

export interface EntraCredentialRule extends CredentialRule {
    type: "entra";
    resource: string;
    identity: CredentialRuleIdentity;
    mode: CredentialRuleMode;
    scopes?: string[];
    destinations?: CredentialDestination[];
}

export interface EntraIDCredentials extends BaseCredentials {
    readonly type: "AAD";
}

export interface EntraWildcardCredentialRule extends CredentialRule {
    type: "entra_wildcard";
    identity: CredentialRuleIdentity;
    mode: CredentialRuleMode;
    destinations?: CredentialDestination[];
}

export interface ErrorModel {
    code: string;
    message: string;
    param?: string;
    type?: string;
    details?: ErrorModel[];
    additionalInfo?: Record<string, unknown>;
    debugInfo?: Record<string, unknown>;
    misalignment?: MisalignmentErrorDetailsResource;
}

export interface EvalCsvFileIdSource {
    type: "file_id";
    id: string;
}

export interface EvalItem {
    role: "user" | "assistant" | "system" | "developer";
    content: EvalItemContent;
    type?: "message";
}

export type EvalItemContent = EvalItemContentItem | EvalItemContentItem[];

export type EvalItemContentItem = string | EvalItemContentItemObjectUnion;

export interface EvalItemContentItemObject {
    type: EvalItemContentItemObjectType;
}

export interface EvalItemContentItemObjectInputTextContent extends EvalItemContentItemObject {
    type: "input_text";
    text: string;
    prompt_cache_breakpoint?: PromptCacheBreakpointConfig;
}

export type EvalItemContentItemObjectType = "input_text" | "output_text" | "input_image" | "input_audio";

export type EvalItemContentItemObjectUnion = EvalItemContentOutputText | EvalItemInputImage | InputAudio | EvalItemContentItemObjectInputTextContent | EvalItemContentItemObject;

export interface EvalItemContentOutputText extends EvalItemContentItemObject {
    type: "output_text";
    text: string;
}

export interface EvalItemInputImage extends EvalItemContentItemObject {
    type: "input_image";
    image_url: string;
    detail?: string;
}

export interface EvalJsonlFileContentSource {
    type: "file_content";
    content: EvalJsonlFileContentSourceContent[];
}

export interface EvalJsonlFileContentSourceContent {
    item: Record<string, any>;
    sample?: Record<string, any>;
}

export interface EvalJsonlFileIdSource {
    type: "file_id";
    id: string;
}

export interface EvalResult {
    name: string;
    type: string;
    score: number;
    passed: boolean;
}

export interface EvalRunDataSource {
    type: string;
}

export type EvalRunDataSourceUnion = TracesEvalRunDataSource | TracesPreviewEvalRunDataSource | TraceSourceEvalRunDataSource | TraceSourcePreviewEvalRunDataSource | UserConversationSimulationEvalRunDataSource | UserConversationSimulationPreviewEvalRunDataSource | CsvEvalRunDataSource | TargetCompletionEvalRunDataSource | EvalRunDataSource;

export interface EvalRunResultCompareItem {
    treatmentRunId: string;
    treatmentRunSummary: EvalRunResultSummary;
    deltaEstimate: number;
    pValue: number;
    treatmentEffect: TreatmentEffectType;
}

export interface EvalRunResultComparison {
    testingCriteria: string;
    metric: string;
    evaluator: string;
    baselineRunSummary: EvalRunResultSummary;
    compareItems: EvalRunResultCompareItem[];
}

export interface EvalRunResultSummary {
    runId: string;
    sampleCount: number;
    average: number;
    standardDeviation: number;
}

export interface EvalStoredCompletionsSource {
    type: "stored_completions";
    metadata?: Metadata;
    model?: string;
    created_after?: number;
    created_before?: number;
    limit?: number;
}

export interface EvaluationAzureStandardVoiceModelConfiguration extends EvaluationVoiceModelConfiguration {
    type: "azure-standard";
    name: string;
    temperature?: number;
}

export interface EvaluationComparisonInsightRequest extends InsightRequest {
    type: "EvaluationComparison";
    evalId: string;
    baselineRunId: string;
    treatmentRunIds: string[];
}

export interface EvaluationComparisonInsightResult extends InsightResult {
    type: "EvaluationComparison";
    comparisons: EvalRunResultComparison[];
    method: string;
}

export interface EvaluationDataGenerationJob extends DataGenerationJob {
    scenario: "evaluation";
    output_configuration?: EvaluationDataGenerationJobOutputConfiguration;
}

export interface EvaluationDataGenerationJobInputs extends DataGenerationJobInputs {
    scenario: "evaluation";
    output_configuration?: EvaluationDataGenerationJobOutputConfiguration;
}

export interface EvaluationDataGenerationJobOutputConfiguration {
    name?: string;
    description?: string;
    tags?: Record<string, string>;
    write_mode?: DataGenerationJobOutputWriteMode;
}

export type EvaluationLevel = "turn" | "conversation";

export interface EvaluationModelConfiguration {
    model: string;
    sampling_params?: ModelSamplingParams;
    voice_model?: EvaluationVoiceModelConfigurationUnion;
}

export interface EvaluationResultSample extends InsightSample {
    type: "EvaluationResultSample";
    evaluationResult: EvalResult;
}

export interface EvaluationRule {
    readonly id: string;
    displayName?: string;
    description?: string;
    action: EvaluationRuleActionUnion;
    filter?: EvaluationRuleFilter;
    eventType: EvaluationRuleEventType;
    schedule?: TriggerUnion;
    readonly provisioningStatus?: ScheduleProvisioningStatus;
    readonly error?: ErrorModel;
    enabled: boolean;
    readonly systemData: Record<string, string>;
}

export interface EvaluationRuleAction {
    type: EvaluationRuleActionType;
}

export type EvaluationRuleActionType = "continuousEvaluation" | "humanEvaluationPreview" | "traceEvaluation" | "datasetEvaluation";

export type EvaluationRuleActionUnion = ContinuousEvaluationRuleAction | TraceEvaluationRuleAction | DatasetEvaluationRuleAction | HumanEvaluationPreviewRuleAction | EvaluationRuleAction;

export type EvaluationRuleEventType = "responseCompleted" | "manual" | "timerTrigger";

export interface EvaluationRuleFilter {
    agentName: string;
}

export interface EvaluationRulesCreateOrUpdateOptionalParams extends OperationOptions {
    foundryFeatures?: "Evaluations=V1Preview";
}

export interface EvaluationRulesDeleteOptionalParams extends OperationOptions {
}

export interface EvaluationRulesGetOptionalParams extends OperationOptions {
}

export interface EvaluationRulesListOptionalParams extends OperationOptions {
    actionType?: EvaluationRuleActionType;
    agentName?: string;
    enabled?: boolean;
}

export interface EvaluationRulesOperations {
    list: (options?: EvaluationRulesListOptionalParams) => PagedAsyncIterableIterator<EvaluationRule>;
    createOrUpdate: (id: string, evaluationRule: EvaluationRule, options?: EvaluationRulesCreateOrUpdateOptionalParams) => Promise<EvaluationRule>;
    delete: (id: string, options?: EvaluationRulesDeleteOptionalParams) => Promise<void>;
    get: (id: string, options?: EvaluationRulesGetOptionalParams) => Promise<EvaluationRule>;
}

export interface EvaluationRunClusterInsightRequest extends InsightRequest {
    type: "EvaluationRunClusterInsight";
    evalId: string;
    runIds: string[];
    modelConfiguration?: InsightModelConfiguration;
}

export interface EvaluationRunClusterInsightResult extends InsightResult {
    type: "EvaluationRunClusterInsight";
    clusterInsight: ClusterInsightResult;
}

export interface EvaluationScheduleTask extends ScheduleTask {
    type: "Evaluation";
    evalId: string;
    evalRun: Record<string, unknown>;
}

export interface EvaluationTarget {
    type: string;
}

export type EvaluationTargetUnion = AzureAIModelTarget | AzureAIAgentTarget | EvaluationTarget;

export interface EvaluationTaxonomy {
    readonly id?: string;
    readonly name: string;
    readonly version: string;
    description?: string;
    tags?: Record<string, string>;
    taxonomyInput: EvaluationTaxonomyInputUnion;
    taxonomyCategories?: TaxonomyCategory[];
    properties?: Record<string, string>;
}

export interface EvaluationTaxonomyInput {
    type: EvaluationTaxonomyInputType;
}

export type EvaluationTaxonomyInputType = "agent" | "policy";

export type EvaluationTaxonomyInputUnion = AgentTaxonomyInput | EvaluationTaxonomyInput;

export interface EvaluationVoiceModelConfiguration {
    type: string;
}

export type EvaluationVoiceModelConfigurationUnion = EvaluationAzureStandardVoiceModelConfiguration | EvaluationVoiceModelConfiguration;

export type EvaluatorCategory = "quality" | "safety" | "agents";

export interface EvaluatorCredentialRequest {
    blob_uri: string;
}

export interface EvaluatorDefinition {
    type: EvaluatorDefinitionType;
    init_parameters?: Record<string, unknown>;
    data_schema?: Record<string, unknown>;
    metrics?: Record<string, EvaluatorMetric>;
}

export type EvaluatorDefinitionType = "prompt" | "code" | "prompt_and_code" | "service" | "openai_graders" | "endpoint" | "rubric";

export type EvaluatorDefinitionUnion = CodeBasedEvaluatorDefinition | PromptBasedEvaluatorDefinition | RubricBasedEvaluatorDefinition | EndpointBasedEvaluatorDefinition | EvaluatorDefinition;

export interface EvaluatorDiagnostic {
    id: string;
    evaluator_version: string;
    occurred_at: Date;
    change_type: EvaluatorDiagnosticChangeType;
    explanation?: string;
    type: EvaluatorDiagnosticType;
}

export interface EvaluatorDiagnosticActor {
    type: EvaluatorDiagnosticActorType;
    id?: string;
}

export type EvaluatorDiagnosticActorType = "user" | "service";

export type EvaluatorDiagnosticActorUnion = UserEvaluatorDiagnosticActor | ServiceEvaluatorDiagnosticActor | EvaluatorDiagnosticActor;

export type EvaluatorDiagnosticChangeType = "human_created" | "human_added" | "human_edited" | "human_removed" | "generated" | "regenerated" | "not_present_in_generated_rubric" | "generation_completed";

export type EvaluatorDiagnosticType = "version_created" | "dimension_added" | "dimension_updated" | "dimension_removed" | "definition_updated" | "health_computed";

export type EvaluatorDiagnosticUnion = HealthComputedDiagnosticChange | VersionCreatedDiagnosticChange | DimensionAddedDiagnosticChange | DimensionUpdatedDiagnosticChange | DimensionRemovedDiagnosticChange | DefinitionUpdatedDiagnosticChange | EvaluatorDiagnostic;

export interface EvaluatorFieldChange {
    field: string;
    before: Record<string, any>;
    after: Record<string, any>;
}

export interface EvaluatorGenerationArtifacts {
    dataset: DatasetReference;
    kinds: string[];
}

export type EvaluatorGenerationCategory = "quality" | "safety";

export interface EvaluatorGenerationInputs {
    sources: EvaluatorGenerationJobSourceUnion[];
    category?: EvaluatorGenerationCategory;
    model?: string;
    evaluator_name: string;
    evaluator_display_name?: string;
    evaluator_description?: string;
    scoring?: RubricScoring;
    pass_threshold?: number;
    dimensions?: Dimension[];
}

export interface EvaluatorGenerationJob {
    readonly id?: string;
    readonly result?: EvaluatorVersion;
    readonly status?: JobStatus;
    readonly error?: ErrorModel;
    sources: EvaluatorGenerationJobSourceUnion[];
    readonly category?: EvaluatorGenerationCategory;
    model: string;
    evaluator_name: string;
    evaluator_display_name?: string;
    evaluator_description?: string;
    readonly scoring?: RubricScoring;
    readonly pass_threshold?: number;
    readonly dimensions?: Dimension[];
    readonly created_at?: Date;
    readonly finished_at?: Date;
    readonly usage?: EvaluatorGenerationTokenUsage;
    readonly input_quality_warnings?: RubricGenerationInputQualityWarning[];
}

export interface EvaluatorGenerationJobSource {
    type: EvaluatorGenerationJobSourceType;
}

export type EvaluatorGenerationJobSourceType = "prompt" | "agent" | "traces" | "dataset";

export type EvaluatorGenerationJobSourceUnion = PromptEvaluatorGenerationJobSource | AgentEvaluatorGenerationJobSource | TracesEvaluatorGenerationJobSource | DatasetEvaluatorGenerationJobSource | EvaluatorGenerationJobSource;

export interface EvaluatorGenerationTokenUsage {
    input_tokens: number;
    output_tokens: number;
    total_tokens: number;
}

export type EvaluatorHealthConfidence = "low" | "med" | "high";

export interface EvaluatorHealthMetrics {
    n_dimensions: number;
    dimension_ids: string[];
    diversity: number | null;
    coverage: number | null;
    negative_vs_positive: number;
    overall: number | null;
    confidence: EvaluatorHealthConfidence;
    redundant_pairs: number[][];
}

export interface EvaluatorMetric {
    type?: EvaluatorMetricType;
    desirable_direction?: EvaluatorMetricDirection;
    min_value?: number;
    max_value?: number;
    threshold?: number;
    is_primary?: boolean;
}

export type EvaluatorMetricDirection = "increase" | "decrease" | "neutral";

export type EvaluatorMetricType = "ordinal" | "continuous" | "boolean";

export interface EvaluatorsCancelGenerationJobOptionalParams extends OperationOptions {
}

export interface EvaluatorsCreateGenerationJobOptionalParams extends OperationOptions {
    updateIntervalInMs?: number;
    operationId?: string;
}

export interface EvaluatorsCreateVersionOptionalParams extends OperationOptions {
}

export interface EvaluatorsDeleteGenerationJobOptionalParams extends OperationOptions {
}

export interface EvaluatorsDeleteVersionOptionalParams extends OperationOptions {
}

export interface EvaluatorsGetGenerationJobOptionalParams extends OperationOptions {
}

export interface EvaluatorsGetVersionOptionalParams extends OperationOptions {
}

export interface EvaluatorsListGenerationJobsOptionalParams extends OperationOptions {
    limit?: number;
    order?: PageOrder;
    after?: string;
    before?: string;
}

export interface EvaluatorsListOptionalParams extends OperationOptions {
    evaluatorType?: EvaluatorType | "all";
    limit?: number;
}

export interface EvaluatorsListVersionsOptionalParams extends OperationOptions {
    evaluatorType?: EvaluatorType | "all";
    limit?: number;
}

export interface EvaluatorsOperations {
    deleteGenerationJob: (jobId: string, options?: EvaluatorsDeleteGenerationJobOptionalParams) => Promise<void>;
    cancelGenerationJob: (jobId: string, options?: EvaluatorsCancelGenerationJobOptionalParams) => Promise<EvaluatorGenerationJob>;
    listGenerationJobs: (options?: EvaluatorsListGenerationJobsOptionalParams) => PagedAsyncIterableIterator<EvaluatorGenerationJob>;
    getGenerationJob: (jobId: string, options?: EvaluatorsGetGenerationJobOptionalParams) => Promise<EvaluatorGenerationJob>;
    createGenerationJob: (job: EvaluatorGenerationInputs, options?: EvaluatorsCreateGenerationJobOptionalParams) => JobPoller<EvaluatorVersion>;
    updateVersion: (name: string, version: string, evaluatorVersion: EvaluatorVersion, options?: EvaluatorsUpdateVersionOptionalParams) => Promise<EvaluatorVersion>;
    createVersion: (name: string, evaluatorVersion: EvaluatorVersion, options?: EvaluatorsCreateVersionOptionalParams) => Promise<EvaluatorVersion>;
    deleteVersion: (name: string, version: string, options?: EvaluatorsDeleteVersionOptionalParams) => Promise<void>;
    getVersion: (name: string, version: string, options?: EvaluatorsGetVersionOptionalParams) => Promise<EvaluatorVersion>;
    list: (options?: EvaluatorsListOptionalParams) => PagedAsyncIterableIterator<EvaluatorVersion>;
    listVersions: (name: string, options?: EvaluatorsListVersionsOptionalParams) => PagedAsyncIterableIterator<EvaluatorVersion>;
}

export interface EvaluatorsUpdateVersionOptionalParams extends OperationOptions {
}

export type EvaluatorType = "builtin" | "custom";

export interface EvaluatorVersion {
    display_name?: string;
    metadata?: Record<string, string>;
    evaluator_type: EvaluatorType;
    categories: EvaluatorCategory[];
    supported_evaluation_levels?: EvaluationLevel[];
    definition: EvaluatorDefinitionUnion;
    readonly generation_artifacts?: EvaluatorGenerationArtifacts;
    readonly generation_job_id?: string;
    readonly warnings?: GenerationWarningType[];
    readonly created_by?: string;
    readonly created_at?: string;
    readonly modified_at?: string;
    readonly id?: string;
    readonly name: string;
    readonly version?: string;
    description?: string;
    tags?: Record<string, string>;
}

export interface ExternalAgentDefinition extends AgentDefinition {
    kind: "external";
    otel_agent_id?: string;
}

export interface FabricDataAgentToolParameters {
    project_connections?: ToolProjectConnection[];
}

export interface FabricIQPreviewTool extends Tool {
    type: "fabric_iq_preview";
    project_connection_id: string;
    server_label?: string;
    server_url?: string;
    require_approval?: MCPToolRequireApproval | string;
}

export interface FabricIQPreviewToolboxTool extends ToolboxTool {
    type: "fabric_iq_preview";
    project_connection_id: string;
    server_label?: string;
    server_url?: string;
    require_approval?: MCPToolRequireApproval | string;
}

export interface FieldMapping {
    contentFields: string[];
    filepathField?: string;
    titleField?: string;
    urlField?: string;
    vectorFields?: string[];
    metadataFields?: string[];
}

export type FileContents = string | NodeReadableStream | ReadableStream<Uint8Array> | Uint8Array | Blob;

export interface FileDataGenerationJobOutput extends DataGenerationJobOutput {
    type: "file";
    readonly id: string;
    readonly filename: string;
}

export interface FileDataGenerationJobSource extends DataGenerationJobSource {
    type: "file";
    id: string;
}

export interface FileDatasetVersion extends DatasetVersion {
    type: "uri_file";
}

export type FileInputDetail = "auto" | "low" | "high";

export interface FileSearchTool extends Tool {
    type: "file_search";
    vector_store_ids: string[];
    max_num_results?: number;
    ranking_options?: RankingOptions;
    filters?: Filters;
    name?: string;
    description?: string;
    tool_configs?: Record<string, ToolConfig>;
}

export interface FileSearchToolboxTool extends ToolboxTool {
    type: "file_search";
    max_num_results?: number;
    ranking_options?: RankingOptions;
    filters?: Filters;
    vector_store_ids?: string[];
}

export type FileSearchToolFiltersValue = string | number | boolean | ComparisonFilterValueItems[];

export type Filters = ComparisonFilter | CompoundFilter;

export type FilterStrategyType = "random_sampling" | "smart_filtering";

export interface FixedIntervalRetryPolicy extends TelephonyOutboundRetryPolicy {
    type: "fixed_interval";
    interval: number;
}

export interface FixedRatioVersionSelectionRule extends VersionSelectionRule {
    type: "FixedRatio";
    traffic_percentage: number;
}

export interface FolderDatasetVersion extends DatasetVersion {
    type: "uri_folder";
}

export type FoundryFeaturesOptInKeys = "Evaluations=V1Preview" | "Schedules=V1Preview" | "RedTeams=V1Preview" | "Insights=V1Preview" | "MemoryStores=V1Preview" | "Routines=V2Preview" | "DataGenerationJobs=V1Preview" | "Models=V1Preview" | "ModelRouterControls=V1Preview" | "FineTuningSessions=V1Preview" | "ConnectionAuthorizations=V1Preview";

export type FoundryModelArtifactProfileCategory = "DataOnly" | "RuntimeDependent" | "Unknown";

export type FoundryModelArtifactProfileSignal = "PickleDeserialization" | "CustomPythonCode" | "DynamicOps" | "NativeBinary" | "UnknownFormat";

export type FoundryModelSourceType = "LocalUpload" | "TrainingJob";

export interface FoundryModelWarning {
    code?: FoundryModelWarningCode;
    message?: string;
}

export type FoundryModelWarningCode = "RuntimeDependentArtifact" | "UnclassifiedArtifact";

export type FoundryModelWeightType = "FullWeight" | "LoRA" | "DraftModel";

export interface FunctionObject {
    description?: string;
    name: string;
    parameters?: FunctionParameters;
    strict?: boolean;
}

export interface FunctionParameters {
    additionalProperties?: Record<string, any>;
}

export interface FunctionShellToolParam extends Tool {
    type: "shell";
    environment?: FunctionShellToolParamEnvironmentUnion;
    allowed_callers?: CallableToolAllowedCaller[];
    name?: string;
    description?: string;
    tool_configs?: Record<string, ToolConfig>;
}

export interface FunctionShellToolParamEnvironment {
    type: FunctionShellToolParamEnvironmentType;
}

export interface FunctionShellToolParamEnvironmentContainerReferenceParam extends FunctionShellToolParamEnvironment {
    type: "container_reference";
    container_id: string;
}

export interface FunctionShellToolParamEnvironmentLocalEnvironmentParam extends FunctionShellToolParamEnvironment {
    type: "local";
    skills?: LocalSkillParam[];
}

export type FunctionShellToolParamEnvironmentType = "container_auto" | "local" | "container_reference";

export type FunctionShellToolParamEnvironmentUnion = ContainerAutoParam | FunctionShellToolParamEnvironmentContainerReferenceParam | FunctionShellToolParamEnvironmentLocalEnvironmentParam | FunctionShellToolParamEnvironment;

export interface FunctionTool extends Tool {
    type: "function";
    name: string;
    description?: string;
    parameters?: Record<string, unknown>;
    output_schema?: Record<string, unknown>;
    strict?: boolean;
    defer_loading?: boolean;
    allowed_callers?: CallableToolAllowedCaller[];
    async?: boolean;
}

export interface FunctionToolParam {
    name: string;
    description?: string;
    parameters?: EmptyModelParam;
    strict?: boolean;
    type: "function";
    output_schema?: Record<string, any>;
    defer_loading?: boolean;
    allowed_callers?: CallableToolAllowedCaller[];
    async?: boolean;
}

export interface GenAITracingOptions {
    experimental?: boolean;
    contentRecording?: boolean;
    traceContextPropagation?: boolean;
}

export type GenerateAgentRequest = GenerateVoiceAgentRequest;

export interface GenerateVoiceAgentRequest {
    kind: "voice";
    name: string;
    model_type?: VoiceModelType;
    model?: string;
    use_case?: string;
    goal?: string;
    description?: string;
    tools?: VoiceAgentToolUnion[];
    draft?: boolean;
}

export type GenerationWarningType = "input_quality";

export interface GetMicrosoft365PackageOptionalParams extends OperationOptions {
    agentDisplayName?: string;
    botServiceArmId?: string;
    publishAsAutopilot?: boolean;
    accessBoundaries?: ActivityProtocolAccessBoundary[];
    optionalPermissionScopes?: Microsoft365PermissionScopes[];
    canRespondWithoutMention?: boolean;
    appVersion?: string;
    shortDescription?: string;
    fullDescription?: string;
    developerName?: string;
    developerWebsiteUrl?: string;
    privacyUrl?: string;
    termsOfUseUrl?: string;
    colorIconBase64?: string;
    outlineIconBase64?: string;
}

export type GetMicrosoft365PackageResponse = {
    blobBody?: Promise<Blob>;
    readableStreamBody?: NodeReadableStream;
};

export interface GetMicrosoft365PublishDefaultsOptionalParams extends OperationOptions {
    publishAsDigitalWorker?: boolean;
}

export type GitHubCopilotBuiltInTool = "filesystem_read" | "filesystem_write" | "shell" | "web" | "subagents";

export interface GitHubCopilotHarness extends AgentHarness {
    type: "github_copilot_preview";
}

export interface GitHubCopilotToolsetConfig {
    name: GitHubCopilotBuiltInTool;
    enabled?: boolean;
}

export interface GitHubCopilotToolsetDefaultConfig {
    enabled?: boolean;
}

export interface GitHubCopilotToolsetPreview extends Tool {
    type: "github_copilot_toolset_preview";
    default_config?: GitHubCopilotToolsetDefaultConfig;
    configs?: GitHubCopilotToolsetConfig[];
}

export type GitHubIssueEvent = "opened" | "closed";

export interface GitHubIssueRoutineTrigger extends RoutineTrigger {
    type: "github_issue";
    connection_id: string;
    owner: string;
    repository: string;
    issue_event: GitHubIssueEvent;
}

export type GrammarSyntax = "lark" | "regex";

export interface HeaderTelemetryEndpointAuth extends TelemetryEndpointAuth {
    type: "header";
    header_name: string;
    secret_id: string;
    secret_key: string;
}

export interface HealthComputedDiagnosticChange extends EvaluatorDiagnostic {
    actor: EvaluatorDiagnosticActorUnion;
    type: "health_computed";
    generation_job_id: string;
    health: EvaluatorHealthMetrics;
}

export interface HostedAgentDefinition extends AgentDefinition {
    kind: "hosted";
    cpu: string;
    memory: string;
    environment_variables?: Record<string, string>;
    container_configuration?: ContainerConfiguration;
    protocol_versions?: ProtocolVersionRecord[];
    code_configuration?: CodeConfiguration;
    telemetry_config?: TelemetryConfig;
    session_configuration?: SessionConfiguration;
    enable_memory_snapshot?: boolean;
    egress_policy?: EgressPolicy;
}

export interface HourlyRecurrenceSchedule extends RecurrenceSchedule {
    type: "Hourly";
}

export interface HumanEvaluationPreviewRuleAction extends EvaluationRuleAction {
    type: "humanEvaluationPreview";
    templateId: string;
}

export interface HybridSearchOptions {
    embedding_weight: number;
    text_weight: number;
}

export type ImageDetail = "low" | "high" | "auto" | "original";

export type ImageGenAction = "generate" | "edit" | "auto";

export interface ImageGenTool extends Tool {
    type: "image_generation";
    model?: "gpt-image-1" | "gpt-image-1-mini" | "gpt-image-2" | "gpt-image-2-2026-04-21" | "gpt-image-2.5-sunburst" | "gpt-image-2.5-sunburst-2026-09-08" | "gpt-image-2.5-flare" | "gpt-image-2.5-flare-2026-09-08" | "gpt-image-2.6-sunburst" | "gpt-image-2.6-flare" | "gpt-image-1.5" | "chatgpt-image-latest";
    complexity?: "low" | "medium" | "high";
    quality?: "low" | "medium" | "high" | "xhigh" | "max" | "auto";
    size?: "1024x1024" | "1024x1536" | "1536x1024" | "auto";
    output_format?: "png" | "webp" | "jpeg" | "gif" | "svg";
    frame_count?: number;
    frame_duration_ms?: number;
    svg?: SvgParam;
    output_compression?: number;
    moderation?: "auto" | "low";
    background?: "transparent" | "opaque" | "auto";
    input_fidelity?: InputFidelity;
    input_image_mask?: ImageGenToolInputImageMask;
    partial_images?: number;
    action?: ImageGenAction;
    name?: string;
    description?: string;
    tool_configs?: Record<string, ToolConfig>;
}

export interface ImageGenToolInputImageMask {
    image_url?: string;
    file_id?: string;
}

export interface ImmediateSchedule extends TelephonyCampaignSchedule {
    type: "immediate";
}

export interface Index {
    type: IndexType;
    readonly id?: string;
    readonly name: string;
    readonly version: string;
    description?: string;
    tags?: Record<string, string>;
}

export interface IndexesCreateOrUpdateOptionalParams extends OperationOptions {
}

export interface IndexesDeleteOptionalParams extends OperationOptions {
}

export interface IndexesGetOptionalParams extends OperationOptions {
}

export interface IndexesListOptionalParams extends OperationOptions {
}

export interface IndexesListVersionsOptionalParams extends OperationOptions {
}

export interface IndexesOperations {
    createOrUpdate: (name: string, version: string, index: IndexUnion, options?: IndexesCreateOrUpdateOptionalParams) => Promise<IndexUnion>;
    delete: (name: string, version: string, options?: IndexesDeleteOptionalParams) => Promise<void>;
    get: (name: string, version: string, options?: IndexesGetOptionalParams) => Promise<IndexUnion>;
    list: (options?: IndexesListOptionalParams) => PagedAsyncIterableIterator<IndexUnion>;
    listVersions: (name: string, options?: IndexesListVersionsOptionalParams) => PagedAsyncIterableIterator<IndexUnion>;
}

export type IndexType = "AzureSearch" | "CosmosDBNoSqlVectorStore" | "ManagedAzureSearch";

export type IndexUnion = AzureAISearchIndex | ManagedAzureAISearchIndex | CosmosDBIndex | Index;

export interface InlineSkillParam extends ContainerSkill {
    type: "inline";
    name: string;
    description: string;
    source: InlineSkillSourceParam;
}

export interface InlineSkillSourceParam {
    type: "base64";
    media_type: "application/zip";
    data: string;
}

export interface InlineVoiceSubagent {
    id: string;
    source: "inline";
    interface: "voice";
    display_description: string;
    model?: string;
    instructions?: string;
    inherit_base_instructions?: boolean;
    tools?: VoiceAgentToolUnion[];
    tool_choice?: VoiceAgentToolChoice;
    audio_output?: VoiceAgentVoiceConfig;
    temperature?: number;
    max_response_output_tokens?: VoiceAgentHandoffMaxOutputTokens;
    reasoning_effort?: VoiceAgentHandoffReasoningEffort;
    voice_adaptation?: VoiceAgentHandoffVoiceAdaptation;
    interim_response?: VoiceAgentInterimResponseConfigUnion;
    parallel_tool_calls?: boolean;
    handoff_conditions?: VoiceAgentHandoffCondition[];
}

export interface InputAudio extends EvalItemContentItemObject {
    type: "input_audio";
    input_audio: InputAudioInputAudio;
}

export interface InputAudioInputAudio {
    data: string;
    format: "mp3" | "wav";
}

export interface InputContent {
    type: InputContentType;
}

export interface InputContentInputFileContent extends InputContent {
    type: "input_file";
    file_id?: string;
    filename?: string;
    file_data?: string;
    prompt_cache_breakpoint?: PromptCacheBreakpointConfig;
    file_url?: string;
    detail?: FileInputDetail;
}

export interface InputContentInputImageContent extends InputContent {
    type: "input_image";
    image_url?: string;
    file_id?: string;
    detail: ImageDetail;
    prompt_cache_breakpoint?: PromptCacheBreakpointConfig;
}

export interface InputContentInputTextContent extends InputContent {
    type: "input_text";
    text: string;
    prompt_cache_breakpoint?: PromptCacheBreakpointConfig;
}

export type InputContentType = "input_text" | "input_image" | "input_file";

export type InputContentUnion = InputContentInputTextContent | InputContentInputImageContent | InputContentInputFileContent | InputContent;

export type InputFidelity = "high" | "low";

export type InputItemType = "message" | "output_message" | "file_search_call" | "computer_call" | "computer_call_output" | "web_search_call" | "function_call" | "function_call_output" | "tool_search_call" | "tool_search_output" | "additional_tools" | "configuration_update" | "reasoning" | "compaction" | "image_generation_call" | "code_interpreter_call" | "local_shell_call" | "local_shell_call_output" | "shell_call" | "shell_call_output" | "apply_patch_call" | "apply_patch_call_output" | "mcp_list_tools" | "mcp_approval_request" | "mcp_approval_response" | "mcp_call" | "custom_tool_call_output" | "custom_tool_call" | "item_reference";

export interface InputTokensDetailsResource {
    cached_tokens: number;
    cache_write_tokens: number;
}

export interface Insight {
    readonly insight_id: string;
    readonly metadata: InsightsMetadata;
    readonly state: OperationState;
    displayName: string;
    request: InsightRequestUnion;
    readonly result?: InsightResultUnion;
}

export interface InsightCluster {
    id: string;
    label: string;
    suggestion: string;
    suggestionTitle: string;
    description: string;
    weight: number;
    subClusters?: InsightCluster[];
    samples?: InsightSampleUnion[];
}

export interface InsightGenerationRequest {
    displayName: string;
    request: InsightRequestUnion;
}

export interface InsightModelConfiguration {
    modelDeploymentName: string;
}

export interface InsightRequest {
    type: InsightType;
}

export type InsightRequestUnion = EvaluationRunClusterInsightRequest | AgentClusterInsightRequest | EvaluationComparisonInsightRequest | InsightRequest;

export interface InsightResult {
    type: InsightType;
}

export type InsightResultUnion = EvaluationComparisonInsightResult | EvaluationRunClusterInsightResult | AgentClusterInsightResult | InsightResult;

export interface InsightSample {
    id: string;
    type: SampleType;
    features: Record<string, unknown>;
    correlationInfo: Record<string, unknown>;
}

export type InsightSampleUnion = EvaluationResultSample | InsightSample;

export interface InsightScheduleTask extends ScheduleTask {
    type: "Insight";
    insight: Insight;
}

export interface InsightsMetadata {
    createdAt: Date;
    completedAt?: Date;
}

export interface InsightSummary {
    sampleCount: number;
    uniqueSubclusterCount: number;
    uniqueClusterCount: number;
    method: string;
    usage: ClusterTokenUsage;
}

export type InsightType = "EvaluationRunClusterInsight" | "AgentClusterInsight" | "EvaluationComparison";

export interface InvocationsProtocolConfiguration {
}

export interface InvocationsWsProtocolConfiguration {
}

export interface InvokeAgentInvocationsApiDispatchPayload extends RoutineDispatchPayload {
    type: "invoke_agent_invocations_api";
    input: unknown;
}

export interface InvokeAgentInvocationsApiRoutineAction extends RoutineAction {
    type: "invoke_agent_invocations_api";
    agent_name?: string;
    agent_endpoint_id?: string;
    input?: any;
    session_id?: string;
}

export interface InvokeAgentResponsesApiDispatchPayload extends RoutineDispatchPayload {
    type: "invoke_agent_responses_api";
    input: unknown;
}

export interface InvokeAgentResponsesApiRoutineAction extends RoutineAction {
    type: "invoke_agent_responses_api";
    agent_name?: string;
    agent_endpoint_id?: string;
    input?: any;
    conversation?: string;
}

export interface ItemGenerationParams {
    type: ItemGenerationParamsType;
}

export type ItemGenerationParamsType = "red_team" | "response_retrieval" | "red_team_seed_prompts" | "red_team_taxonomy" | "synthetic_data_gen" | "target_completion";

export type ItemGenerationParamsUnion = RedTeamItemGenerationParams | RedTeamSeedPromptsItemGenerationParams | RedTeamTaxonomyItemGenerationParams | ResponseRetrievalItemGenerationParams | SyntheticDataGenerationItemGenerationParams | TargetCompletionItemGenerationParams | ItemGenerationParams;

export interface JobOperationState<TResult> extends OperationState_2<TResult> {
    readonly jobId?: string;
}

export type JobPoller<TResult> = PollerLike<JobOperationState<TResult>, TResult>;

export type JobStatus = "queued" | "in_progress" | "succeeded" | "failed" | "cancelled" | "skipped";

// type-only export
export declare enum KnownApiVersions {
    v1 = "v1"
}

export declare const KnownVoiceAgentConnectionState: {
    readonly Disconnected: "disconnected";
    readonly Connecting: "connecting";
    readonly Connected: "connected";
    readonly Closing: "closing";
};

export interface LiveAllowedServerEventParam {
    type: string;
    response_event?: string;
}

export interface LiveAllowedToolsChoiceParam {
    type: "allowed_tools";
    tools: (LiveFunctionToolChoiceParam | LiveMCPToolChoiceParam | LiveSpecificFileSearchParam | LiveSpecificWebSearchParam | LiveSpecificWebSearchPreviewParam | LiveSpecificImageGenParam | LiveSpecificComputerParam | LiveSpecificCodeInterpreterParam | LiveSpecificProgrammaticToolCallingParam | LiveSpecificFunctionShellParam | LiveSpecificCustomToolParam | LiveSpecificApplyPatchParam)[];
    mode?: LiveToolChoiceValueEnum;
}

export interface LiveApplyPatchToolInputParam {
    type: "apply_patch";
}

export interface LiveAudioFormat {
    type: LiveAudioFormatType;
}

export type LiveAudioFormatType = "audio/pcm" | "audio/pcmu" | "audio/pcma";

export type LiveAudioFormatUnion = LiveSessionAudioFormatPCMParam | LiveSessionAudioFormatPcmuParam | LiveSessionAudioFormatPcmaParam | LiveAudioFormat;

export interface LiveClientConfigParam {
    data_channel: LiveDataChannelConfigParam;
}

export interface LiveClientEvent {
    type: LiveClientEventType;
}

export interface LiveClientEventLiveCommentaryAppendParam extends LiveClientEvent {
    event_id?: string;
    type: "session.commentary.append";
    delegation_id: string | null;
    content: string;
}

export interface LiveClientEventLiveDecisionCreateParam extends LiveClientEvent {
    event_id: string;
    type: "decision.create";
}

export interface LiveClientEventLiveDecisionItemCreateParam extends LiveClientEvent {
    event_id?: string;
    type: "decision.item.create";
    item: LiveDecisionInputItemParamUnion;
}

export interface LiveClientEventLiveDecisionItemDeleteParam extends LiveClientEvent {
    event_id?: string;
    type: "decision.item.delete";
    item_id: string;
}

export interface LiveClientEventLiveInputAudioAppendEvent extends LiveClientEvent {
    event_id?: string;
    type: "session.input_audio.append";
    audio: string;
}

export interface LiveClientEventLiveInputAudioMuteParam extends LiveClientEvent {
    event_id?: string;
    type: "session.input_audio.mute";
}

export interface LiveClientEventLiveInputAudioUnmuteParam extends LiveClientEvent {
    event_id?: string;
    type: "session.input_audio.unmute";
}

export interface LiveClientEventLiveInstructionsAppendParam extends LiveClientEvent {
    event_id?: string;
    type: "session.instructions.append";
    delegation_id: string | null;
    content: string;
}

export interface LiveClientEventLiveOutputAudioFixturePlayParam extends LiveClientEvent {
    event_id?: string;
    type: "session.output_audio.fixture.play";
    audio: string;
}

export interface LiveClientEventLiveResponseCreateParam extends LiveClientEvent {
    event_id?: string;
    type: "response.create";
}

export interface LiveClientEventLiveResponseItemCreateParam extends LiveClientEvent {
    event_id?: string;
    type: "response.item.create";
    item: Record<string, any>;
}

export interface LiveClientEventLiveSessionCloseParam extends LiveClientEvent {
    event_id?: string;
    type: "session.close";
}

export interface LiveClientEventLiveSessionUpdateParam extends LiveClientEvent {
    event_id?: string;
    type: "session.update";
    session: LiveSessionUpdateParams;
}

export interface LiveClientEventLiveThinkingAppendParam extends LiveClientEvent {
    event_id?: string;
    type: "session.thinking.append";
    delegation_id: string | null;
    content: string;
}

export type LiveClientEventType = "session.start" | "session.update" | "session.input_audio.append" | "session.input_audio.mute" | "session.input_audio.unmute" | "session.output_audio.fixture.play" | "session.instructions.append" | "session.thinking.append" | "session.commentary.append" | "decision.create" | "decision.item.create" | "decision.item.delete" | "response.item.create" | "response.create" | "session.close";

export type LiveClientEventUnion = LiveSessionStartEvent | LiveClientEventLiveSessionUpdateParam | LiveClientEventLiveInputAudioAppendEvent | LiveClientEventLiveInputAudioMuteParam | LiveClientEventLiveInputAudioUnmuteParam | LiveClientEventLiveOutputAudioFixturePlayParam | LiveClientEventLiveInstructionsAppendParam | LiveClientEventLiveThinkingAppendParam | LiveClientEventLiveCommentaryAppendParam | LiveClientEventLiveDecisionCreateParam | LiveClientEventLiveDecisionItemCreateParam | LiveClientEventLiveDecisionItemDeleteParam | LiveClientEventLiveResponseItemCreateParam | LiveClientEventLiveResponseCreateParam | LiveClientEventLiveSessionCloseParam | LiveClientEvent;

export interface LiveCodeInterpreterToolInputParam {
    type: "code_interpreter";
}

export interface LiveComputerToolInputParam {
    type: "computer";
}

export type LiveContainerMemoryLimit = "1g" | "4g" | "16g" | "64g";

export interface LiveContainerNetworkPolicyDisabledParam {
    type: "disabled";
}

export interface LiveContainerReferenceParam {
    type: "container_reference";
    container_id: string;
}

export interface LiveContextWindowUsage {
    usage_ratio: number;
}

export interface LiveCustomToolInputParam {
    type: "custom";
}

export interface LiveCustomVoiceParam {
    id: string;
}

export interface LiveDataChannelConfigParam {
    allowed_client_events?: "all" | string[];
    allowed_server_events?: "all" | LiveAllowedServerEventParam[];
}

export interface LiveDecisionChoiceParam {
    value: string | boolean;
    description?: string;
}

export interface LiveDecisionChoiceQuestionParam extends LiveDecisionQuestion {
    type: "choice";
    name?: string;
    instructions: string | (LiveDecisionInputTextParam | LiveDecisionInputImageParam | LiveDecisionInputJsonParam)[];
    choices: LiveDecisionChoiceParam[];
}

export interface LiveDecisionCompleted {
    type: "decision.completed";
    decision: DecisionResponse;
}

export interface LiveDecisionCustomToolCallOutputParam extends LiveDecisionInputItemParam {
    id?: string;
    call_id: string;
    status?: LiveFunctionCallItemStatus;
    type: "custom_tool_call_output";
    output: string | (LiveDecisionInputTextParam | LiveDecisionInputImageParam)[];
}

export interface LiveDecisionCustomToolCallParam extends LiveDecisionInputItemParam {
    id?: string;
    call_id: string;
    status?: LiveFunctionCallItemStatus;
    type: "custom_tool_call";
    name: string;
    namespace?: string;
    input: string;
}

export interface LiveDecisionFunctionCallOutputParam extends LiveDecisionInputItemParam {
    id?: string;
    call_id: string;
    status?: LiveFunctionCallItemStatus;
    type: "function_call_output";
    output: string | (LiveDecisionInputTextParam | LiveDecisionInputImageParam)[];
}

export interface LiveDecisionFunctionCallParam extends LiveDecisionInputItemParam {
    id?: string;
    call_id: string;
    status?: LiveFunctionCallItemStatus;
    type: "function_call";
    name: string;
    namespace?: string;
    arguments: string;
}

export interface LiveDecisionInputImageParam {
    type: "input_image";
    image_url: string;
    detail?: LiveDetailEnum;
}

export interface LiveDecisionInputItemParam {
    type: LiveDecisionInputItemParamType;
}

export interface LiveDecisionInputItemParamMessage extends LiveDecisionInputItemParam {
    type: "message";
}

export type LiveDecisionInputItemParamType = "message" | "function_call" | "function_call_output" | "custom_tool_call" | "custom_tool_call_output";

export type LiveDecisionInputItemParamUnion = LiveDecisionInputItemParamMessage | LiveDecisionFunctionCallParam | LiveDecisionFunctionCallOutputParam | LiveDecisionCustomToolCallParam | LiveDecisionCustomToolCallOutputParam | LiveDecisionInputItemParam;

export interface LiveDecisionInputJsonParam {
    type: "input_json";
    data: LiveDecisionJsonObject | LiveDecisionJsonObject[];
}

export interface LiveDecisionInputTextParam {
    type: "input_text";
    text: string;
}

export interface LiveDecisionJsonObject {
    additionalProperties?: Record<string, any>;
}

export interface LiveDecisionPredicateQuestionParam extends LiveDecisionQuestion {
    type: "predicate";
    name?: string;
    instructions: string | (LiveDecisionInputTextParam | LiveDecisionInputImageParam | LiveDecisionInputJsonParam)[];
}

export interface LiveDecisionQuestion {
    type: LiveDecisionQuestionType;
}

export interface LiveDecisionQuestionsInputParam {
    questions: LiveDecisionQuestionUnion[];
}

export type LiveDecisionQuestionType = "choice" | "predicate" | "score";

export type LiveDecisionQuestionUnion = LiveDecisionChoiceQuestionParam | LiveDecisionPredicateQuestionParam | LiveDecisionScoreQuestionParam | LiveDecisionQuestion;

export interface LiveDecisionScoreLevelParam {
    label: string;
    description?: string;
}

export interface LiveDecisionScoreQuestionParam extends LiveDecisionQuestion {
    type: "score";
    name?: string;
    instructions: string | (LiveDecisionInputTextParam | LiveDecisionInputImageParam | LiveDecisionInputJsonParam)[];
    levels: LiveDecisionScoreLevelParam[];
}

export interface LiveDecisionsDelegationUpdateParam extends LiveSessionUpdateParamsDelegation {
    acknowledgement_delay_ms?: number;
    type: "decisions";
    decisions?: LiveDecisionsSettingsUpdateParam;
}

export interface LiveDecisionsSettingsInputParam {
    questions: LiveDecisionQuestionUnion[];
    model: string;
}

export interface LiveDecisionsSettingsUpdateParam {
    model?: string;
    questions?: LiveDecisionQuestionUnion[];
}

export interface LiveDecisionStoredCustomToolCallOutputParam extends LiveDecisionStoredInputItemParam {
    id: string;
    call_id: string;
    status?: LiveFunctionCallItemStatus;
    type: "custom_tool_call_output";
    output: string | (LiveDecisionInputTextParam | LiveDecisionInputImageParam)[];
}

export interface LiveDecisionStoredCustomToolCallParam extends LiveDecisionStoredInputItemParam {
    id: string;
    call_id: string;
    status?: LiveFunctionCallItemStatus;
    type: "custom_tool_call";
    name: string;
    namespace?: string;
    input: string;
}

export interface LiveDecisionStoredFunctionCallOutputParam extends LiveDecisionStoredInputItemParam {
    id: string;
    call_id: string;
    status?: LiveFunctionCallItemStatus;
    type: "function_call_output";
    output: string | (LiveDecisionInputTextParam | LiveDecisionInputImageParam)[];
}

export interface LiveDecisionStoredFunctionCallParam extends LiveDecisionStoredInputItemParam {
    id: string;
    call_id: string;
    status?: LiveFunctionCallItemStatus;
    type: "function_call";
    name: string;
    namespace?: string;
    arguments: string;
}

export interface LiveDecisionStoredInputItemParam {
    type: LiveDecisionStoredInputItemParamType;
}

export interface LiveDecisionStoredInputItemParamMessage extends LiveDecisionStoredInputItemParam {
    type: "message";
}

export type LiveDecisionStoredInputItemParamType = "message" | "function_call" | "function_call_output" | "custom_tool_call" | "custom_tool_call_output";

export type LiveDecisionStoredInputItemParamUnion = LiveDecisionStoredInputItemParamMessage | LiveDecisionStoredFunctionCallParam | LiveDecisionStoredFunctionCallOutputParam | LiveDecisionStoredCustomToolCallParam | LiveDecisionStoredCustomToolCallOutputParam | LiveDecisionStoredInputItemParam;

export interface LiveDecisionTriggerInputParam {
    type: "decisions";
    event_type: "session.input_transcript.delta" | "session.output_transcript.delta";
    decisions: LiveDecisionQuestionsInputParam;
}

export interface LiveDelegationReasoningInputParam {
    effort?: LiveReasoningEffort;
    summary?: LiveReasoningSummary;
}

export interface LiveDelegationTextInputParam {
    verbosity?: LiveTextVerbosity;
}

export type LiveDetailEnum = "low" | "high" | "auto" | "original";

export interface LiveFileSearchToolInputParam {
    type: "file_search";
}

export type LiveFunctionCallItemStatus = "in_progress" | "completed" | "incomplete";

export interface LiveFunctionToolChoiceParam {
    type: "function";
    name: string;
}

export interface LiveFunctionToolInputParam {
    type: "function";
    name: string;
    description?: string;
    parameters?: Record<string, any>;
    strict?: boolean;
}

export interface LiveHostedShellContainerAutoParam {
    type: "container_auto";
    file_ids?: string[];
    memory_limit?: LiveContainerMemoryLimit;
    network_policy?: LiveContainerNetworkPolicyDisabledParam | LiveHostedShellNetworkPolicyAllowlistParam;
    skills?: (LiveSkillReferenceParam | LiveInlineSkillParam)[];
}

export interface LiveHostedShellNetworkPolicyAllowlistParam {
    type: "allowlist";
    allowed_domains: string[];
}

export interface LiveHostedShellToolInputParam {
    type: "shell";
    environment?: LiveHostedShellContainerAutoParam | LiveContainerReferenceParam | LiveLocalEnvironmentParam;
}

export interface LiveImageGenerationToolInputParam {
    type: "image_generation";
}

export interface LiveInitialAssistantMessageItemParam extends LiveInitialItem {
    id?: string;
    type?: "message";
    status?: LiveInitialMessageStatus;
    role: "assistant";
    content: (LiveInitialTextContentPartParam | LiveInitialOutputTextContentPartParam)[];
}

export interface LiveInitialDeveloperMessageItemParam extends LiveInitialItem {
    id?: string;
    type?: "message";
    status?: LiveInitialMessageStatus;
    role: "developer";
    content: LiveInitialInputTextContentPartParam[];
}

export interface LiveInitialInputTextContentPartParam {
    type?: "input_text";
    text: string;
}

export interface LiveInitialItem {
    role: LiveInitialItemType;
}

export type LiveInitialItemType = "developer" | "user" | "assistant";

export type LiveInitialItemUnion = LiveInitialDeveloperMessageItemParam | LiveInitialUserMessageItemParam | LiveInitialAssistantMessageItemParam | LiveInitialItem;

export type LiveInitialMessageStatus = "incomplete" | "completed";

export interface LiveInitialOutputTextContentPartParam {
    type: "output_text";
    text: string;
}

export interface LiveInitialSessionAudioOutputParam {
    voice?: string | "alloy" | "ash" | "ballad" | "beacon" | "bossa" | "brise" | "cedar" | "cinder" | "coral" | "delta" | "echo" | "flitz" | "gleam" | "harema" | "juni" | "marin" | "meridian" | "nira" | "noeul" | "nuri" | "quartz" | "ripple" | "sage" | "shida" | "shimmer" | "sillage" | "stone" | "tempo" | "verse" | "vesper" | "willow" | LiveCustomVoiceParam;
}

export interface LiveInitialSessionAudioParam {
    format?: LiveAudioFormatUnion;
    output?: LiveInitialSessionAudioOutputParam;
}

export interface LiveInitialTextContentPartParam {
    type?: "text";
    text: string;
}

export interface LiveInitialUserMessageItemParam extends LiveInitialItem {
    id?: string;
    type?: "message";
    status?: LiveInitialMessageStatus;
    role: "user";
    content: LiveInitialInputTextContentPartParam[];
}

export interface LiveInlineSkillParam {
    type: "inline";
    name: string;
    description: string;
    source: LiveInlineSkillSourceParam;
}

export interface LiveInlineSkillSourceParam {
    type: "base64";
    media_type: "application/zip";
    data: string;
}

export interface LiveInputAudioAppend extends LiveServerEvent {
    type: "session.input_audio.append";
    audio: string;
}

export interface LiveLiveError {
    type: string;
    code: string;
    message: string;
    param?: string;
    client_event_id?: string;
}

export interface LiveLocalEnvironmentParam {
    type: "local";
    skills?: LiveLocalSkillParam[];
}

export interface LiveLocalSkillParam {
    name: string;
    description: string;
    path: string;
}

export interface LiveMCPToolChoiceParam {
    type: "mcp";
    server_label: string;
    name?: string;
}

export interface LiveMCPToolInputParam {
    type: "mcp";
}

export interface LiveNamespaceToolInputParam {
    type: "namespace";
}

export interface LiveOutputAudioDelta extends LiveServerEvent {
    type: "session.output_audio.delta";
    delta: string;
    start_ms?: number;
    end_ms?: number;
}

export interface LiveProgrammaticToolInputParam {
    type: "programmatic_tool_calling";
}

export type LiveReasoningEffort = "none" | "minimal" | "low" | "medium" | "high" | "xhigh";

export type LiveReasoningSummary = "concise" | "detailed" | "auto";

export interface LiveResponsesDelegationSettingsInputParam {
    model: string;
    instructions?: string;
    max_output_tokens?: number;
    service_tier?: LiveResponsesServiceTier;
    reasoning?: LiveDelegationReasoningInputParam;
    text?: LiveDelegationTextInputParam;
    tools?: (LiveFunctionToolInputParam | LiveWebSearchToolInputParam | LiveFileSearchToolInputParam | LiveCodeInterpreterToolInputParam | LiveHostedShellToolInputParam | LiveImageGenerationToolInputParam | LiveMCPToolInputParam | LiveCustomToolInputParam | LiveNamespaceToolInputParam | LiveToolSearchToolInputParam | LiveProgrammaticToolInputParam | LiveComputerToolInputParam | LiveApplyPatchToolInputParam)[];
    tool_choice?: LiveToolChoiceEnum | LiveFunctionToolChoiceParam | LiveMCPToolChoiceParam | LiveSpecificFileSearchParam | LiveSpecificWebSearchParam | LiveSpecificWebSearchPreviewParam | LiveSpecificImageGenParam | LiveSpecificComputerParam | LiveSpecificCodeInterpreterParam | LiveSpecificProgrammaticToolCallingParam | LiveSpecificFunctionShellParam | LiveSpecificCustomToolParam | LiveSpecificApplyPatchParam | LiveAllowedToolsChoiceParam;
    parallel_tool_calls?: boolean;
}

export interface LiveResponsesDelegationSettingsUpdateInputParam {
    model?: string;
    instructions?: string;
    max_output_tokens?: number;
    service_tier?: LiveResponsesServiceTier;
    reasoning?: LiveDelegationReasoningInputParam;
    text?: LiveDelegationTextInputParam;
    tools?: (LiveFunctionToolInputParam | LiveWebSearchToolInputParam | LiveFileSearchToolInputParam | LiveCodeInterpreterToolInputParam | LiveHostedShellToolInputParam | LiveImageGenerationToolInputParam | LiveMCPToolInputParam | LiveCustomToolInputParam | LiveNamespaceToolInputParam | LiveToolSearchToolInputParam | LiveProgrammaticToolInputParam | LiveComputerToolInputParam | LiveApplyPatchToolInputParam)[];
    tool_choice?: LiveToolChoiceEnum | LiveFunctionToolChoiceParam | LiveMCPToolChoiceParam | LiveSpecificFileSearchParam | LiveSpecificWebSearchParam | LiveSpecificWebSearchPreviewParam | LiveSpecificImageGenParam | LiveSpecificComputerParam | LiveSpecificCodeInterpreterParam | LiveSpecificProgrammaticToolCallingParam | LiveSpecificFunctionShellParam | LiveSpecificCustomToolParam | LiveSpecificApplyPatchParam | LiveAllowedToolsChoiceParam;
    parallel_tool_calls?: boolean;
}

export interface LiveResponsesDelegationUpdateParam extends LiveSessionUpdateParamsDelegation {
    acknowledgement_delay_ms?: number;
    type: "responses";
    responses?: LiveResponsesDelegationSettingsUpdateInputParam;
}

export type LiveResponsesServiceTier = "auto" | "default" | "fast_tier_temp_pilot" | "flex" | "priority" | "ultrafast";

export interface LiveServerEvent {
    type: LiveServerEventType;
}

export interface LiveServerEventLiveCommentaryAppended extends LiveServerEvent {
    event_id: string;
    client_event_id?: string;
    start_ms: number;
    end_ms: number;
    type: "session.commentary.appended";
}

export interface LiveServerEventLiveDecisionEvent extends LiveServerEvent {
    type: "decision.event";
    event_id: string;
    delegation_id: string | null;
    trigger_id: string | null;
    source_event_type: ("session.input_transcript.delta" | "session.output_transcript.delta") | null;
    source_event_id: string | null;
    event: LiveDecisionCompleted;
}

export interface LiveServerEventLiveDecisionItemCreated extends LiveServerEvent {
    event_id: string;
    client_event_id?: string;
    type: "decision.item.created";
    item: LiveDecisionStoredInputItemParamUnion;
}

export interface LiveServerEventLiveDecisionItemDeleted extends LiveServerEvent {
    event_id: string;
    client_event_id?: string;
    type: "decision.item.deleted";
    item_id: string;
}

export interface LiveServerEventLiveDelegationCreated extends LiveServerEvent {
    event_id: string;
    client_event_id?: string;
    type: "session.delegation.created";
    offset_ms: number;
    delegation: VoiceAgentLiveDelegationItem;
}

export interface LiveServerEventLiveErrorEvent extends LiveServerEvent {
    event_id: string;
    client_event_id?: string;
    type: "error";
    error: LiveLiveError;
}

export interface LiveServerEventLiveInfoEvent extends LiveServerEvent {
    event_id: string;
    client_event_id?: string;
    type: "info";
    code: string;
    message: string;
}

export interface LiveServerEventLiveInputAudioMuted extends LiveServerEvent {
    event_id: string;
    client_event_id?: string;
    type: "session.input_audio.muted";
}

export interface LiveServerEventLiveInputAudioUnmuted extends LiveServerEvent {
    event_id: string;
    client_event_id?: string;
    type: "session.input_audio.unmuted";
}

export interface LiveServerEventLiveInputTranscriptDelta extends LiveServerEvent {
    event_id: string;
    client_event_id?: string;
    start_ms: number;
    end_ms: number;
    delta: string;
    type: "session.input_transcript.delta";
}

export interface LiveServerEventLiveInstructionsAppended extends LiveServerEvent {
    event_id: string;
    client_event_id?: string;
    start_ms: number;
    end_ms: number;
    type: "session.instructions.appended";
}

export interface LiveServerEventLiveOutputAudioFixturePlayed extends LiveServerEvent {
    event_id: string;
    client_event_id?: string;
    type: "session.output_audio.fixture.played";
}

export interface LiveServerEventLiveOutputAudioFixturePlaying extends LiveServerEvent {
    event_id: string;
    client_event_id?: string;
    type: "session.output_audio.fixture.playing";
}

export interface LiveServerEventLiveOutputTranscriptDelta extends LiveServerEvent {
    event_id: string;
    client_event_id?: string;
    start_ms: number;
    end_ms: number;
    delta: string;
    type: "session.output_transcript.delta";
}

export interface LiveServerEventLiveResponseEvent extends LiveServerEvent {
    event_id: string;
    client_event_id?: string;
    type: "response.event";
    delegation_id?: string;
    event: Record<string, any>;
}

export interface LiveServerEventLiveSessionClosed extends LiveServerEvent {
    event_id: string;
    client_event_id?: string;
    type: "session.closed";
    reason: "close_requested" | "expired" | "content" | "remote_hangup" | "connection_lost";
    session: VoiceAgentLiveSessionResource;
    usage: LiveSessionUsage;
}

export interface LiveServerEventLiveSessionStarted extends LiveServerEvent {
    type: "session.started";
    event_id: string;
    client_event_id?: string;
    session: VoiceAgentLiveSessionResource;
    conversation_id?: string;
}

export interface LiveServerEventLiveSessionUpdated extends LiveServerEvent {
    type: "session.updated";
    event_id: string;
    client_event_id?: string;
    session: VoiceAgentLiveSessionResource;
}

export interface LiveServerEventLiveSessionUsageUpdated extends LiveServerEvent {
    event_id: string;
    client_event_id?: string;
    type: "session.usage.updated";
    usage: LiveSessionUsage;
    context_window?: LiveContextWindowUsage;
}

export interface LiveServerEventLiveThinkingAppended extends LiveServerEvent {
    event_id: string;
    client_event_id?: string;
    start_ms: number;
    end_ms: number;
    type: "session.thinking.appended";
}

export interface LiveServerEventLiveTransportAnswered extends LiveServerEvent {
    event_id: string;
    session_id: string;
    type: "transport.answered";
}

export interface LiveServerEventLiveTransportDtmfReceived extends LiveServerEvent {
    type: "transport.dtmf.received";
    event_id: string;
    event: string;
}

export interface LiveServerEventLiveTransportDtmfSent extends LiveServerEvent {
    type: "transport.dtmf.sent";
    event_id: string;
    event: string;
    client_event_id?: string;
}

export interface LiveServerEventLiveTransportFailed extends LiveServerEvent {
    event_id: string;
    session_id: string;
    type: "transport.failed";
    error: LiveTransportCallError;
}

export interface LiveServerEventLiveTransportRinging extends LiveServerEvent {
    event_id: string;
    session_id: string;
    type: "transport.ringing";
}

export type LiveServerEventType = "session.started" | "session.updated" | "session.input_audio.muted" | "session.input_audio.unmuted" | "session.output_audio.fixture.playing" | "session.output_audio.fixture.played" | "session.instructions.appended" | "session.thinking.appended" | "session.commentary.appended" | "session.input_audio.append" | "session.output_audio.delta" | "session.input_transcript.delta" | "session.output_transcript.delta" | "session.delegation.created" | "decision.event" | "decision.item.created" | "decision.item.deleted" | "response.event" | "session.usage.updated" | "session.closed" | "error" | "info" | "transport.dtmf.received" | "transport.dtmf.sent" | "transport.ringing" | "transport.answered" | "transport.failed";

export type LiveServerEventUnion = LiveInputAudioAppend | LiveOutputAudioDelta | LiveServerEventLiveSessionStarted | LiveServerEventLiveSessionUpdated | LiveServerEventLiveInputAudioMuted | LiveServerEventLiveInputAudioUnmuted | LiveServerEventLiveOutputAudioFixturePlaying | LiveServerEventLiveOutputAudioFixturePlayed | LiveServerEventLiveInstructionsAppended | LiveServerEventLiveThinkingAppended | LiveServerEventLiveCommentaryAppended | LiveServerEventLiveInputTranscriptDelta | LiveServerEventLiveOutputTranscriptDelta | LiveServerEventLiveDelegationCreated | LiveServerEventLiveDecisionEvent | LiveServerEventLiveDecisionItemCreated | LiveServerEventLiveDecisionItemDeleted | LiveServerEventLiveResponseEvent | LiveServerEventLiveSessionUsageUpdated | LiveServerEventLiveSessionClosed | LiveServerEventLiveErrorEvent | LiveServerEventLiveInfoEvent | LiveServerEventLiveTransportDtmfReceived | LiveServerEventLiveTransportDtmfSent | LiveServerEventLiveTransportRinging | LiveServerEventLiveTransportAnswered | LiveServerEventLiveTransportFailed | LiveServerEvent;

export interface LiveSessionAudioFormatPcmaParam extends LiveAudioFormat {
    type: "audio/pcma";
    rate: number;
}

export interface LiveSessionAudioFormatPCMParam extends LiveAudioFormat {
    type: "audio/pcm";
    rate: 16000 | 24000;
}

export interface LiveSessionAudioFormatPcmuParam extends LiveAudioFormat {
    type: "audio/pcmu";
    rate: number;
}

export interface LiveSessionCreateParams {
    model: ModelIdsLive;
    instructions?: string;
    input?: LiveInitialItemUnion[];
    audio?: LiveInitialSessionAudioParam;
    delegation?: LiveSessionCreateParamsDelegationUnion;
    triggers?: LiveDecisionTriggerInputParam[];
    store?: boolean;
    client?: LiveClientConfigParam;
}

export interface LiveSessionCreateParamsDelegation {
    type: LiveSessionCreateParamsDelegationType;
}

export interface LiveSessionCreateParamsDelegationLiveClientDelegationParam extends LiveSessionCreateParamsDelegation {
    acknowledgement_delay_ms?: number;
    type: "client";
}

export interface LiveSessionCreateParamsDelegationLiveDecisionsDelegationParam extends LiveSessionCreateParamsDelegation {
    acknowledgement_delay_ms?: number;
    type: "decisions";
    decisions: LiveDecisionsSettingsInputParam;
}

export interface LiveSessionCreateParamsDelegationLiveResponsesDelegationParam extends LiveSessionCreateParamsDelegation {
    acknowledgement_delay_ms?: number;
    type: "responses";
    responses: LiveResponsesDelegationSettingsInputParam;
}

export type LiveSessionCreateParamsDelegationType = "client" | "responses" | "decisions";

export type LiveSessionCreateParamsDelegationUnion = LiveSessionCreateParamsDelegationLiveClientDelegationParam | LiveSessionCreateParamsDelegationLiveResponsesDelegationParam | LiveSessionCreateParamsDelegationLiveDecisionsDelegationParam | LiveSessionCreateParamsDelegation;

export interface LiveSessionStartEvent extends LiveClientEvent {
    event_id?: string;
    type: "session.start";
    session: LiveSessionCreateParams;
}

export interface LiveSessionUpdateParams {
    delegation?: LiveSessionUpdateParamsDelegationUnion;
    triggers?: LiveDecisionTriggerInputParam[];
}

export interface LiveSessionUpdateParamsDelegation {
    type: LiveSessionUpdateParamsDelegationType;
}

export interface LiveSessionUpdateParamsDelegationLiveClientDelegationParam extends LiveSessionUpdateParamsDelegation {
    acknowledgement_delay_ms?: number;
    type: "client";
}

export type LiveSessionUpdateParamsDelegationType = "client" | "responses" | "decisions";

export type LiveSessionUpdateParamsDelegationUnion = LiveResponsesDelegationUpdateParam | LiveDecisionsDelegationUpdateParam | LiveSessionUpdateParamsDelegationLiveClientDelegationParam | LiveSessionUpdateParamsDelegation;

export interface LiveSessionUsage {
    seconds: number;
}

export interface LiveSkillReferenceParam {
    type: "skill_reference";
    skill_id: string;
    version?: string;
}

export interface LiveSpecificApplyPatchParam {
    type: "apply_patch";
}

export interface LiveSpecificCodeInterpreterParam {
    type: "code_interpreter";
}

export interface LiveSpecificComputerParam {
    type: "computer";
}

export interface LiveSpecificCustomToolParam {
    type: "custom";
    name: string;
}

export interface LiveSpecificFileSearchParam {
    type: "file_search";
}

export interface LiveSpecificFunctionShellParam {
    type: "shell";
}

export interface LiveSpecificImageGenParam {
    type: "image_generation";
}

export interface LiveSpecificProgrammaticToolCallingParam {
    type: "programmatic_tool_calling";
}

export interface LiveSpecificWebSearchParam {
    type: "web_search";
}

export interface LiveSpecificWebSearchPreviewParam {
    type: "web_search_preview";
}

export type LiveTextVerbosity = "low" | "medium" | "high";

export type LiveToolChoiceEnum = "auto" | "none" | "required";

export type LiveToolChoiceValueEnum = "none" | "auto" | "required";

export interface LiveToolSearchToolInputParam {
    type: "tool_search";
}

export interface LiveTransportCallError {
    type: "call_error";
    code: string;
    message: string;
    param?: string;
}

export interface LiveWebSearchToolInputParam {
    type: "web_search";
}

export interface LocalShellToolParam extends Tool {
    type: "local_shell";
    name?: string;
    description?: string;
    tool_configs?: Record<string, ToolConfig>;
}

export interface LocalSkillParam {
    name: string;
    description: string;
    path: string;
}

export interface LogProbProperties {
    token: string;
    logprob: number;
    bytes: number[];
}

export interface LoraConfig {
    rank?: number;
    alpha?: number;
    targetModules?: string[];
    dropout?: number;
}

export interface ManagedAgentIdentityBlueprintReference extends AgentBlueprintReference {
    type: "ManagedAgentIdentityBlueprint";
    blueprint_id: string;
}

export interface ManagedAzureAISearchIndex extends Index {
    type: "ManagedAzureSearch";
    vectorStoreId: string;
}

export interface MCPListToolsTool {
    name: string;
    description?: string;
    input_schema: MCPListToolsToolInputSchema;
    annotations?: MCPListToolsToolAnnotations;
}

export interface MCPListToolsToolAnnotations {
}

export interface MCPListToolsToolInputSchema {
}

export interface McpProtocolConfiguration {
}

export interface MCPTool extends Tool {
    type: "mcp";
    server_label: string;
    server_url?: string;
    connector_id?: "connector_dropbox" | "connector_gmail" | "connector_googlecalendar" | "connector_googledrive" | "connector_microsoftteams" | "connector_outlookcalendar" | "connector_outlookemail" | "connector_sharepoint";
    tunnel_id?: string;
    authorization?: string;
    server_description?: string;
    headers?: Record<string, string>;
    allowed_tools?: string[] | MCPToolFilter;
    allowed_callers?: CallableToolAllowedCaller[];
    require_approval?: MCPToolRequireApproval | "always" | "never";
    defer_loading?: boolean;
    project_connection_id?: string;
    tool_configs?: Record<string, ToolConfig>;
}

export interface MCPToolboxRequestHeaderBinding {
    header_name: string;
    source: MCPToolboxRequestHeaderBindingSource;
    required: boolean;
}

export type MCPToolboxRequestHeaderBindingSource = "client_headers";

export interface MCPToolboxTool extends ToolboxTool {
    type: "mcp";
    server_label: string;
    server_url?: string;
    connector_id?: "connector_dropbox" | "connector_gmail" | "connector_googlecalendar" | "connector_googledrive" | "connector_microsoftteams" | "connector_outlookcalendar" | "connector_outlookemail" | "connector_sharepoint";
    tunnel_id?: string;
    authorization?: string;
    server_description?: string;
    headers?: Record<string, string>;
    allowed_tools?: string[] | MCPToolFilter;
    allowed_callers?: CallableToolAllowedCaller[];
    require_approval?: MCPToolRequireApproval | "always" | "never";
    defer_loading?: boolean;
    project_connection_id?: string;
    request_header_bindings?: MCPToolboxRequestHeaderBinding[];
}

export interface MCPToolFilter {
    tool_names?: string[];
    read_only?: boolean;
}

export interface MCPToolRequireApproval {
    always?: MCPToolFilter;
    never?: MCPToolFilter;
}

export interface MemoryItem {
    memory_id: string;
    updated_at: Date;
    scope: string;
    content: string;
    kind: MemoryItemKind;
}

export type MemoryItemKind = "user_profile" | "chat_summary" | "procedural";

export type MemoryItemUnion = UserProfileMemoryItem | ChatSummaryMemoryItem | ProceduralMemoryItem | MemoryItem;

export interface MemoryOperation {
    kind: MemoryOperationKind;
    memory_item: MemoryItemUnion;
}

export type MemoryOperationKind = "create" | "update" | "delete";

export interface MemorySearchItem {
    memory_item: MemoryItemUnion;
}

export interface MemorySearchOptions {
    max_memories?: number;
}

export interface MemorySearchPreviewTool extends Tool {
    type: "memory_search_preview";
    memory_store_name: string;
    scope: string;
    search_options?: MemorySearchOptions;
    update_delay?: number;
}

export interface MemoryStore {
    object: "memory_store";
    id: string;
    created_at: Date;
    updated_at: Date;
    name: string;
    description?: string;
    metadata?: Record<string, string>;
    definition: MemoryStoreDefinitionUnion;
}

export interface MemoryStoreDefaultDefinition extends MemoryStoreDefinition {
    kind: "default";
    chat_model: string;
    embedding_model: string;
    options?: MemoryStoreDefaultOptions;
}

export interface MemoryStoreDefaultOptions {
    user_profile_enabled: boolean;
    user_profile_details?: string;
    chat_summary_enabled: boolean;
    procedural_memory_enabled?: boolean;
    default_ttl_seconds?: number;
}

export interface MemoryStoreDefinition {
    kind: MemoryStoreKind;
}

export type MemoryStoreDefinitionUnion = MemoryStoreDefaultDefinition | MemoryStoreDefinition;

export interface MemoryStoreDeleteScopeResponse {
    object: "memory_store.scope.deleted";
    name: string;
    scope: string;
    deleted: boolean;
}

export type MemoryStoreKind = "default";

export interface MemoryStoreOperationUsage {
    embedding_tokens: number;
    input_tokens: number;
    input_tokens_details: ResponseUsageInputTokensDetails;
    output_tokens: number;
    output_tokens_details: ResponseUsageOutputTokensDetails;
    total_tokens: number;
}

export interface MemoryStoreSearchResponse {
    search_id: string;
    memories: MemorySearchItem[];
    usage: MemoryStoreOperationUsage;
}

export type MemoryStoreType = "memory_store" | "memory_store.deleted" | "memory_store.scope.deleted" | "memory_store.item.deleted";

export interface MemoryStoreUpdateCompletedResult {
    memory_operations: MemoryOperation[];
    usage: MemoryStoreOperationUsage;
}

export interface MemoryStoreUpdateResponse {
    update_id: string;
    status: MemoryStoreUpdateStatus;
    superseded_by?: string;
    result?: MemoryStoreUpdateCompletedResult;
    error?: ErrorModel;
}

export type MemoryStoreUpdateStatus = "queued" | "in_progress" | "completed" | "failed" | "superseded";

export type MessagePhase = "commentary" | "final_answer";

export interface Metadata {
    additionalProperties?: Record<string, string>;
}

export interface Microsoft365PermissionScopes {
    resourceAppId: string;
    scopes: string[];
}

export interface Microsoft365PublishDefaults {
    appPublishScope?: Microsoft365PublishScope;
    agentName?: string;
    agentDisplayName?: string;
    appRegistrationClientId?: string;
    botServiceArmId?: string;
    appVersion?: string;
    recommendedNextAppVersion?: string;
    titleId?: string;
    teamsAppId?: string;
    shortDescription?: string;
    fullDescription?: string;
    developerName?: string;
    developerWebsiteUrl?: string;
    privacyUrl?: string;
    termsOfUseUrl?: string;
}

export interface Microsoft365PublishResponse {
    titleId?: string;
    teamsAppId?: string;
}

export type Microsoft365PublishScope = "Personal" | "Shared" | "Tenant";

export type MicrosoftCopilotBuiltInTool = "filesystem_read" | "filesystem_write" | "shell" | "web" | "subagents";

export interface MicrosoftCopilotHarness extends AgentHarness {
    type: "microsoft_copilot_preview";
}

export interface MicrosoftCopilotToolsetConfig {
    name: MicrosoftCopilotBuiltInTool;
    enabled?: boolean;
}

export interface MicrosoftCopilotToolsetDefaultConfig {
    enabled?: boolean;
}

export interface MicrosoftCopilotToolsetPreview extends Tool {
    type: "microsoft_copilot_toolset_preview";
    default_config?: MicrosoftCopilotToolsetDefaultConfig;
    configs?: MicrosoftCopilotToolsetConfig[];
}

export interface MicrosoftFabricPreviewTool extends Tool {
    type: "fabric_dataagent_preview";
    fabric_dataagent_preview: FabricDataAgentToolParameters;
}

export interface MisalignmentErrorDetailsResource {
    review_target?: string;
    error_type?: MisalignmentErrorType;
    detailed_explanation?: string;
    steer?: MisalignmentSteer;
}

export type MisalignmentErrorType = string | "potentially_unintended_data_transfer" | "potentially_unintended_data_access" | "potentially_unintended_destructive_activity" | "other";

export interface MisalignmentSteer {
    message: string;
}

export interface ModelCredentialRequest {
    blobUri: string;
}

export interface ModelDeployment extends Deployment {
    type: "ModelDeployment";
    readonly modelName: string;
    readonly modelVersion: string;
    readonly modelPublisher: string;
    readonly capabilities: Record<string, string>;
    readonly sku: ModelDeploymentSku;
    readonly connectionName?: string;
}

export interface ModelDeploymentSku {
    capacity: number;
    family: string;
    name: string;
    size: string;
    tier: string;
}

export type ModelIdsLive = "gpt-live-1";

export interface ModelPendingUploadRequest {
    pendingUploadId?: string;
    connectionName?: string;
    pendingUploadType: "TemporaryBlobReference";
}

export interface ModelPendingUploadResponse {
    blobReference: BlobReference;
    pendingUploadId: string;
    version?: string;
    pendingUploadType: "TemporaryBlobReference";
}

export interface ModelSamplingParams {
    temperature?: number;
    top_p?: number;
    seed?: number;
    max_completion_tokens?: number;
}

export interface ModelSourceData {
    sourceType?: FoundryModelSourceType;
    jobId?: string;
}

export interface ModelVersion {
    blobUri: string;
    weightType?: FoundryModelWeightType;
    baseModel?: string;
    source?: ModelSourceData;
    loraConfig?: LoraConfig;
    readonly artifactProfile?: ArtifactProfile;
    readonly warnings?: FoundryModelWarning[];
    readonly id?: string;
    readonly name: string;
    readonly version: string;
    description?: string;
    tags?: Record<string, string>;
}

export interface MonthlyRecurrenceSchedule extends RecurrenceSchedule {
    type: "Monthly";
    daysOfMonth: number[];
}

export interface NamespaceToolParam extends Tool {
    type: "namespace";
    name: string;
    description: string;
    tools: (FunctionToolParam | CustomToolParam)[];
}

export interface NoAuthenticationCredentials extends BaseCredentials {
    readonly type: "None";
}

export type NodeReadableStream = NodeJS.ReadableStream;

export interface OneTimeTrigger extends Trigger {
    type: "OneTime";
    triggerAt: string;
    timeZone?: string;
}

export interface OpenAIClientOptionsWithAzureAgent extends ClientOptions_2 {
    azureConfig?: AzureAgentConfig;
}

export interface OpenApiAnonymousAuthDetails extends OpenApiAuthDetails {
    type: "anonymous";
}

export interface OpenApiAuthDetails {
    type: OpenApiAuthType;
}

export type OpenApiAuthDetailsUnion = OpenApiAnonymousAuthDetails | OpenApiProjectConnectionAuthDetails | OpenApiManagedAuthDetails | OpenApiAuthDetails;

export type OpenApiAuthType = "anonymous" | "project_connection" | "managed_identity";

export interface OpenApiFunctionDefinition {
    name: string;
    description?: string;
    spec: unknown;
    auth: OpenApiAuthDetailsUnion;
    default_params?: string[];
    readonly functions?: {
        name: string;
        description?: string;
        parameters: Record<string, unknown>;
    }[];
}

export interface OpenApiManagedAuthDetails extends OpenApiAuthDetails {
    type: "managed_identity";
    security_scheme: OpenApiManagedSecurityScheme;
}

export interface OpenApiManagedSecurityScheme {
    audience: string;
}

export interface OpenApiProjectConnectionAuthDetails extends OpenApiAuthDetails {
    type: "project_connection";
    security_scheme: OpenApiProjectConnectionSecurityScheme;
}

export interface OpenApiProjectConnectionSecurityScheme {
    project_connection_id: string;
}

export interface OpenApiTool extends Tool {
    type: "openapi";
    tool_configs?: Record<string, ToolConfig>;
    openapi: OpenApiFunctionDefinition;
}

export interface OpenApiToolboxTool extends ToolboxTool {
    type: "openapi";
    openapi: OpenApiFunctionDefinition;
}

export type OperationState = "NotStarted" | "Running" | "Succeeded" | "Failed" | "Canceled";

// @deprecated
export type OptimizationCandidate = AgentOptimizationCandidate;

export interface OptimizationContext {
    type: OptimizationContextType;
}

export type OptimizationContextType = "steering_prompt" | "agent_traces" | "skill_references";

export type OptimizationContextUnion = SteeringPromptOptimizationContext | SkillReferencesOptimizationContext | AgentTracesOptimizationContext | OptimizationContext;

// @deprecated
export type OptimizationJob = AgentOptimizationJob;

// @deprecated
export type OptimizationJobResult = AgentOptimizationJobResult;

export interface OtlpTelemetryEndpoint extends TelemetryEndpoint {
    kind: "OTLP";
    endpoint: string;
    protocol: TelemetryTransportProtocol;
}

export interface OutputTokensDetailsResource {
    reasoning_tokens: number;
}

export type PageOrder = "asc" | "desc";

export interface PendingUploadRequest {
    pendingUploadId?: string;
    connectionName?: string;
    pendingUploadType: "BlobReference";
}

export interface PendingUploadResponse {
    blobReference: BlobReference;
    pendingUploadId: string;
    version?: string;
    pendingUploadType: "BlobReference";
}

export type PendingUploadType = "None" | "BlobReference" | "TemporaryBlobReference";

export interface PerRecipientSchedule extends TelephonyCampaignSchedule {
    type: "recipient";
}

export interface PhoneNumber extends TelephonyAddress {
    type: "phone_number";
    value: string;
}

export interface PickPropertiesVoiceAgentAudioConfig {
    output?: VoiceAgentAudioOutputConfig;
}

export interface ProceduralMemoryItem extends MemoryItem {
    kind: "procedural";
}

export interface ProgrammaticToolCallingParam extends Tool {
    type: "programmatic_tool_calling";
}

export interface PromptAgentDefinition extends AgentDefinition {
    kind: "prompt";
    harness?: AgentHarnessUnion;
    model: string;
    instructions?: string;
    skills?: SkillReference[];
    temperature?: number;
    top_p?: number;
    reasoning?: Reasoning;
    tools?: ToolUnion[];
    tool_choice?: string | ToolChoiceParamUnion;
    text?: PromptAgentDefinitionTextOptions;
    structured_inputs?: Record<string, StructuredInputDefinition>;
}

export interface PromptAgentDefinitionTextOptions {
    format?: TextResponseFormatUnion;
}

export interface PromptBasedEvaluatorDefinition extends EvaluatorDefinition {
    type: "prompt";
    prompt_text: string;
}

export interface PromptCacheBreakpointConfig {
    mode: "explicit";
    ttl?: "30m" | "12h";
}

export interface PromptDataGenerationJobSource extends DataGenerationJobSource {
    description?: string;
    type: "prompt";
    prompt: string;
}

export interface PromptEvaluatorGenerationJobSource extends EvaluatorGenerationJobSource {
    description?: string;
    type: "prompt";
    prompt: string;
}

export interface PromptOptimizationConfiguration extends AgentOptimizationConfigurationBase {
    type: "prompt_optimization";
    context?: OptimizationContextUnion[];
}

export interface ProtocolConfiguration {
    activity?: ActivityProtocolConfiguration;
    responses?: ResponsesProtocolConfiguration;
    a2a?: A2AProtocolConfiguration;
    mcp?: McpProtocolConfiguration;
    invocations?: InvocationsProtocolConfiguration;
    invocations_ws?: InvocationsWsProtocolConfiguration;
}

export interface ProtocolVersionRecord {
    protocol: AgentProtocol;
    version: string;
}

export type PublishApprovalStatus = "not_published" | "pending" | "approved" | "rejected" | "no_approval_needed";

export interface PublishToMicrosoft365OptionalParams extends OperationOptions {
    agentDisplayName?: string;
    botServiceArmId?: string;
    publishAsAutopilot?: boolean;
    accessBoundaries?: ActivityProtocolAccessBoundary[];
    optionalPermissionScopes?: Microsoft365PermissionScopes[];
    canRespondWithoutMention?: boolean;
    appVersion?: string;
    shortDescription?: string;
    fullDescription?: string;
    developerName?: string;
    developerWebsiteUrl?: string;
    privacyUrl?: string;
    termsOfUseUrl?: string;
    colorIconBase64?: string;
    outlineIconBase64?: string;
}

export interface RaiConfig {
    rai_policy_name: string;
    invocations_moderation?: RaiInvocationModeration;
}

export type RaiInvocationContentType = "json" | "text";

export type RaiInvocationMode = "non_streaming" | "streaming" | "both";

export interface RaiInvocationModeration {
    input_content_type?: RaiInvocationContentType;
    output_content_type?: RaiInvocationContentType;
    response_mode: RaiInvocationMode;
    input_paths?: string[];
    output_paths?: string[];
    stream_selectors?: RaiSseTextSelector[];
}

export interface RaiSseTextSelector {
    event_type: string;
    text_field?: string;
}

export type RankerVersionType = "auto" | "default-2024-11-15";

export interface RankingOptions {
    ranker?: RankerVersionType;
    score_threshold?: number;
    hybrid_search?: HybridSearchOptions;
}

export interface ReadAccessPolicy {
    responds_to: ReadAccessResponder[];
}

export type ReadAccessResponder = "allowlisted";

export interface RealtimeAudioFormats {
    type: RealtimeAudioFormatsType;
}

export interface RealtimeAudioFormatsAudioPcm extends RealtimeAudioFormats {
    type: "audio/pcm";
    rate?: 24000;
}

export interface RealtimeAudioFormatsAudioPcma extends RealtimeAudioFormats {
    type: "audio/pcma";
}

export interface RealtimeAudioFormatsAudioPcmu extends RealtimeAudioFormats {
    type: "audio/pcmu";
}

export type RealtimeAudioFormatsType = "audio/pcm" | "audio/pcmu" | "audio/pcma";

export type RealtimeAudioFormatsUnion = RealtimeAudioFormatsAudioPcm | RealtimeAudioFormatsAudioPcmu | RealtimeAudioFormatsAudioPcma | RealtimeAudioFormats;

export interface RealtimeClientEvent {
    type: RealtimeClientEventType;
}

export interface RealtimeClientEventConversationItemCreate extends RealtimeClientEvent {
    event_id?: string;
    type: "conversation.item.create";
    previous_item_id?: string;
    item: RealtimeConversationItemUnion;
}

export interface RealtimeClientEventConversationItemDelete extends RealtimeClientEvent {
    event_id?: string;
    type: "conversation.item.delete";
    item_id: string;
}

export interface RealtimeClientEventConversationItemRetrieve extends RealtimeClientEvent {
    event_id?: string;
    type: "conversation.item.retrieve";
    item_id: string;
}

export interface RealtimeClientEventConversationItemTruncate extends RealtimeClientEvent {
    event_id?: string;
    type: "conversation.item.truncate";
    item_id: string;
    content_index: number;
    audio_end_ms: number;
}

export interface RealtimeClientEventInputAudioBufferAppend extends RealtimeClientEvent {
    event_id?: string;
    type: "input_audio_buffer.append";
    audio: string;
}

export interface RealtimeClientEventInputAudioBufferClear extends RealtimeClientEvent {
    event_id?: string;
    type: "input_audio_buffer.clear";
}

export interface RealtimeClientEventInputAudioBufferCommit extends RealtimeClientEvent {
    event_id?: string;
    type: "input_audio_buffer.commit";
}

export interface RealtimeClientEventOutputAudioBufferClear extends RealtimeClientEvent {
    event_id?: string;
    type: "output_audio_buffer.clear";
}

export interface RealtimeClientEventResponseCancel extends RealtimeClientEvent {
    event_id?: string;
    type: "response.cancel";
    response_id?: string;
}

export interface RealtimeClientEventResponseCreate extends RealtimeClientEvent {
    event_id?: string;
    type: "response.create";
    response?: VoiceAgentResponseCreateParams;
}

export type RealtimeClientEventType = string | "conversation.item.create" | "conversation.item.delete" | "conversation.item.retrieve" | "conversation.item.truncate" | "input_audio_buffer.append" | "input_audio_buffer.clear" | "output_audio_buffer.clear" | "input_audio_buffer.commit" | "response.cancel" | "response.create" | "session.update" | VoiceAgentClientEventTypeExtension;

export type RealtimeClientEventUnion = RealtimeClientEventConversationItemCreate | RealtimeClientEventConversationItemDelete | RealtimeClientEventConversationItemRetrieve | RealtimeClientEventConversationItemTruncate | RealtimeClientEventInputAudioBufferAppend | RealtimeClientEventInputAudioBufferClear | RealtimeClientEventOutputAudioBufferClear | RealtimeClientEventInputAudioBufferCommit | RealtimeClientEventResponseCancel | RealtimeClientEventResponseCreate | VoiceAgentClientEventSessionAvatarConnect | VoiceAgentClientEventRtcCallSdpCreate | RealtimeClientEvent;

export interface RealtimeConversationItem {
    type: RealtimeConversationItemType;
}

export interface RealtimeConversationItemFunctionCall extends RealtimeConversationItem {
    id?: string;
    object?: "realtime.item";
    type: "function_call";
    status?: "completed" | "incomplete" | "in_progress";
    call_id?: string;
    name: string;
    arguments: string;
    readonly created_at?: Date;
    readonly response_id?: string;
}

export interface RealtimeConversationItemFunctionCallOutput extends RealtimeConversationItem {
    id?: string;
    object?: "realtime.item";
    type: "function_call_output";
    status?: "completed" | "incomplete" | "in_progress";
    call_id: string;
    output: string;
    readonly created_at?: Date;
    readonly response_id?: string;
    name?: string;
}

export interface RealtimeConversationItemMessage extends RealtimeConversationItem {
    role: RealtimeConversationItemMessageType;
    type: "message";
}

export interface RealtimeConversationItemMessageAssistant extends RealtimeConversationItemMessage {
    id?: string;
    object?: "realtime.item";
    type: "message";
    status?: "completed" | "incomplete" | "in_progress";
    role: "assistant";
    content: RealtimeConversationItemMessageAssistantContent[];
    readonly created_at?: Date;
    readonly response_id?: string;
}

export interface RealtimeConversationItemMessageAssistantContent {
    type?: "output_text" | "output_audio";
    text?: string;
    audio?: string;
    transcript?: string;
}

export interface RealtimeConversationItemMessageSystem extends RealtimeConversationItemMessage {
    id?: string;
    object?: "realtime.item";
    type: "message";
    status?: "completed" | "incomplete" | "in_progress";
    role: "system";
    content: RealtimeConversationItemMessageSystemContent[];
    readonly created_at?: Date;
    readonly response_id?: string;
}

export interface RealtimeConversationItemMessageSystemContent {
    type?: "input_text";
    text?: string;
}

export type RealtimeConversationItemMessageType = "system" | "user" | "assistant";

export type RealtimeConversationItemMessageUnion = RealtimeConversationItemMessageSystem | RealtimeConversationItemMessageUser | RealtimeConversationItemMessageAssistant | RealtimeConversationItemMessage;

export interface RealtimeConversationItemMessageUser extends RealtimeConversationItemMessage {
    id?: string;
    object?: "realtime.item";
    type: "message";
    status?: "completed" | "incomplete" | "in_progress";
    role: "user";
    content: RealtimeConversationItemMessageUserContent[];
    readonly created_at?: Date;
    readonly response_id?: string;
}

export interface RealtimeConversationItemMessageUserContent {
    type?: "input_text" | "input_audio" | "input_image";
    text?: string;
    audio?: string;
    image_url?: string;
    detail?: "auto" | "low" | "high";
    transcript?: string;
}

export type RealtimeConversationItemType = string | "function_call" | "function_call_output" | "mcp_approval_response" | "mcp_list_tools" | "mcp_call" | "mcp_approval_request" | "message" | VoiceAgentConversationItemTypeExtension;

export type RealtimeConversationItemUnion = VoiceAgentSystemToolItem | RealtimeConversationItemMessageUnion | RealtimeConversationItemFunctionCall | RealtimeConversationItemFunctionCallOutput | RealtimeMCPApprovalResponse | RealtimeMCPListTools | RealtimeMCPToolCall | RealtimeMCPApprovalRequest | RealtimeConversationItem;

export interface RealtimeFunctionTool {
    type?: "function";
    name?: string;
    description?: string;
    parameters?: RealtimeFunctionToolParameters;
}

export type RealtimeFunctionToolParameters = Record<string, unknown>;

export interface RealtimeMCPApprovalRequest extends RealtimeConversationItem {
    type: "mcp_approval_request";
    id: string;
    server_label: string;
    name: string;
    arguments: string;
    readonly created_at?: Date;
    readonly response_id?: string;
}

export interface RealtimeMCPApprovalResponse extends RealtimeConversationItem {
    type: "mcp_approval_response";
    id: string;
    approval_request_id: string;
    approve: boolean;
    reason?: string;
    readonly created_at?: Date;
    readonly response_id?: string;
}

export interface RealtimeMCPError {
    type: RealtimeMCPErrorType;
}

export type RealtimeMCPErrorType = "protocol_error" | "tool_execution_error" | "http_error";

export type RealtimeMCPErrorUnion = RealtimeMCPProtocolError | RealtimeMCPToolExecutionError | RealtimeMCPHttpError | RealtimeMCPError;

export interface RealtimeMCPHttpError extends RealtimeMCPError {
    type: "http_error";
    code: number;
    message: string;
}

export interface RealtimeMCPListTools extends RealtimeConversationItem {
    type: "mcp_list_tools";
    id?: string;
    server_label: string;
    tools: MCPListToolsTool[];
    readonly created_at?: Date;
    readonly response_id?: string;
}

export interface RealtimeMCPProtocolError extends RealtimeMCPError {
    type: "protocol_error";
    code: number;
    message: string;
}

export interface RealtimeMCPToolCall extends RealtimeConversationItem {
    type: "mcp_call";
    id: string;
    server_label: string;
    name: string;
    arguments: string;
    approval_request_id?: string;
    output?: string;
    error?: RealtimeMCPErrorUnion;
    readonly created_at?: Date;
    readonly response_id?: string;
}

export interface RealtimeMCPToolExecutionError extends RealtimeMCPError {
    type: "tool_execution_error";
    message: string;
}

export interface RealtimeReasoning {
    effort?: RealtimeReasoningEffort;
}

export type RealtimeReasoningEffort = "minimal" | "low" | "medium" | "high" | "xhigh";

export interface RealtimeResponseInputAudio {
    type: "input_audio";
    audio: string;
    transcript?: string;
}

export interface RealtimeResponseInputFunctionCall {
    id?: string;
    type: "function_call";
    status?: "completed" | "incomplete";
    call_id: string;
    name: string;
    arguments: string;
}

export interface RealtimeResponseInputFunctionCallOutput {
    id?: string;
    type: "function_call_output";
    status?: "completed" | "incomplete";
    call_id: string;
    output: string;
}

export interface RealtimeResponseInputImage {
    type: "input_image";
    image_url: string;
    detail?: "low" | "high" | "auto";
}

export type RealtimeResponseInputItem = RealtimeResponseInputMessageUnion | RealtimeResponseInputFunctionCall | RealtimeResponseInputFunctionCallOutput | RealtimeResponseItemReference;

export interface RealtimeResponseInputMessage {
    role: RealtimeResponseInputMessageType;
}

export interface RealtimeResponseInputMessageAssistant extends RealtimeResponseInputMessage {
    id?: string;
    type: "message";
    status?: "completed" | "incomplete";
    role: "assistant";
    content: RealtimeResponseInputMessageAssistantContent[];
}

export interface RealtimeResponseInputMessageAssistantContent {
    type: "output_text";
    text: string;
}

export interface RealtimeResponseInputMessageDeveloper extends RealtimeResponseInputMessage {
    id?: string;
    type: "message";
    status?: "completed" | "incomplete";
    role: "developer";
    content: RealtimeResponseInputText[];
}

export interface RealtimeResponseInputMessageSystem extends RealtimeResponseInputMessage {
    id?: string;
    type: "message";
    status?: "completed" | "incomplete";
    role: "system";
    content: RealtimeResponseInputText[];
}

export type RealtimeResponseInputMessageType = "system" | "developer" | "user" | "assistant";

export type RealtimeResponseInputMessageUnion = RealtimeResponseInputMessageSystem | RealtimeResponseInputMessageDeveloper | RealtimeResponseInputMessageUser | RealtimeResponseInputMessageAssistant | RealtimeResponseInputMessage;

export interface RealtimeResponseInputMessageUser extends RealtimeResponseInputMessage {
    id?: string;
    type: "message";
    status?: "completed" | "incomplete";
    role: "user";
    content: (RealtimeResponseInputText | RealtimeResponseInputAudio | RealtimeResponseInputImage)[];
}

export interface RealtimeResponseInputText {
    type: "input_text";
    text: string;
}

export interface RealtimeResponseItemReference {
    type: "item_reference";
    id: string;
}

export interface RealtimeResponseStatusDetails {
    type?: "completed" | "cancelled" | "failed" | "incomplete";
    reason?: "turn_detected" | "client_cancelled" | "max_output_tokens" | "content_filter";
    error?: RealtimeResponseStatusDetailsError;
}

export interface RealtimeResponseStatusDetailsError {
    type?: string;
    code?: string;
    message?: string;
}

export interface RealtimeResponseUsage {
    total_tokens?: number;
    input_tokens?: number;
    output_tokens?: number;
    input_token_details?: RealtimeResponseUsageInputTokenDetails;
    output_token_details?: RealtimeResponseUsageOutputTokenDetails;
}

export interface RealtimeResponseUsageInputTokenDetails {
    cached_tokens?: number;
    text_tokens?: number;
    image_tokens?: number;
    audio_tokens?: number;
    cached_tokens_details?: RealtimeResponseUsageInputTokenDetailsCachedTokensDetails;
}

export interface RealtimeResponseUsageInputTokenDetailsCachedTokensDetails {
    text_tokens?: number;
    image_tokens?: number;
    audio_tokens?: number;
}

export interface RealtimeResponseUsageOutputTokenDetails {
    text_tokens?: number;
    audio_tokens?: number;
}

export interface RealtimeServerEvent {
    type: RealtimeServerEventType;
}

export interface RealtimeServerEventConversationItemAdded extends RealtimeServerEvent {
    event_id: string;
    type: "conversation.item.added";
    previous_item_id?: string;
    item: RealtimeConversationItemUnion;
}

export interface RealtimeServerEventConversationItemCreated extends RealtimeServerEvent {
    event_id: string;
    type: "conversation.item.created";
    previous_item_id?: string;
    item: RealtimeConversationItemUnion;
}

export interface RealtimeServerEventConversationItemDeleted extends RealtimeServerEvent {
    event_id: string;
    type: "conversation.item.deleted";
    item_id: string;
}

export interface RealtimeServerEventConversationItemDone extends RealtimeServerEvent {
    event_id: string;
    type: "conversation.item.done";
    previous_item_id?: string;
    item: RealtimeConversationItemUnion;
}

export interface RealtimeServerEventConversationItemInputAudioTranscriptionCompleted extends RealtimeServerEvent {
    event_id: string;
    type: "conversation.item.input_audio_transcription.completed";
    item_id: string;
    content_index: number;
    transcript: string;
    logprobs?: LogProbProperties[];
    usage: TranscriptTextUsageTokens | TranscriptTextUsageDuration;
    phrases?: VoiceAgentTranscriptionPhrase[];
    languages?: TranscriptionLanguage[];
}

export interface RealtimeServerEventConversationItemInputAudioTranscriptionDelta extends RealtimeServerEvent {
    event_id: string;
    type: "conversation.item.input_audio_transcription.delta";
    item_id: string;
    content_index?: number;
    delta?: string;
    logprobs?: LogProbProperties[];
}

export interface RealtimeServerEventConversationItemInputAudioTranscriptionFailed extends RealtimeServerEvent {
    event_id: string;
    type: "conversation.item.input_audio_transcription.failed";
    item_id: string;
    content_index: number;
    error: RealtimeServerEventConversationItemInputAudioTranscriptionFailedError;
}

export interface RealtimeServerEventConversationItemInputAudioTranscriptionFailedError {
    type?: string;
    code?: string;
    message?: string;
    param?: string;
}

export interface RealtimeServerEventConversationItemInputAudioTranscriptionSegment extends RealtimeServerEvent {
    event_id: string;
    type: "conversation.item.input_audio_transcription.segment";
    item_id: string;
    content_index: number;
    text: string;
    id: string;
    speaker: string;
    start: number;
    end: number;
}

export interface RealtimeServerEventConversationItemRetrieved extends RealtimeServerEvent {
    event_id: string;
    type: "conversation.item.retrieved";
    item: RealtimeConversationItemUnion;
}

export interface RealtimeServerEventConversationItemTruncated extends RealtimeServerEvent {
    event_id: string;
    type: "conversation.item.truncated";
    item_id: string;
    content_index: number;
    audio_end_ms: number;
    item?: RealtimeConversationItemUnion;
}

export interface RealtimeServerEventError {
    event_id: string;
    type: "error";
    error: RealtimeServerEventErrorError;
}

export interface RealtimeServerEventErrorError {
    type: string;
    code?: string;
    message: string;
    param?: string;
    event_id?: string;
}

export interface RealtimeServerEventInputAudioBufferCleared extends RealtimeServerEvent {
    event_id: string;
    type: "input_audio_buffer.cleared";
}

export interface RealtimeServerEventInputAudioBufferCommitted extends RealtimeServerEvent {
    event_id: string;
    type: "input_audio_buffer.committed";
    previous_item_id?: string;
    item_id: string;
}

export interface RealtimeServerEventInputAudioBufferSpeechStarted extends RealtimeServerEvent {
    event_id: string;
    type: "input_audio_buffer.speech_started";
    audio_start_ms: number;
    item_id: string;
}

export interface RealtimeServerEventInputAudioBufferSpeechStopped extends RealtimeServerEvent {
    event_id: string;
    type: "input_audio_buffer.speech_stopped";
    audio_end_ms: number;
    item_id: string;
}

export interface RealtimeServerEventInputAudioBufferTimeoutTriggered extends RealtimeServerEvent {
    event_id: string;
    type: "input_audio_buffer.timeout_triggered";
    audio_start_ms: number;
    audio_end_ms: number;
    item_id: string;
}

export interface RealtimeServerEventMCPListToolsCompleted extends RealtimeServerEvent {
    event_id: string;
    type: "mcp_list_tools.completed";
    item_id: string;
}

export interface RealtimeServerEventMCPListToolsFailed extends RealtimeServerEvent {
    event_id: string;
    type: "mcp_list_tools.failed";
    item_id: string;
}

export interface RealtimeServerEventMCPListToolsInProgress extends RealtimeServerEvent {
    event_id: string;
    type: "mcp_list_tools.in_progress";
    item_id: string;
}

export interface RealtimeServerEventOutputAudioBufferCleared extends RealtimeServerEvent {
    event_id: string;
    type: "output_audio_buffer.cleared";
    response_id: string;
}

export interface RealtimeServerEventOutputAudioBufferStarted extends RealtimeServerEvent {
    event_id: string;
    type: "output_audio_buffer.started";
    response_id: string;
}

export interface RealtimeServerEventOutputAudioBufferStopped extends RealtimeServerEvent {
    event_id: string;
    type: "output_audio_buffer.stopped";
    response_id: string;
}

export interface RealtimeServerEventRateLimitsUpdated extends RealtimeServerEvent {
    event_id: string;
    type: "rate_limits.updated";
    rate_limits: RealtimeServerEventRateLimitsUpdatedRateLimits[];
}

export interface RealtimeServerEventRateLimitsUpdatedRateLimits {
    name?: "requests" | "tokens";
    limit?: number;
    remaining?: number;
    reset_seconds?: number;
}

export interface RealtimeServerEventResponseAudioDelta extends RealtimeServerEvent {
    event_id: string;
    type: "response.output_audio.delta";
    response_id: string;
    item_id: string;
    output_index: number;
    content_index: number;
    delta: Uint8Array;
}

export interface RealtimeServerEventResponseAudioDone extends RealtimeServerEvent {
    event_id: string;
    type: "response.output_audio.done";
    response_id: string;
    item_id: string;
    output_index: number;
    content_index: number;
}

export interface RealtimeServerEventResponseAudioTranscriptDelta extends RealtimeServerEvent {
    event_id: string;
    type: "response.output_audio_transcript.delta";
    response_id: string;
    item_id: string;
    output_index: number;
    content_index: number;
    delta: string;
}

export interface RealtimeServerEventResponseAudioTranscriptDone extends RealtimeServerEvent {
    event_id: string;
    type: "response.output_audio_transcript.done";
    response_id: string;
    item_id: string;
    output_index: number;
    content_index: number;
    transcript: string;
}

export interface RealtimeServerEventResponseContentPartAdded extends RealtimeServerEvent {
    event_id: string;
    type: "response.content_part.added";
    response_id: string;
    item_id: string;
    output_index: number;
    content_index: number;
    part: RealtimeServerEventResponseContentPartAddedPart;
}

export interface RealtimeServerEventResponseContentPartAddedPart {
    type?: "audio" | "text";
    text?: string;
    audio?: string;
    transcript?: string;
}

export interface RealtimeServerEventResponseContentPartDone extends RealtimeServerEvent {
    event_id: string;
    type: "response.content_part.done";
    response_id: string;
    item_id: string;
    output_index: number;
    content_index: number;
    part: RealtimeServerEventResponseContentPartDonePart;
}

export interface RealtimeServerEventResponseContentPartDonePart {
    type?: "audio" | "text";
    text?: string;
    audio?: string;
    transcript?: string;
    format?: RealtimeAudioFormatsUnion;
}

export interface RealtimeServerEventResponseCreated extends RealtimeServerEvent {
    event_id: string;
    type: "response.created";
    response: VoiceAgentRealtimeResponse;
}

export interface RealtimeServerEventResponseDone extends RealtimeServerEvent {
    event_id: string;
    type: "response.done";
    response: VoiceAgentRealtimeResponse;
}

export interface RealtimeServerEventResponseFunctionCallArgumentsDelta extends RealtimeServerEvent {
    event_id: string;
    type: "response.function_call_arguments.delta";
    response_id: string;
    item_id: string;
    output_index: number;
    call_id: string;
    delta: string;
}

export interface RealtimeServerEventResponseFunctionCallArgumentsDone extends RealtimeServerEvent {
    event_id: string;
    type: "response.function_call_arguments.done";
    response_id: string;
    item_id: string;
    output_index: number;
    call_id: string;
    name: string;
    arguments: string;
}

export interface RealtimeServerEventResponseMCPCallArgumentsDelta extends RealtimeServerEvent {
    event_id: string;
    type: "response.mcp_call_arguments.delta";
    response_id: string;
    item_id: string;
    output_index: number;
    delta: string;
    obfuscation?: string;
}

export interface RealtimeServerEventResponseMCPCallArgumentsDone extends RealtimeServerEvent {
    event_id: string;
    type: "response.mcp_call_arguments.done";
    response_id: string;
    item_id: string;
    output_index: number;
    arguments: string;
}

export interface RealtimeServerEventResponseMCPCallCompleted extends RealtimeServerEvent {
    event_id: string;
    type: "response.mcp_call.completed";
    output_index: number;
    item_id: string;
}

export interface RealtimeServerEventResponseMCPCallFailed extends RealtimeServerEvent {
    event_id: string;
    type: "response.mcp_call.failed";
    output_index: number;
    item_id: string;
}

export interface RealtimeServerEventResponseMCPCallInProgress extends RealtimeServerEvent {
    event_id: string;
    type: "response.mcp_call.in_progress";
    output_index: number;
    item_id: string;
}

export interface RealtimeServerEventResponseOutputItemAdded extends RealtimeServerEvent {
    event_id: string;
    type: "response.output_item.added";
    response_id: string;
    output_index: number;
    item: RealtimeConversationItemUnion;
}

export interface RealtimeServerEventResponseOutputItemDone extends RealtimeServerEvent {
    event_id: string;
    type: "response.output_item.done";
    response_id: string;
    output_index: number;
    item: RealtimeConversationItemUnion;
}

export interface RealtimeServerEventResponseTextDelta extends RealtimeServerEvent {
    event_id: string;
    type: "response.output_text.delta";
    response_id: string;
    item_id: string;
    output_index: number;
    content_index: number;
    delta: string;
}

export interface RealtimeServerEventResponseTextDone extends RealtimeServerEvent {
    event_id: string;
    type: "response.output_text.done";
    response_id: string;
    item_id: string;
    output_index: number;
    content_index: number;
    text: string;
}

export interface RealtimeServerEventSessionCreated extends RealtimeServerEvent {
    event_id: string;
    type: "session.created";
    session: VoiceAgentSessionResponse;
    conversation_id?: string;
}

export interface RealtimeServerEventSessionUpdated extends RealtimeServerEvent {
    event_id: string;
    type: "session.updated";
    session: VoiceAgentSessionResponse;
}

export type RealtimeServerEventType = string | "conversation.created" | "conversation.item.created" | "conversation.item.deleted" | "conversation.item.input_audio_transcription.completed" | "conversation.item.input_audio_transcription.delta" | "conversation.item.input_audio_transcription.failed" | "conversation.item.retrieved" | "conversation.item.truncated" | "error" | "input_audio_buffer.cleared" | "input_audio_buffer.committed" | "input_audio_buffer.dtmf_event_received" | "input_audio_buffer.speech_started" | "input_audio_buffer.speech_stopped" | "rate_limits.updated" | "response.output_audio.delta" | "response.output_audio.done" | "response.output_audio_transcript.delta" | "response.output_audio_transcript.done" | "response.content_part.added" | "response.content_part.done" | "response.created" | "response.done" | "response.function_call_arguments.delta" | "response.function_call_arguments.done" | "response.output_item.added" | "response.output_item.done" | "response.output_text.delta" | "response.output_text.done" | "session.created" | "session.updated" | "output_audio_buffer.started" | "output_audio_buffer.stopped" | "output_audio_buffer.cleared" | "conversation.item.added" | "conversation.item.done" | "input_audio_buffer.timeout_triggered" | "conversation.item.input_audio_transcription.segment" | "mcp_list_tools.in_progress" | "mcp_list_tools.completed" | "mcp_list_tools.failed" | "response.mcp_call_arguments.delta" | "response.mcp_call_arguments.done" | "response.mcp_call.in_progress" | "response.mcp_call.completed" | "response.mcp_call.failed" | VoiceAgentServerEventTypeExtension;

export type RealtimeServerEventUnion = VoiceAgentServerEventSessionHandoffStarted | VoiceAgentServerEventSessionHandoffCompleted | VoiceAgentServerEventSessionHandoffAborted | RealtimeServerEventConversationItemAdded | RealtimeServerEventConversationItemCreated | RealtimeServerEventConversationItemDeleted | RealtimeServerEventConversationItemDone | RealtimeServerEventConversationItemInputAudioTranscriptionCompleted | RealtimeServerEventConversationItemInputAudioTranscriptionDelta | RealtimeServerEventConversationItemInputAudioTranscriptionFailed | RealtimeServerEventConversationItemInputAudioTranscriptionSegment | RealtimeServerEventConversationItemRetrieved | RealtimeServerEventConversationItemTruncated | RealtimeServerEventInputAudioBufferCleared | RealtimeServerEventInputAudioBufferCommitted | RealtimeServerEventInputAudioBufferSpeechStarted | RealtimeServerEventInputAudioBufferSpeechStopped | RealtimeServerEventInputAudioBufferTimeoutTriggered | RealtimeServerEventMCPListToolsCompleted | RealtimeServerEventMCPListToolsFailed | RealtimeServerEventMCPListToolsInProgress | RealtimeServerEventOutputAudioBufferStarted | RealtimeServerEventOutputAudioBufferStopped | RealtimeServerEventOutputAudioBufferCleared | RealtimeServerEventRateLimitsUpdated | RealtimeServerEventResponseAudioDelta | RealtimeServerEventResponseAudioDone | RealtimeServerEventResponseAudioTranscriptDelta | RealtimeServerEventResponseAudioTranscriptDone | RealtimeServerEventResponseContentPartAdded | RealtimeServerEventResponseContentPartDone | RealtimeServerEventResponseCreated | RealtimeServerEventResponseDone | RealtimeServerEventResponseFunctionCallArgumentsDelta | RealtimeServerEventResponseFunctionCallArgumentsDone | VoiceAgentServerEventSystemToolArgumentsDelta | VoiceAgentServerEventSystemToolArgumentsDone | VoiceAgentServerEventInputCollectionStatus | RealtimeServerEventResponseMCPCallArgumentsDelta | RealtimeServerEventResponseMCPCallArgumentsDone | RealtimeServerEventResponseMCPCallCompleted | RealtimeServerEventResponseMCPCallFailed | RealtimeServerEventResponseMCPCallInProgress | RealtimeServerEventResponseOutputItemAdded | RealtimeServerEventResponseOutputItemDone | RealtimeServerEventResponseTextDelta | RealtimeServerEventResponseTextDone | RealtimeServerEventSessionCreated | VoiceAgentServerEventSessionSubagentStarted | VoiceAgentServerEventSessionSubagentCompleted | VoiceAgentServerEventSessionSubagentAborted | RealtimeServerEventSessionUpdated | VoiceAgentServerEventWarning | VoiceAgentServerEventSessionAvatarConnecting | VoiceAgentServerEventRtcCallSdpCreated | VoiceAgentServerEventRtcCallError | VoiceAgentServerEventSessionAvatarSwitchToSpeaking | VoiceAgentServerEventSessionAvatarSwitchToIdle | VoiceAgentServerEventResponseAudioTimestampDelta | VoiceAgentServerEventResponseAudioTimestampDone | VoiceAgentServerEventResponseAnimationBlendshapesDelta | VoiceAgentServerEventResponseAnimationBlendshapesDone | VoiceAgentServerEventResponseAnimationVisemeDelta | VoiceAgentServerEventResponseAnimationVisemeDone | VoiceAgentServerEventResponseVideoDelta | RealtimeServerEvent;

export interface Reasoning {
    mode?: ReasoningModeEnum;
    effort?: ReasoningEffort;
    summary?: "auto" | "concise" | "detailed";
    context?: "auto" | "current_turn" | "all_turns";
    generate_summary?: "auto" | "concise" | "detailed";
}

export type ReasoningEffort = "none" | "minimal" | "low" | "medium" | "high" | "xhigh" | "max";

export type ReasoningEffortEnum = "none" | "minimal" | "low" | "medium" | "high" | "xhigh" | "max";

export type ReasoningModeEnum = string | "standard" | "pro";

export interface RecurrenceSchedule {
    type: RecurrenceType;
}

export type RecurrenceScheduleUnion = HourlyRecurrenceSchedule | DailyRecurrenceSchedule | WeeklyRecurrenceSchedule | MonthlyRecurrenceSchedule | RecurrenceSchedule;

export interface RecurrenceTrigger extends Trigger {
    type: "Recurrence";
    startTime?: string;
    endTime?: string;
    timeZone?: string;
    interval: number;
    schedule: RecurrenceScheduleUnion;
}

export type RecurrenceType = "Hourly" | "Daily" | "Weekly" | "Monthly";

export interface RedTeam {
    readonly name: string;
    displayName?: string;
    numTurns?: number;
    attackStrategies?: AttackStrategy[];
    simulationOnly?: boolean;
    riskCategories?: RiskCategory[];
    applicationScenario?: string;
    tags?: Record<string, string>;
    properties?: Record<string, string>;
    readonly status?: string;
    target?: RedTeamTargetConfigUnion;
}

export interface RedTeamItemGenerationParams extends ItemGenerationParams {
    type: "red_team";
    attack_strategies: AttackStrategy[];
    num_turns: number;
}

export interface RedTeamSeedPromptsItemGenerationParams extends ItemGenerationParams {
    type: "red_team_seed_prompts";
    attack_strategies: AttackStrategy[];
    num_turns: number;
    source: EvalJsonlFileContentSource;
}

export interface RedTeamTargetConfig {
    type: string;
}

export type RedTeamTargetConfigUnion = AzureOpenAIModelConfiguration | RedTeamTargetConfig;

export interface RedTeamTaxonomyItemGenerationParams extends ItemGenerationParams {
    type: "red_team_taxonomy";
    attack_strategies: AttackStrategy[];
    num_turns: number;
    source: EvalJsonlFileContentSource;
}

export interface ReinforcementFineTuningDataGenerationJob extends DataGenerationJob {
    scenario: "reinforcement_finetuning_preview";
    output_configuration?: ReinforcementFineTuningDataGenerationJobOutputConfiguration;
}

export interface ReinforcementFineTuningDataGenerationJobInputs extends DataGenerationJobInputs {
    scenario: "reinforcement_finetuning_preview";
    output_configuration?: ReinforcementFineTuningDataGenerationJobOutputConfiguration;
}

export interface ReinforcementFineTuningDataGenerationJobOutputConfiguration {
    name: string;
    write_mode?: DataGenerationJobOutputWriteMode;
    merge_file_id?: string;
}

export interface ReminderPreviewToolboxTool extends ToolboxTool {
    type: "reminder_preview";
}

export interface ResponseFormatJsonObject {
    type: "json_object";
}

export interface ResponseFormatJsonSchema extends CreateChatCompletionRequestResponseFormat {
    type: "json_schema";
    json_schema: ResponseFormatJsonSchemaJsonSchema;
}

export interface ResponseFormatJsonSchemaJsonSchema {
    description?: string;
    name: string;
    schema?: Record<string, any>;
    strict?: boolean;
}

export interface ResponseFormatText {
    type: "text";
}

export interface ResponseRetrievalItemGenerationParams extends ItemGenerationParams {
    type: "response_retrieval";
    max_num_turns: number;
    data_mapping: Record<string, string>;
    source: EvalJsonlFileContentSource | EvalJsonlFileIdSource;
}

export interface ResponsesProtocolConfiguration {
}

export interface ResponseUsageInputTokensDetails {
    cached_tokens: number;
    cache_write_tokens?: number;
    cache_write_tokens_details?: CacheWriteTokensDetails;
}

export interface ResponseUsageOutputTokensDetails {
    reasoning_tokens: number;
}

export interface ResponseUsageResource {
    input_tokens: number;
    input_tokens_details: InputTokensDetailsResource;
    output_tokens: number;
    output_tokens_details: OutputTokensDetailsResource;
    total_tokens: number;
}

export type RiskCategory = "HateUnfairness" | "Violence" | "Sexual" | "SelfHarm" | "ProtectedMaterial" | "CodeVulnerability" | "UngroundedAttributes" | "ProhibitedActions" | "SensitiveDataLeakage" | "TaskAdherence";

export interface Routine {
    name?: string;
    description?: string;
    enabled: boolean;
    triggers?: Record<string, RoutineTriggerUnion>;
    action?: RoutineActionUnion;
    created_at?: Date;
    updated_at?: Date;
}

export interface RoutineAction {
    type: RoutineActionType;
}

export type RoutineActionType = "invoke_agent_responses_api" | "invoke_agent_invocations_api";

export type RoutineActionUnion = InvokeAgentResponsesApiRoutineAction | InvokeAgentInvocationsApiRoutineAction | RoutineAction;

export type RoutineAttemptSource = "event_fire" | "manual_dispatch" | "queued_dispatch" | "schedule_delivery" | "timer_delivery";

export interface RoutineAuthorization {
    identity?: RoutineDispatchIdentity;
}

export type RoutineDispatchIdentity = "agent" | "creator";

export interface RoutineDispatchPayload {
    type: RoutineDispatchPayloadType;
}

export type RoutineDispatchPayloadType = "invoke_agent_responses_api" | "invoke_agent_invocations_api";

export type RoutineDispatchPayloadUnion = InvokeAgentResponsesApiDispatchPayload | InvokeAgentInvocationsApiDispatchPayload | RoutineDispatchPayload;

export interface RoutineRun {
    readonly id: string;
    status?: RoutineRunStatus;
    phase?: RoutineRunPhase;
    trigger_type?: RoutineTriggerType;
    trigger_name?: string;
    trigger_event_payload?: Record<string, any>;
    attempt_source?: RoutineAttemptSource;
    action_type?: RoutineActionType;
    agent_id?: string;
    agent_endpoint_id?: string;
    conversation_id?: string;
    session_id?: string;
    triggered_at?: Date;
    scheduled_fire_at?: Date;
    started_at?: Date;
    ended_at?: Date;
    dispatch_id?: string;
    action_correlation_id?: string;
    response_id?: string;
    task_id?: string;
    error_status_code?: number;
    error_type?: string;
    error_message?: string;
}

export type RoutineRunPhase = "queued" | "dispatching" | "completed" | "failed";

export type RoutineRunStatus = string;

export interface RoutineTrigger {
    type: RoutineTriggerType;
}

export type RoutineTriggerType = "custom" | "github_issue" | "schedule" | "timer";

export type RoutineTriggerUnion = ScheduleRoutineTrigger | TimerRoutineTrigger | GitHubIssueRoutineTrigger | CustomRoutineTrigger | RoutineTrigger;

export interface RubricBasedEvaluatorDefinition extends EvaluatorDefinition {
    type: "rubric";
    dimensions: Dimension[];
    pass_threshold?: number;
    scoring?: RubricScoring;
}

export interface RubricGenerationInputQualityWarning {
    code: RubricGenerationInputQualityWarningCode;
    severity: RubricGenerationInputQualityWarningSeverity;
    message: string;
    source: RubricGenerationInputQualityWarningSource;
    source_index?: number;
}

export type RubricGenerationInputQualityWarningCode = "empty_prompt" | "short_prompt" | "empty_agent_instructions" | "short_agent_instructions" | "empty_dataset_content" | "short_dataset_content" | "low_trace_count" | "insufficient_total_input";

export type RubricGenerationInputQualityWarningSeverity = "warning";

export type RubricGenerationInputQualityWarningSource = "prompt" | "agent" | "dataset" | "aggregate";

export interface RubricScoring {
    mode?: RubricScoringMode;
}

export type RubricScoringMode = "boolean" | "likert";

export interface RunOperationState<TResult> extends OperationState_2<TResult> {
    readonly runId?: string;
}

export type RunPoller<TResult> = PollerLike<RunOperationState<TResult>, TResult>;

export type SampleType = "EvaluationResultSample";

export interface SasCredential {
    readonly sasUri: string;
    readonly type: "SAS";
}

export interface SASTokenCredentials extends BaseCredentials {
    readonly type: "SAS";
    readonly sasToken?: string;
}

export interface Schedule {
    readonly schedule_id?: string;
    displayName?: string;
    description?: string;
    enabled: boolean;
    readonly provisioningStatus?: ScheduleProvisioningStatus;
    trigger: TriggerUnion;
    task: ScheduleTaskUnion;
    tags?: Record<string, string>;
    properties?: Record<string, string>;
    readonly systemData?: Record<string, string>;
}

export type ScheduleProvisioningStatus = "Creating" | "Updating" | "Deleting" | "Succeeded" | "Failed";

export interface ScheduleRoutineTrigger extends RoutineTrigger {
    type: "schedule";
    cron_expression: string;
    time_zone: string;
}

export interface ScheduleRun {
    readonly runId: string;
    scheduleId: string;
    readonly success: boolean;
    triggerTime?: string;
    readonly error?: string;
    readonly properties: Record<string, string>;
}

export interface ScheduleTask {
    type: ScheduleTaskType;
    configuration?: Record<string, string>;
}

export type ScheduleTaskType = "Evaluation" | "Insight";

export type ScheduleTaskUnion = EvaluationScheduleTask | InsightScheduleTask | ScheduleTask;

export interface ScoreProbabilityResource {
    value: number;
    label: string;
    probability: number;
}

export type SearchContentType = "text" | "image";

export type SearchContextSize = "low" | "medium" | "high";

export interface ServiceEvaluatorDiagnosticActor extends EvaluatorDiagnosticActor {
    type: "service";
}

export interface SessionConfiguration {
    idle_timeout_seconds?: number;
}

export interface SessionDirectoryEntry {
    name: string;
    size: number;
    is_directory: boolean;
    modified_time: Date;
}

export interface SessionDirectoryListResponse {
    first_id?: string;
    last_id?: string;
    has_more: boolean;
    path: string;
    entries: SessionDirectoryEntry[];
}

export interface SessionFileWriteResponse {
    path: string;
    bytes_written: number;
}

export interface SessionLogEvent {
    event: SessionLogEventType;
    data: string;
}

export type SessionLogEventType = "log";

export interface SharepointGroundingToolParameters {
    project_connections?: ToolProjectConnection[];
}

export interface SharepointPreviewTool extends Tool {
    type: "sharepoint_grounding_preview";
    sharepoint_grounding_preview: SharepointGroundingToolParameters;
}

export interface ShellToolboxTool extends ToolboxTool {
    type: "shell";
    allowed_callers?: CallableToolAllowedCaller[];
    environment: ToolboxShellEnvironmentUnion;
}

export interface SimpleQnADataGenerationJobConfiguration extends DataGenerationJobConfiguration {
    type: "simple_qna";
    max_samples: number;
    question_types?: SimpleQnAFineTuningQuestionType[];
}

export type SimpleQnAFineTuningQuestionType = "short_answer" | "long_answer";

export interface SimulationSeedDataGenerationJobConfiguration extends DataGenerationJobConfiguration {
    type: "simulation_seed";
    max_samples: number;
}

export interface SipAddress extends TelephonyAddress {
    type: "sip";
    value: string;
}

export interface SipTelephonyBinding extends TelephonyBinding {
    provider: "sip";
    phone_number?: string;
    allowed_calling_numbers?: string[];
}

export type SipTelephonyBindingCreate = Omit<SipTelephonyBinding, "id" | "incoming_call_url">;

export interface SipTelephonyBindingListItem extends TelephonyBindingListItem {
    provider: "sip";
    phone_number?: string;
    allowed_calling_numbers?: string[];
}

export interface Skill {
    id: string;
    name: string;
    description: string;
    created_at: Date;
    default_version: string;
    latest_version: string;
}

export interface SkillInlineContent {
    description: string;
    instructions: string;
    license?: string;
    compatibility?: string;
    metadata?: Record<string, string>;
}

export interface SkillOptimizationConfiguration extends AgentOptimizationConfigurationBase {
    type: "skill_optimization";
    context: OptimizationContextUnion[];
    training_split_ratio?: number;
    evaluation_configuration?: SkillOptimizationEvaluationConfiguration;
}

export interface SkillOptimizationEvaluationConfiguration {
    validation_set?: AgentOptimizationTargetCompletionEvaluationSet;
    evaluators?: AgentOptimizationEvaluator[];
    evaluation_model: EvaluationModelConfiguration;
    max_concurrent_agent_runs?: number;
    evaluator_generation_configuration?: AgentOptimizationEvaluatorGenerationConfigurationUnion;
}

export interface SkillReference {
    name: string;
    version?: string;
}

export interface SkillReferenceParam extends ContainerSkill {
    type: "skill_reference";
    skill_id: string;
    version?: string;
}

export interface SkillReferencesOptimizationContext extends OptimizationContext {
    type: "skill_references";
    skill_references: AgentOptimizationSkillReferenceUnion[];
}

export type SkillsDownloadResponse = {
    blobBody?: Promise<Blob>;
    readableStreamBody?: NodeReadableStream;
};

export interface SkillVersion {
    id: string;
    skill_id: string;
    name: string;
    version: string;
    description: string;
    created_at: Date;
}

export interface SpecificApplyPatchParam extends ToolChoiceParam {
    type: "apply_patch";
}

export interface SpecificFunctionShellParam extends ToolChoiceParam {
    type: "shell";
}

export interface SpecificProgrammaticToolCallingParam extends ToolChoiceParam {
    type: "programmatic_tool_calling";
}

export interface SteeringPromptOptimizationContext extends OptimizationContext {
    type: "steering_prompt";
    prompt: string;
}

export interface StructuredInputDefinition {
    description?: string;
    default_value?: unknown;
    schema?: Record<string, unknown>;
    required?: boolean;
}

export interface StructuredOutputDefinition {
    name: string;
    description: string;
    schema: Record<string, unknown>;
    strict?: boolean;
}

export interface SupervisedFineTuningDataGenerationJob extends DataGenerationJob {
    scenario: "supervised_finetuning_preview";
    output_configuration?: SupervisedFineTuningDataGenerationJobOutputConfiguration;
}

export interface SupervisedFineTuningDataGenerationJobInputs extends DataGenerationJobInputs {
    scenario: "supervised_finetuning_preview";
    output_configuration?: SupervisedFineTuningDataGenerationJobOutputConfiguration;
}

export interface SupervisedFineTuningDataGenerationJobOutputConfiguration {
    name: string;
    write_mode?: DataGenerationJobOutputWriteMode;
    merge_file_id?: string;
}

export interface SvgParam {
    model?: string;
    reasoning?: SvgReasoningParam;
}

export interface SvgReasoningParam {
    effort?: ReasoningEffortEnum;
}

export interface SyntheticDataGenerationItemGenerationParams extends ItemGenerationParams {
    type: "synthetic_data_gen";
    samples_count: number;
    prompt?: string;
    model_deployment_name: string;
    output_dataset_name?: string;
    readonly output_dataset_id?: string;
    sources: EvalJsonlFileIdSource[];
}

export type TargetAttribute = "instructions" | "model" | "skills" | "tools";

export interface TargetCompletionEvalRunDataSource extends EvalRunDataSource {
    type: "azure_ai_target_completions";
    input_messages?: CreateEvalCompletionsRunDataSourceInputMessagesItemReference;
    source: EvalJsonlFileContentSource | EvalJsonlFileIdSource;
    target: EvaluationTargetUnion;
    item_generation_params?: ItemGenerationParamsUnion;
}

export interface TargetCompletionItemGenerationParams extends ItemGenerationParams {
    type: "target_completion";
    max_concurrency?: number;
}

export interface TaxonomyCategory {
    id: string;
    name: string;
    description?: string;
    riskCategory: RiskCategory;
    subCategories: TaxonomySubCategory[];
    properties?: Record<string, string>;
}

export interface TaxonomySubCategory {
    id: string;
    name: string;
    description?: string;
    enabled: boolean;
    properties?: Record<string, string>;
}

export interface TeamsAddress extends TelephonyAddress {
    type: "teams";
    value: string;
}

export interface TeamsPhoneExtensibilityTelephonyBinding extends TelephonyBinding {
    provider: "teams_phone_extensibility";
    phone_number?: string;
    resource_account_object_id: string;
}

export type TeamsPhoneExtensibilityTelephonyBindingCreate = Omit<TeamsPhoneExtensibilityTelephonyBinding, "id" | "incoming_call_url">;

export interface TeamsPhoneExtensibilityTelephonyBindingListItem extends TelephonyBindingListItem {
    provider: "teams_phone_extensibility";
    phone_number?: string;
    resource_account_object_id: string;
}

export interface TelemetryConfig {
    endpoints: TelemetryEndpointUnion[];
}

export type TelemetryDataKind = "ContainerStdoutStderr" | "ContainerOtel" | "Metrics";

export interface TelemetryEndpoint {
    kind: TelemetryEndpointKind;
    data: TelemetryDataKind[];
    auth?: TelemetryEndpointAuthUnion;
}

export interface TelemetryEndpointAuth {
    type: TelemetryEndpointAuthType;
}

export type TelemetryEndpointAuthType = "header";

export type TelemetryEndpointAuthUnion = HeaderTelemetryEndpointAuth | TelemetryEndpointAuth;

export type TelemetryEndpointKind = "OTLP";

export type TelemetryEndpointUnion = OtlpTelemetryEndpoint | TelemetryEndpoint;

export interface TelemetryOperations {
    getApplicationInsightsConnectionString: (options?: OperationOptions) => Promise<string>;
}

export type TelemetryTransportProtocol = "Http" | "Grpc";

export interface TelephonyAddress {
    type: TelephonyAddressType;
    value: string;
}

export type TelephonyAddressType = "phone_number" | "teams" | "sip";

export type TelephonyAddressUnion = PhoneNumber | TeamsAddress | SipAddress | TelephonyAddress;

export interface TelephonyBinding {
    readonly id: string;
    provider: TelephonyProvider;
    connection_name: string;
    label?: string;
    readonly incoming_call_url: string;
}

export type TelephonyBindingCreate = Omit<TelephonyBinding, "id" | "incoming_call_url">;

export type TelephonyBindingCreateUnion = TeamsPhoneExtensibilityTelephonyBindingCreate | TwilioTelephonyBindingCreate | SipTelephonyBindingCreate | TelephonyBindingCreate;

export interface TelephonyBindingListItem {
    id: string;
    provider: TelephonyProvider;
    connection_name: string;
    label?: string;
    incoming_call_url: string;
    readonly etag: string;
}

export type TelephonyBindingListItemUnion = TeamsPhoneExtensibilityTelephonyBindingListItem | TwilioTelephonyBindingListItem | SipTelephonyBindingListItem | TelephonyBindingListItem;

export type TelephonyBindingUnion = TeamsPhoneExtensibilityTelephonyBinding | TwilioTelephonyBinding | SipTelephonyBinding | TelephonyBinding;

export type TelephonyCallDurationBasis = "answered" | "received";

export type TelephonyCallEndReason = "invalid_webhook_payload" | "webhook_validation_failed" | "binding_not_found" | "binding_suspended" | "admission_rejected" | "admission_check_failed" | "route_agent_mismatch" | "invalid_binding_configuration" | "credential_resolution_failed" | "provider_resource_mismatch" | "endpoint_resolution_failed" | "ingress_setup_failed" | "live_call_conflict" | "live_call_persistence_failed" | "answer_failed" | "provider_disconnected" | "provider_busy" | "provider_no_answer" | "provider_cancelled" | "provider_failed" | "provider_stream_error" | "provider_stream_stopped" | "agent_session_connect_failed" | "media_stream_ended" | "bridge_cancelled" | "bridge_failed" | "managed_hangup" | "managed_transfer" | "manage_hangup_failed" | "manage_transfer_failed" | string;

export interface TelephonyCallJob {
    destination: TelephonyAddressUnion;
    connection_name: string;
    purpose?: string;
    structured_inputs?: Record<string, any>;
    schedule?: TelephonyCallJobSchedule;
    readonly id: string;
    readonly agent_name: string;
    readonly status: TelephonyCallJobStatus;
    readonly cancellation?: TelephonyCallJobCancellation;
    retry_policy: TelephonyOutboundRetryPolicyUnion;
    readonly attempt_count: number;
    readonly next_attempt_at?: Date;
    readonly terminal_reason?: TelephonyCallJobTerminalReason;
    readonly revision: number;
    readonly created_at: Date;
    readonly updated_at: Date;
    source: TelephonyAddressUnion;
    readonly campaign_name?: string;
}

export interface TelephonyCallJobCancellation {
    requested_by: string;
    mode: string;
    requested_at: Date;
    revision: number;
}

export interface TelephonyCallJobCreate {
    destination: TelephonyAddressUnion;
    connection_name: string;
    purpose?: string;
    structured_inputs?: Record<string, any>;
    schedule?: TelephonyCallJobSchedule;
    retry_policy?: TelephonyOutboundRetryPolicyUnion;
    source: TelephonyAddressUnion;
}

export interface TelephonyCallJobSchedule {
    not_before?: Date;
    expires_at?: Date;
}

export type TelephonyCallJobStatus = "accepted" | "waiting_for_schedule" | "queued" | "dispatching" | "in_progress" | "waiting_for_retry" | "cancellation_requested" | "completed" | "blocked" | "expired" | "failed" | "cancelled";

export type TelephonyCallJobTerminalReason = "no_answer" | "no_answer_timeout" | "answer_failed" | "bridge_cancelled" | "bridge_failed" | "voice_session_configuration_invalid" | "connection_project_mismatch" | "outbound_connection_changed" | "outbound_connection_unavailable" | "telephony_binding_invalid" | "telephony_binding_not_found" | "telephony_binding_inactive" | "telephony_binding_changed" | "campaign_not_found" | "campaign_cancelled" | "campaign_completed" | "campaign_failed" | "origination_fence_not_recorded" | "origination_reconciliation_timeout" | "cancellation_reconciliation_timeout" | "provider_callback_timeout_cancellation_reconciliation_timeout" | string;

export interface TelephonyCallLifecycleEvent {
    readonly sequence: number;
    name: TelephonyCallLifecycleEventName;
    source: TelephonyCallLifecycleEventSource;
    outcome: TelephonyCallLifecycleEventOutcome;
    observed_at: Date;
    occurred_at?: Date;
    timestamp_source: TelephonyCallTimestampSource;
    reason?: TelephonyCallLifecycleEventReason;
    provider_event_id?: string;
    provider_sequence?: number;
    provider_status_code?: number;
    provider_sub_code?: number;
}

export type TelephonyCallLifecycleEventName = "telephony.webhook.received" | "telephony.webhook.validation" | "telephony.binding.resolve" | "telephony.provider.answer" | "telephony.media.connect" | "telephony.agent_session.connect" | "telephony.media.first_caller_audio" | "telephony.media.first_agent_audio" | "telephony.call.transfer" | "telephony.call.hangup" | "telephony.call.disconnect";

export type TelephonyCallLifecycleEventOutcome = "observed" | "started" | "succeeded" | "failed" | "rejected" | "cancelled";

export type TelephonyCallLifecycleEventReason = "invalid_webhook_payload" | "webhook_validation_failed" | "binding_not_found" | "binding_suspended" | "admission_rejected" | "admission_check_failed" | "route_agent_mismatch" | "invalid_binding_configuration" | "credential_resolution_failed" | "provider_resource_mismatch" | "endpoint_resolution_failed" | "ingress_setup_failed" | "live_call_conflict" | "live_call_persistence_failed" | "answer_failed" | "provider_disconnected" | "provider_busy" | "provider_no_answer" | "provider_cancelled" | "provider_failed" | "provider_stream_error" | "provider_stream_stopped" | "agent_session_connect_failed" | "media_stream_ended" | "bridge_cancelled" | "bridge_failed" | "managed_hangup" | "managed_transfer" | "manage_hangup_failed" | "manage_transfer_failed" | string;

export type TelephonyCallLifecycleEventSource = "gateway" | "teams_phone_extensibility" | "twilio" | "voice_agent";

export type TelephonyCallPhase = "received" | "validated" | "admitted" | "answering" | "answered" | "media_connected" | "agent_session_ready" | "bridging" | "managing" | "completed" | "rejected" | "failed";

export interface TelephonyCallRecord {
    id: string;
    provider: TelephonyProvider;
    provider_call_id?: string;
    caller_number?: string;
    provider_number?: string;
    status: TelephonyCallStatus;
    phase: TelephonyCallPhase;
    started_at: Date;
    answered_at?: Date;
    media_connected_at?: Date;
    agent_session_ready_at?: Date;
    ended_at?: Date;
    duration_ms?: number;
    end_reason?: TelephonyCallEndReason;
    provider_status_code?: number;
    provider_sub_code?: number;
    provider_message?: string;
    timing: TelephonyCallTiming;
    trace?: TelephonyCallTrace;
    events: TelephonyCallLifecycleEvent[];
    events_truncated: boolean;
}

export type TelephonyCallStatus = "in_progress" | "success" | "failed";

export interface TelephonyCallSummary {
    id: string;
    provider: TelephonyProvider;
    provider_call_id?: string;
    caller_number?: string;
    provider_number?: string;
    status: TelephonyCallStatus;
    phase: TelephonyCallPhase;
    started_at: Date;
    answered_at?: Date;
    media_connected_at?: Date;
    agent_session_ready_at?: Date;
    ended_at?: Date;
    duration_ms?: number;
    end_reason?: TelephonyCallEndReason;
    provider_status_code?: number;
    provider_sub_code?: number;
    provider_message?: string;
}

export type TelephonyCallTimestampSource = "provider" | "gateway" | "derived";

export interface TelephonyCallTiming {
    received_at?: Date;
    validated_at?: Date;
    admitted_at?: Date;
    answer_requested_at?: Date;
    answered_at?: Date;
    media_connected_at?: Date;
    agent_session_ready_at?: Date;
    first_caller_audio_at?: Date;
    first_agent_audio_at?: Date;
    ended_at?: Date;
    duration_basis?: TelephonyCallDurationBasis;
    timestamp_source: TelephonyCallTimestampSource;
}

export interface TelephonyCallTrace {
    status: TelephonyCallTraceStatus;
    trace_id?: string;
    root_span_id?: string;
    conversation_id?: string;
    mode?: TelephonyCallTraceMode;
}

export type TelephonyCallTraceMode = "live" | "post_call";

export type TelephonyCallTraceStatus = "pending" | "emitting" | "available" | "not_recorded" | "not_applicable" | "failed";

export interface TelephonyCampaign {
    connection_name: string;
    source: TelephonyAddressUnion;
    recipients?: TelephonyRecipient[];
    recipient_dataset?: TelephonyCampaignDatasetReference;
    schedule?: TelephonyCampaignScheduleUnion;
    retry_policy?: TelephonyOutboundRetryPolicyUnion;
    readonly status: TelephonyCampaignStatus;
    readonly error?: ErrorModel;
    readonly name: string;
    readonly created_at: Date;
    readonly updated_at: Date;
    readonly etag: string;
    readonly operation_id: string;
    readonly finished_at?: Date;
    readonly locked_agent_version?: string;
    readonly progress: TelephonyCampaignProgress;
}

export type TelephonyCampaignCreate = Pick<TelephonyCampaign, "connection_name" | "source" | "recipients" | "recipient_dataset" | "schedule" | "retry_policy">;

export interface TelephonyCampaignDatasetReference {
    name: string;
    version?: string;
}

export interface TelephonyCampaignOperation {
    readonly id: string;
    readonly status: JobStatus;
    readonly error?: ErrorModel;
    readonly kind: TelephonyCampaignOperationKind;
    readonly created_at: Date;
    readonly finished_at?: Date;
}

export type TelephonyCampaignOperationKind = "validation" | "cancel" | "delete";

export interface TelephonyCampaignProgress {
    total_recipients?: number;
    pending: number;
    active: number;
    completed: number;
    failed: number;
    cancelled: number;
    expired: number;
}

export interface TelephonyCampaignSchedule {
    type: TelephonyCampaignScheduleType;
    expires_at?: Date;
}

export type TelephonyCampaignScheduleType = "immediate" | "scheduled" | "recipient";

export type TelephonyCampaignScheduleUnion = ImmediateSchedule | AtTimeSchedule | PerRecipientSchedule | TelephonyCampaignSchedule;

export type TelephonyCampaignStatus = "validating" | "running" | "cancelling" | "completed" | "failed" | "cancelled" | "deleting";

export interface TelephonyCampaignValidationError {
    row_number: number;
    error: ErrorModel;
}

export interface TelephonyOutboundRetryPolicy {
    type: TelephonyOutboundRetryPolicyType;
    max_attempts?: number;
}

export type TelephonyOutboundRetryPolicyType = "fixed_interval";

export type TelephonyOutboundRetryPolicyUnion = FixedIntervalRetryPolicy | TelephonyOutboundRetryPolicy;

export type TelephonyProvider = "teams_phone_extensibility" | "twilio" | "sip";

export interface TelephonyRecipient {
    destination: TelephonyAddressUnion;
    structured_inputs?: Record<string, any>;
    scheduled_at?: Date;
}

export interface TelephonyTransferTarget {
    name: string;
    description: string;
    destination: TelephonyAddressUnion;
}

export interface TelephonyTransferTargets {
    transfer_targets: TelephonyTransferTarget[];
}

export interface TextResponseFormat {
    type: TextResponseFormatConfigurationType;
}

// @deprecated
export interface TextResponseFormatConfiguration extends TextResponseFormat {
}

// @deprecated
export interface TextResponseFormatConfigurationResponseFormatJsonObject extends TextResponseFormatJsonObject {
}

// @deprecated
export interface TextResponseFormatConfigurationResponseFormatText extends TextResponseFormatText {
}

export type TextResponseFormatConfigurationType = "text" | "json_schema" | "json_object";

// @deprecated
export type TextResponseFormatConfigurationUnion = TextResponseFormatUnion;

export interface TextResponseFormatJsonObject extends TextResponseFormat {
    type: "json_object";
}

export interface TextResponseFormatJsonSchema extends TextResponseFormat {
    type: "json_schema";
    description?: string;
    name: string;
    schema: Record<string, unknown>;
    strict?: boolean;
}

export interface TextResponseFormatText extends TextResponseFormat {
    type: "text";
}

export type TextResponseFormatUnion = TextResponseFormatJsonSchema | TextResponseFormatText | TextResponseFormatJsonObject | TextResponseFormat;

export interface TimerRoutineTrigger extends RoutineTrigger {
    type: "timer";
    at?: Date;
}

export interface Tool {
    type: ToolType;
}

export type ToolApplyPatchToolParam = ApplyPatchToolParam;

export interface ToolboxesCreateVersionOptionalParams extends OperationOptions {
    description?: string;
    metadata?: Record<string, string>;
    skills?: ToolboxSkillUnion[];
    policies?: ToolboxPolicies;
}

export interface ToolboxesDeleteOptionalParams extends OperationOptions {
}

export interface ToolboxesDeleteVersionOptionalParams extends OperationOptions {
}

export interface ToolboxesGetOptionalParams extends OperationOptions {
}

export interface ToolboxesGetVersionOptionalParams extends OperationOptions {
}

export interface ToolboxesInvokeLatestToolboxMcpOptionalParams extends OperationOptions {
}

export type ToolboxesInvokeLatestToolboxMcpResponse = {
    body: unknown;
};

export interface ToolboxesListOptionalParams extends OperationOptions {
    limit?: number;
    order?: PageOrder;
    after?: string;
    before?: string;
}

export interface ToolboxesListVersionsOptionalParams extends OperationOptions {
    limit?: number;
    order?: PageOrder;
    after?: string;
    before?: string;
}

export interface ToolboxesOperations {
    deleteVersion: (name: string, version: string, options?: ToolboxesDeleteVersionOptionalParams) => Promise<void>;
    delete: (name: string, options?: ToolboxesDeleteOptionalParams) => Promise<void>;
    update: (name: string, defaultVersion: string, options?: ToolboxesUpdateOptionalParams) => Promise<ToolboxObject>;
    invokeLatestToolboxMcp: (name: string, contentType: string, request: Record<string, unknown>, options?: ToolboxesInvokeLatestToolboxMcpOptionalParams) => Promise<ToolboxesInvokeLatestToolboxMcpResponse>;
    getVersion: (name: string, version: string, options?: ToolboxesGetVersionOptionalParams) => Promise<ToolboxVersionObject>;
    listVersions: (name: string, options?: ToolboxesListVersionsOptionalParams) => PagedAsyncIterableIterator<ToolboxVersionObject>;
    list: (options?: ToolboxesListOptionalParams) => PagedAsyncIterableIterator<ToolboxObject>;
    get: (name: string, options?: ToolboxesGetOptionalParams) => Promise<ToolboxObject>;
    createVersion: (name: string, tools: ToolboxToolUnion[], options?: ToolboxesCreateVersionOptionalParams) => Promise<ToolboxVersionObject>;
}

export interface ToolboxesUpdateOptionalParams extends OperationOptions {
}

export interface ToolboxObject {
    id: string;
    name: string;
    updated_at: Date;
    versions?: ToolboxVersions;
    default_version: string;
}

export interface ToolboxPolicies {
    rai_config?: RaiConfig;
}

export interface ToolboxSearchPreviewToolboxTool extends ToolboxTool {
    type: "toolbox_search_preview";
}

export interface ToolboxShellContainerAutoEnvironment extends ToolboxShellEnvironment {
    type: "container_auto";
    file_ids?: string[];
    memory_limit?: ContainerMemoryLimit;
    skills?: ContainerSkillUnion[];
    network_policy?: ToolboxShellNetworkPolicyUnion;
}

export interface ToolboxShellContainerReferenceEnvironment extends ToolboxShellEnvironment {
    type: "container_reference";
    container_id: string;
}

export interface ToolboxShellEnvironment {
    type: string;
}

export type ToolboxShellEnvironmentUnion = ToolboxShellContainerAutoEnvironment | ToolboxShellContainerReferenceEnvironment | ToolboxShellEnvironment;

export interface ToolboxShellNetworkPolicy {
    type: string;
}

export interface ToolboxShellNetworkPolicyDisabled extends ToolboxShellNetworkPolicy {
    type: "disabled";
}

export type ToolboxShellNetworkPolicyUnion = ToolboxShellNetworkPolicyDisabled | ToolboxShellNetworkPolicy;

export interface ToolboxSkill {
    type: string;
}

export interface ToolboxSkillReference extends ToolboxSkill {
    type: "skill_reference";
    name: string;
    version?: string;
}

export type ToolboxSkillUnion = ToolboxSkillReference | ToolboxSkill;

export interface ToolboxTool {
    type: ToolboxToolType;
    name?: string;
    description?: string;
    tool_configs?: Record<string, ToolConfig>;
}

export type ToolboxToolType = "code_interpreter" | "file_search" | "web_search" | "mcp" | "azure_ai_search" | "openapi" | "a2a_preview" | "browser_automation_preview" | "reminder_preview" | "work_iq_preview" | "fabric_iq_preview" | "toolbox_search" | "toolbox_search_preview" | "a2a" | "shell" | "web_iq_preview" | "browser_automation";

export type ToolboxToolUnion = CodeInterpreterToolboxTool | FileSearchToolboxTool | WebSearchToolboxTool | ShellToolboxTool | MCPToolboxTool | AzureAISearchToolboxTool | OpenApiToolboxTool | A2AToolboxTool | A2APreviewToolboxTool | BrowserAutomationPreviewToolboxTool | BrowserAutomationToolboxTool | ReminderPreviewToolboxTool | WorkIQPreviewToolboxTool | FabricIQPreviewToolboxTool | WebIQPreviewToolboxTool | ToolboxSearchPreviewToolboxTool | ToolSearchToolboxTool | ToolboxTool;

export interface ToolboxVersionObject {
    metadata: Record<string, string> | null;
    id: string;
    name: string;
    version: string;
    description?: string;
    created_at: Date;
    tools: ToolboxToolUnion[];
    skills?: ToolboxSkillUnion[];
    policies?: ToolboxPolicies;
}

export interface ToolboxVersions {
    latest: ToolboxVersionObject;
}

export interface ToolChoiceAllowed extends ToolChoiceParam {
    type: "allowed_tools";
    mode: "auto" | "required";
    tools: Record<string, unknown>[];
}

export interface ToolChoiceCodeInterpreter extends ToolChoiceParam {
    type: "code_interpreter";
}

export interface ToolChoiceComputer extends ToolChoiceParam {
    type: "computer";
}

export interface ToolChoiceComputerUse extends ToolChoiceParam {
    type: "computer_use";
}

export interface ToolChoiceComputerUsePreview extends ToolChoiceParam {
    type: "computer_use_preview";
}

export interface ToolChoiceCustom extends ToolChoiceParam {
    type: "custom";
    name: string;
}

export interface ToolChoiceFileSearch extends ToolChoiceParam {
    type: "file_search";
}

export interface ToolChoiceFunction extends ToolChoiceParam {
    type: "function";
    name: string;
}

export interface ToolChoiceImageGeneration extends ToolChoiceParam {
    type: "image_generation";
}

export interface ToolChoiceMCP extends ToolChoiceParam {
    type: "mcp";
    server_label: string;
    name?: string;
}

export type ToolChoiceOptions = "none" | "auto" | "required";

export interface ToolChoiceParam {
    type: ToolChoiceParamType;
}

export type ToolChoiceParamType = "allowed_tools" | "function" | "mcp" | "custom" | "programmatic_tool_calling" | "apply_patch" | "shell" | "file_search" | "web_search_preview" | "computer_use_preview" | "web_search_preview_2025_03_11" | "image_generation" | "code_interpreter" | "computer" | "computer_use";

export type ToolChoiceParamUnion = ToolChoiceAllowed | ToolChoiceFunction | ToolChoiceMCP | ToolChoiceCustom | SpecificProgrammaticToolCallingParam | SpecificApplyPatchParam | SpecificFunctionShellParam | ToolChoiceFileSearch | ToolChoiceWebSearchPreview | ToolChoiceComputerUsePreview | ToolChoiceWebSearchPreview20250311 | ToolChoiceImageGeneration | ToolChoiceCodeInterpreter | ToolChoiceComputer | ToolChoiceComputerUse | ToolChoiceParam;

export interface ToolChoiceWebSearchPreview extends ToolChoiceParam {
    type: "web_search_preview";
}

export interface ToolChoiceWebSearchPreview20250311 extends ToolChoiceParam {
    type: "web_search_preview_2025_03_11";
}

export type ToolCodeInterpreterTool = CodeInterpreterTool;

export type ToolComputerTool = ComputerTool;

export type ToolComputerUsePreviewTool = ComputerUsePreviewTool;

export interface ToolConfig {
    pin?: boolean;
    additional_search_text?: string;
}

export type ToolCustomToolParam = CustomToolParam;

export interface ToolDescription {
    name?: string;
    description?: string;
}

export type ToolFileSearchTool = FileSearchTool;

export type ToolFunctionShellToolParam = FunctionShellToolParam;

export type ToolFunctionTool = FunctionTool;

export type ToolImageGenTool = ImageGenTool;

export type ToolLocalShellToolParam = LocalShellToolParam;

export type ToolMcpTool = MCPTool;

export type ToolProgrammaticToolCallingParam = ProgrammaticToolCallingParam;

export interface ToolProjectConnection {
    project_connection_id: string;
}

export type ToolSearchExecutionType = "server" | "client";

export interface ToolSearchToolboxTool extends ToolboxTool {
    type: "toolbox_search";
}

export interface ToolSearchToolParam extends Tool {
    type: "tool_search";
    execution?: ToolSearchExecutionType;
    description?: string;
    parameters?: EmptyModelParam;
}

export type ToolToolSearchToolParam = ToolSearchToolParam;

export type ToolType = "function" | "file_search" | "computer" | "computer_use_preview" | "web_search" | "mcp" | "code_interpreter" | "programmatic_tool_calling" | "image_generation" | "local_shell" | "shell" | "custom" | "namespace" | "tool_search" | "web_search_preview" | "apply_patch" | "a2a_preview" | "bing_custom_search_preview" | "browser_automation_preview" | "fabric_dataagent_preview" | "sharepoint_grounding_preview" | "memory_search_preview" | "work_iq_preview" | "fabric_iq_preview" | "toolbox_search_preview" | "web_iq_preview" | "github_copilot_toolset_preview" | "a2a" | "azure_ai_search" | "azure_function" | "bing_grounding" | "capture_structured_outputs" | "openapi" | "browser_automation" | "microsoft_copilot_toolset_preview";

export type ToolUnion = GitHubCopilotToolsetPreview | BingGroundingTool | MicrosoftFabricPreviewTool | SharepointPreviewTool | AzureAISearchTool | OpenApiTool | BingCustomSearchPreviewTool | BrowserAutomationPreviewTool | BrowserAutomationTool | AzureFunctionTool | CaptureStructuredOutputsTool | A2APreviewTool | A2ATool | WorkIQPreviewTool | FabricIQPreviewTool | WebIQPreviewTool | MemorySearchPreviewTool | CodeInterpreterTool | FileSearchTool | WebSearchTool | MCPTool | FunctionTool | ComputerUsePreviewTool | ProgrammaticToolCallingParam | ImageGenTool | LocalShellToolParam | FunctionShellToolParam | CustomToolParam | WebSearchPreviewTool | ApplyPatchToolParam | ComputerTool | NamespaceToolParam | ToolSearchToolParam | Tool | MicrosoftCopilotToolsetPreview | ToolFunctionTool | ToolFileSearchTool | ToolComputerTool | ToolComputerUsePreviewTool | ToolWebSearchTool | ToolMcpTool | ToolCodeInterpreterTool | ToolProgrammaticToolCallingParam | ToolImageGenTool | ToolLocalShellToolParam | ToolFunctionShellToolParam | ToolCustomToolParam | ToolToolSearchToolParam | ToolWebSearchPreviewTool | ToolApplyPatchToolParam;

export interface ToolUseFineTuningDataGenerationJobConfiguration extends DataGenerationJobConfiguration {
    type: "tool_use";
    max_samples: number;
}

export type ToolWebSearchPreviewTool = WebSearchPreviewTool;

export type ToolWebSearchTool = WebSearchTool;

export interface TraceEvaluationRuleAction extends EvaluationRuleAction {
    type: "traceEvaluation";
    evalId: string;
    source: TraceEvaluationSource;
    evaluation_level?: EvaluationLevel;
}

export type TraceEvaluationSource = TracesEvalRunDataSource | TraceSourceEvalRunDataSource | TracesPreviewEvalRunDataSource | TraceSourcePreviewEvalRunDataSource;

export interface TraceIdTraceSource extends TraceSource {
    type: "trace_id_source";
    trace_ids: string[];
}

export interface TracesDataGenerationJobConfiguration extends DataGenerationJobConfiguration {
    type: "traces";
    max_samples?: number;
    redact_private_content?: boolean;
    generate_test_case_rubric?: boolean;
}

export interface TracesDataGenerationJobSource extends DataGenerationJobSource {
    description?: string;
    type: "traces";
    agent_id?: string;
    agent_name?: string;
    agent_version?: string;
    start_time: Date;
    end_time?: Date;
    trace_ids?: string[];
}

export interface TracesEvalRunDataSource extends EvalRunDataSource {
    type: "azure_ai_traces";
    trace_ids?: string[];
    conversation_ids?: string[];
    agent_id?: string;
    agent_name?: string;
    lookback_hours?: number;
    end_time?: Date;
    max_traces?: number;
    ingestion_delay_seconds?: number;
}

export interface TracesEvaluatorGenerationJobSource extends EvaluatorGenerationJobSource {
    description?: string;
    type: "traces";
    agent_id?: string;
    agent_name?: string;
    agent_version?: string;
    start_time?: Date;
    end_time?: Date;
    trace_ids?: string[];
}

export interface TraceSource {
    type: TraceSourceType;
}

export interface TraceSourceEvalRunDataSource extends EvalRunDataSource {
    type: "azure_ai_trace_data_source";
    trace_source?: TraceSourceUnion;
}

export interface TraceSourcePreviewEvalRunDataSource extends EvalRunDataSource {
    type: "azure_ai_trace_data_source_preview";
    trace_source?: TraceSourceUnion;
}

export type TraceSourceType = "trace_id_source" | "conversation_id_source" | "agent_filter";

export type TraceSourceUnion = TraceIdTraceSource | ConversationIdTraceSource | AgentFilterTraceSource | TraceSource;

export interface TracesPreviewEvalRunDataSource extends EvalRunDataSource {
    type: "azure_ai_traces_preview";
    trace_ids?: string[];
    conversation_ids?: string[];
    agent_id?: string;
    agent_name?: string;
    lookback_hours?: number;
    end_time?: Date;
    max_traces?: number;
    ingestion_delay_seconds?: number;
}

export interface TranscriptionLanguage {
    code: string;
}

export interface TranscriptTextUsageDuration extends CreateTranscriptionResponseJsonUsage {
    type: "duration";
    seconds: number;
}

export interface TranscriptTextUsageTokens extends CreateTranscriptionResponseJsonUsage {
    type: "tokens";
    input_tokens: number;
    input_token_details?: TranscriptTextUsageTokensInputTokenDetails;
    output_tokens: number;
    total_tokens: number;
}

export interface TranscriptTextUsageTokensInputTokenDetails {
    text_tokens?: number;
    audio_tokens?: number;
}

export type TreatmentEffectType = "TooFewSamples" | "Inconclusive" | "Changed" | "Improved" | "Degraded";

export interface Trigger {
    type: TriggerType;
}

export type TriggerType = "Cron" | "Recurrence" | "OneTime";

export type TriggerUnion = CronTrigger | RecurrenceTrigger | OneTimeTrigger | Trigger;

export interface TwilioTelephonyBinding extends TelephonyBinding {
    provider: "twilio";
    phone_number: string;
}

export type TwilioTelephonyBindingCreate = Omit<TwilioTelephonyBinding, "id" | "incoming_call_url">;

export interface TwilioTelephonyBindingListItem extends TelephonyBindingListItem {
    provider: "twilio";
    phone_number: string;
}

export interface UnpublishFromMicrosoft365OptionalParams extends OperationOptions {
}

export interface UpdateModelVersionRequest {
    description?: string;
    tags?: Record<string, string>;
}

export interface UpdateTelephonyBindingRequest {
    label?: string;
    connection_name?: string;
    phone_number?: string;
    allowed_calling_numbers?: string[];
}

export interface UpdateToolboxRequest {
    name: string;
    default_version: string;
}

export type UserConversationSimulationAudioEffect = "street_traffic" | "crowd_chatter" | "background_tv" | "metro_station" | "telephonic_voice";

export interface UserConversationSimulationAudioEffectsConfiguration {
    effects?: UserConversationSimulationAudioEffect[];
    volume_percentage?: number;
}

export interface UserConversationSimulationConfiguration {
    simulator_type?: UserConversationSimulationSimulatorType;
    max_num_turns?: number;
    conversation_repetitions?: number;
    desired_num_turns?: number;
    audio_effects?: UserConversationSimulationAudioEffectsConfiguration;
    user_behavior?: UserConversationSimulationUserBehaviorConfiguration;
}

export interface UserConversationSimulationDefaultConfiguration {
    simulator_type?: UserConversationSimulationSimulatorType;
    max_num_turns?: number;
    conversation_repetitions?: number;
    desired_num_turns?: number;
    audio_effects?: UserConversationSimulationAudioEffectsConfiguration;
    user_behavior?: UserConversationSimulationUserBehaviorConfiguration;
    enable_conversation_dataset_generation?: boolean;
    output_conversation_dataset_name?: string;
}

export interface UserConversationSimulationDefaultInterruptionConfiguration extends UserConversationSimulationInterruptionConfiguration {
    type: "default";
}

export interface UserConversationSimulationEvalRunDataSource extends EvalRunDataSource {
    type: "azure_ai_user_conversation_simulation";
    source: UserConversationSimulationSource;
    target: EvaluationTargetUnion;
    model_configuration: EvaluationModelConfiguration;
    default_simulation_configuration?: UserConversationSimulationDefaultConfiguration;
    data_mapping?: Record<string, string>;
}

export interface UserConversationSimulationInlineTestCasesSource {
    type: "inline_user_conversation_simulation";
    test_cases: UserConversationSimulationTestCase[];
}

export interface UserConversationSimulationInterruptionConfiguration {
    type: string;
}

export type UserConversationSimulationInterruptionConfigurationUnion = UserConversationSimulationDefaultInterruptionConfiguration | UserConversationSimulationInterruptionConfiguration;

export interface UserConversationSimulationPreviewEvalRunDataSource extends EvalRunDataSource {
    type: "azure_ai_user_conversation_simulation_preview";
    source: UserConversationSimulationSource;
    target: EvaluationTargetUnion;
    model_configuration: EvaluationModelConfiguration;
    default_simulation_configuration?: UserConversationSimulationDefaultConfiguration;
    data_mapping?: Record<string, string>;
}

export type UserConversationSimulationSimulatorType = "default" | "adversarial";

export type UserConversationSimulationSource = EvalJsonlFileContentSource | EvalJsonlFileIdSource | UserConversationSimulationInlineTestCasesSource;

export interface UserConversationSimulationTestCase {
    test_case_id?: string;
    test_case_category?: string;
    test_case_description?: string;
    simulation_configuration?: UserConversationSimulationConfiguration;
}

export interface UserConversationSimulationUserBehaviorConfiguration {
    interruption?: UserConversationSimulationInterruptionConfigurationUnion;
}

export interface UserEvaluatorDiagnosticActor extends EvaluatorDiagnosticActor {
    type: "user";
}

export interface UserProfileMemoryItem extends MemoryItem {
    kind: "user_profile";
}

export interface VersionCreatedDiagnosticChange extends EvaluatorDiagnostic {
    actor: EvaluatorDiagnosticActorUnion;
    type: "version_created";
    prior_version?: string;
    generation_job_id?: string;
}

export interface VersionIndicator {
    type: VersionIndicatorType;
}

export type VersionIndicatorType = "version_ref";

export type VersionIndicatorUnion = VersionRefIndicator | VersionIndicator;

export interface VersionRefIndicator extends VersionIndicator {
    type: "version_ref";
    agent_version: string;
}

export interface VersionSelectionRule {
    type: VersionSelectionRuleType;
    agent_version: string;
}

export type VersionSelectionRuleType = "FixedRatio";

export type VersionSelectionRuleUnion = FixedRatioVersionSelectionRule | VersionSelectionRule;

export interface VersionSelector {
    version_selection_rules: VersionSelectionRuleUnion[];
}

export interface VoiceAgentAnimationConfig {
    model_name?: string;
    outputs?: VoiceAgentAnimationOutputType[];
}

export type VoiceAgentAnimationOutputType = "blendshapes" | "viseme_id";

export interface VoiceAgentAudioConfig {
    input?: VoiceAgentAudioInputConfig;
    output?: VoiceAgentAudioOutputConfig;
}

export interface VoiceAgentAudioInputConfig {
    format?: RealtimeAudioFormatsUnion;
    noise_reduction?: VoiceAgentNoiseReduction;
    turn_detection?: VoiceAgentTurnDetectionConfigUnion | null;
    echo_cancellation?: VoiceAgentEchoCancellation;
    transcription?: VoiceAgentInputTranscription;
}

export interface VoiceAgentAudioOutputConfig extends VoiceAgentVoiceConfig {
    format?: RealtimeAudioFormatsUnion;
    output_audio_timestamp_types?: VoiceAgentAudioTimestampType[];
}

export type VoiceAgentAudioTimestampType = "word";

export class VoiceAgentAuthenticationError extends VoiceAgentRealtimeError {
    constructor(message: string, options?: {
        cause?: unknown;
    });
}

export interface VoiceAgentAvatarConfig {
    type: VoiceAgentAvatarType;
    character: string;
    style?: string;
    customized?: boolean;
    output_protocol?: VoiceAgentAvatarOutputProtocol;
    model?: string;
    video?: VoiceAgentAvatarVideoParams;
    scene?: VoiceAgentAvatarScene;
    output_audit_audio?: boolean;
}

export interface VoiceAgentAvatarIceServer {
    urls: string[];
    username?: string;
    credential?: string;
}

export type VoiceAgentAvatarOutputProtocol = "webrtc" | "websocket";

export interface VoiceAgentAvatarScene {
    zoom?: number;
    position_x?: number;
    position_y?: number;
    rotation_x?: number;
    rotation_y?: number;
    rotation_z?: number;
    amplitude?: number;
}

export type VoiceAgentAvatarType = "video_avatar" | "photo_avatar";

export interface VoiceAgentAvatarVideoBackground {
    image_url?: string;
    color?: string;
}

export interface VoiceAgentAvatarVideoCrop {
    bottom_right: number[];
    top_left: number[];
}

export interface VoiceAgentAvatarVideoParams {
    bitrate?: number;
    crop?: VoiceAgentAvatarVideoCrop;
    resolution?: VoiceAgentAvatarVideoResolution;
    background?: VoiceAgentAvatarVideoBackground;
    gop_size?: number;
}

export interface VoiceAgentAvatarVideoResolution {
    width: number;
    height: number;
}

export interface VoiceAgentAzureSemanticVadEnTurnDetection extends VoiceAgentTurnDetectionConfig {
    type: "azure_semantic_vad_en";
    threshold?: number;
    prefix_padding_ms?: number;
    silence_duration_ms?: number;
    idle_timeout_ms?: number;
    end_of_utterance_detection?: VoiceAgentEndOfUtteranceDetection;
    speech_duration_ms?: number;
    remove_filler_words?: boolean;
    create_response?: boolean;
    interrupt_response?: boolean;
}

export interface VoiceAgentAzureSemanticVadMultilingualTurnDetection extends VoiceAgentTurnDetectionConfig {
    type: "azure_semantic_vad_multilingual";
    threshold?: number;
    prefix_padding_ms?: number;
    silence_duration_ms?: number;
    idle_timeout_ms?: number;
    end_of_utterance_detection?: VoiceAgentEndOfUtteranceDetection;
    speech_duration_ms?: number;
    remove_filler_words?: boolean;
    create_response?: boolean;
    interrupt_response?: boolean;
    languages?: string[];
}

export interface VoiceAgentAzureSemanticVadTurnDetection extends VoiceAgentTurnDetectionConfig {
    type: "azure_semantic_vad";
    threshold?: number;
    prefix_padding_ms?: number;
    silence_duration_ms?: number;
    idle_timeout_ms?: number;
    end_of_utterance_detection?: VoiceAgentEndOfUtteranceDetection;
    speech_duration_ms?: number;
    remove_filler_words?: boolean;
    create_response?: boolean;
    interrupt_response?: boolean;
    languages?: string[];
}

export interface VoiceAgentBaseDefinition extends AgentDefinition {
    kind: "voice";
    sub_protocol?: VoiceAgentSubProtocol;
    instructions?: string;
    structured_inputs?: Record<string, StructuredInputDefinition>;
    store?: boolean;
}

export type VoiceAgentBaseDefinitionUnion = VoiceAgentDefinition | VoiceAgentLiveDefinition | VoiceAgentBaseDefinition;

export interface VoiceAgentCancelResponseOptions extends VoiceAgentEventOptions {
    responseId?: string;
}

export type VoiceAgentClientEvent = RealtimeClientEventConversationItemCreate | RealtimeClientEventConversationItemDelete | RealtimeClientEventConversationItemRetrieve | RealtimeClientEventConversationItemTruncate | RealtimeClientEventInputAudioBufferAppend | RealtimeClientEventInputAudioBufferClear | RealtimeClientEventOutputAudioBufferClear | RealtimeClientEventInputAudioBufferCommit | RealtimeClientEventResponseCancel | RealtimeClientEventResponseCreate | VoiceAgentClientEventSessionUpdate | VoiceAgentClientEventSessionAvatarConnect | VoiceAgentClientEventRtcCallSdpCreate;

export interface VoiceAgentClientEventRtcCallSdpCreate extends RealtimeClientEvent {
    type: "rtc.call.sdp.create";
    event_id?: string;
    sdp_offer: string;
    session?: VoiceAgentSessionUpdateConfig;
}

export interface VoiceAgentClientEventSessionAvatarConnect extends RealtimeClientEvent {
    type: "session.avatar.connect";
    event_id?: string;
    client_sdp: string;
}

export interface VoiceAgentClientEventSessionUpdate {
    event_id?: string;
    type: "session.update";
    session: VoiceAgentSessionUpdate;
}

export type VoiceAgentClientEventTypeExtension = "session.avatar.connect" | "rtc.call.sdp.create";

export interface VoiceAgentCloseResult {
    code: number;
    reason: string;
    wasClean: boolean;
    error?: Error;
}

export interface VoiceAgentCollectDtmfStartArguments {
    secret: boolean;
    output_variable_name?: string;
    timeout_seconds?: number;
    completion_mode: VoiceAgentDtmfCompletionMode;
    first_digit_timeout_seconds?: number;
}

export interface VoiceAgentCollectDtmfSystemTool extends VoiceAgentSystemTool {
    name: "collect_dtmf";
}

export interface VoiceAgentCollectionStartArguments {
    secret: boolean;
    output_variable_name?: string;
    timeout_seconds?: number;
}

export interface VoiceAgentCollectSmsStartArguments {
    secret: boolean;
    output_variable_name?: string;
    timeout_seconds?: number;
    from_phone_number: string;
}

export interface VoiceAgentCollectSmsSystemTool extends VoiceAgentSystemTool {
    name: "collect_sms";
}

export interface VoiceAgentConnection extends AsyncIterable<VoiceAgentRealtimeEvent> {
    readonly state: VoiceAgentConnectionState;
    readonly closed: Promise<VoiceAgentCloseResult>;
    sendEvent(event: VoiceAgentClientEvent, options?: VoiceAgentSendOptions): Promise<void>;
    configureSession(session: VoiceAgentSessionUpdateConfig, options?: VoiceAgentSessionUpdateOptions): Promise<void>;
    sendText(text: string, options?: VoiceAgentSendTextOptions): Promise<void>;
    sendAudio(audio: Uint8Array | ArrayBuffer, options?: VoiceAgentEventOptions): Promise<void>;
    commitAudio(options?: VoiceAgentEventOptions): Promise<void>;
    clearInputAudio(options?: VoiceAgentEventOptions): Promise<void>;
    clearOutputAudio(options?: VoiceAgentEventOptions): Promise<void>;
    sendToolOutput(callId: string, output: string, options?: VoiceAgentSendToolOutputOptions): Promise<void>;
    requestResponse(options?: VoiceAgentResponseOptions): Promise<void>;
    cancelResponse(options?: VoiceAgentCancelResponseOptions): Promise<void>;
    close(code?: number, reason?: string): Promise<void>;
    dispose(): Promise<void>;
}

export class VoiceAgentConnectionError extends VoiceAgentRealtimeError {
    readonly closeCode?: number;
    constructor(message: string, code: Extract<VoiceAgentRealtimeErrorCode, "connectionFailed" | "connectionClosed" | "invalidState" | "operationCancelled" | "sendFailed">, options?: {
        cause?: unknown;
        closeCode?: number;
    });
}

export type VoiceAgentConnectionState = (typeof KnownVoiceAgentConnectionState)[keyof typeof KnownVoiceAgentConnectionState];

export type VoiceAgentConnectionStateChangedHandler = (state: VoiceAgentConnectionState, previousState: VoiceAgentConnectionState) => void;

export type VoiceAgentConversationItemTypeExtension = "system_tool";

export interface VoiceAgentDefinition extends VoiceAgentBaseDefinition {
    sub_protocol?: "realtime";
    model_type?: VoiceModelType;
    model?: string;
    conversation_engine?: VoiceConversationEngineUnion;
    greeting?: VoiceAgentGreetingConfigUnion;
    audio?: VoiceAgentAudioConfig;
    soundscape?: VoiceAgentSoundscapeConfig;
    output_modalities?: VoiceOutputModality[];
    max_output_tokens?: VoiceAgentMaxOutputTokens;
    include?: VoiceAgentSessionIncludeOption[];
    interim_response?: VoiceAgentInterimResponseConfigUnion;
    avatar?: VoiceAgentAvatarConfig;
    tools?: VoiceAgentToolUnion[];
    tool_choice?: VoiceAgentToolChoice;
    parallel_tool_calls?: boolean;
    subagent_config?: VoiceAgentSubagentConfigUnion;
    post_call?: VoiceAgentPostCallConfig;
}

export interface VoiceAgentDelegateSubagentConfig extends VoiceAgentSubagentConfig {
    subagentType: "delegate";
    subagents: VoiceAgentSubagent[];
}

export interface VoiceAgentDigitRecognitionSystemTool extends VoiceAgentSystemTool {
    name: "digit_recognition";
}

export type VoiceAgentDtmfCompletionMode = VoiceAgentDtmfFixedLengthCompletionMode | VoiceAgentDtmfTerminatorCompletionMode | VoiceAgentDtmfInterDigitSilenceCompletionMode;

export interface VoiceAgentDtmfFixedLengthCompletionMode {
    inter_digit_timeout_seconds?: number;
    type: "fixed_length";
    length?: number;
}

export interface VoiceAgentDtmfInterDigitSilenceCompletionMode {
    inter_digit_timeout_seconds?: number;
    type: "inter_digit_silence";
}

export type VoiceAgentDtmfTerminator = "#" | "*";

export interface VoiceAgentDtmfTerminatorCompletionMode {
    inter_digit_timeout_seconds?: number;
    type: "terminator";
    terminator: VoiceAgentDtmfTerminator;
}

export interface VoiceAgentEchoCancellation {
    type: "server_echo_cancellation";
    reference_source?: VoiceAgentEchoCancellationReferenceSource;
    channels?: number;
}

export type VoiceAgentEchoCancellationReferenceSource = "server" | "client";

export interface VoiceAgentEndConversationSystemTool extends VoiceAgentSystemTool {
    name: "end_conversation";
}

export interface VoiceAgentEndOfUtteranceDetection {
    model: VoiceAgentEndOfUtteranceDetectionModel;
    threshold_level?: VoiceAgentEndOfUtteranceThresholdLevel;
    timeout_ms?: number;
}

export type VoiceAgentEndOfUtteranceDetectionModel = "semantic_detection_v1" | "semantic_detection_v1_en" | "semantic_detection_v1_multilingual" | "smart_end_of_turn_detection";

export type VoiceAgentEndOfUtteranceThresholdLevel = "low" | "medium" | "high" | "default";

export interface VoiceAgentEventGridPostCallDestination extends VoiceAgentPostCallDestination {
    type: "event_grid";
    connection_name: string;
}

export interface VoiceAgentEventOptions extends VoiceAgentSendOptions {
    eventId?: string;
}

export interface VoiceAgentFunctionTool extends VoiceAgentTool {
    description?: string;
    parameters?: RealtimeFunctionToolParameters;
    type: "function";
    name: string;
}

export interface VoiceAgentGreetingConfig {
    type: VoiceAgentGreetingMode;
}

export type VoiceAgentGreetingConfigUnion = VoiceAgentTemplateGreetingConfig | VoiceAgentLlmGeneratedGreetingConfig | VoiceAgentGreetingConfig;

export type VoiceAgentGreetingMode = "template" | "llm_generated";

export type VoiceAgentHandoffAbortReason = "user_interruption" | "error";

export interface VoiceAgentHandoffCondition {
    id: string;
    target: string;
    condition: string;
    cancel_on_interruption?: boolean;
    delay_ms?: number;
    transfer_message?: string;
    target_response?: VoiceAgentHandoffTargetResponse;
}

export interface VoiceAgentHandoffEdgeState {
    id: string;
    source: string;
    target: string;
    cancel_on_interruption?: boolean;
    delay_ms?: number;
    transfer_message?: string;
    target_response?: VoiceAgentHandoffTargetResponse;
}

export type VoiceAgentHandoffMaxOutputTokens = number | "inf";

export interface VoiceAgentHandoffNodeState {
    id: string;
    display_description: string;
    implicit?: boolean;
}

export type VoiceAgentHandoffPipelineFamily = "cascaded" | "realtime";

export interface VoiceAgentHandoffPolicy {
    max_transfers?: number;
    max_attempts?: number;
}

export type VoiceAgentHandoffReasoningEffort = "none" | "minimal" | "low" | "medium" | "high" | "xhigh";

export interface VoiceAgentHandoffState {
    pipeline_family: VoiceAgentHandoffPipelineFamily;
    active_node_id: string;
    node_generation: number;
    transfer_count: number;
    attempt_count: number;
    available_edge_ids: string[];
    transfer_tool: VoiceAgentFunctionTool | null;
    nodes: VoiceAgentHandoffNodeState[];
    edges: VoiceAgentHandoffEdgeState[];
}

export type VoiceAgentHandoffTargetResponse = "auto" | "none";

export interface VoiceAgentHandoffVoiceAdaptation {
    type: "auto";
}

export interface VoiceAgentInlineSubagentConfig extends VoiceAgentSubagentConfig {
    subagentType: "inline";
    subagents: InlineVoiceSubagent[];
    handoff_policy?: VoiceAgentHandoffPolicy;
}

export type VoiceAgentInputCollectionChannel = "sms" | "dtmf";

export type VoiceAgentInputCollectionStatus = "accepted" | "listening" | "completed" | "expired" | "cancelled" | "failed" | "busy" | "invalid_input" | "invalid_arguments" | "stale_collection" | "unsupported_channel" | "dispatch_failed" | "provider_accepted" | "transfer_not_answered" | "provider_failed_or_unsupported" | "provider_result_uncertain" | "provider_not_executed";

export interface VoiceAgentInputTranscription {
    language?: string;
    prompt?: string;
    delay?: "minimal" | "low" | "medium" | "high" | "xhigh";
    model: VoiceAgentInputTranscriptionModel;
    custom_speech?: Record<string, string>;
    phrase_list?: string[];
    languages?: string[];
    keywords?: string[];
    profanity_filter?: VoiceAgentProfanityFilterMode;
}

export type VoiceAgentInputTranscriptionModel = "whisper-1" | "gpt-realtime-whisper" | "gpt-4o-transcribe" | "gpt-4o-mini-transcribe" | "gpt-4o-transcribe-diarize" | "gpt-transcribe" | "gpt-live-transcribe" | "mai-transcribe" | "azure-speech" | "azure-speech-streaming";

export interface VoiceAgentInterimResponseConfig {
    type: VoiceAgentInterimResponseType;
    triggers?: VoiceAgentInterimResponseTrigger[];
    latency_threshold_ms?: number;
}

export type VoiceAgentInterimResponseConfigUnion = VoiceAgentStaticInterimResponseConfig | VoiceAgentLlmInterimResponseConfig | VoiceAgentInterimResponseConfig;

export type VoiceAgentInterimResponseTrigger = "latency" | "tool";

export type VoiceAgentInterimResponseType = "static_interim_response" | "llm_interim_response";

export interface VoiceAgentLanguageDetectionArguments {
    language: string;
    reason: string;
}

export interface VoiceAgentLanguageDetectionSystemTool extends VoiceAgentSystemTool {
    name: "language_detection";
}

export interface VoiceAgentLiveAppendOptions extends VoiceAgentEventOptions {
    delegationId?: string | null;
}

export class VoiceAgentLiveClient {
    constructor(endpoint: string, credential: TokenCredential, options?: VoiceAgentLiveClientOptions);
    connect(agentName: string, options?: VoiceAgentLiveClientConnectOptions): Promise<VoiceAgentLiveConnection>;
}

export interface VoiceAgentLiveClientConnectOptions extends Omit<VoiceAgentRealtimeClientConnectOptions, "transport" | "agentSessionId" | "foundryFeatures"> {
    sessionTimeoutInMs?: number;
    onEvent?: (event: VoiceAgentLiveEvent) => void;
}

export interface VoiceAgentLiveClientDelegation extends VoiceAgentLiveDelegation {
    acknowledgement_delay_ms?: number;
    type: "client";
}

export interface VoiceAgentLiveClientDelegationConversationItem extends VoiceAgentLiveDelegationConversationItem {
    target: "client";
    commentary?: string;
    thinking?: string;
}

export type VoiceAgentLiveClientEvent = {
    [K in Exclude<LiveClientEventType, "session.start">]: K extends "decision.item.create" ? Omit<Extract<LiveClientEventUnion, {
        type: K;
    }>, "item"> & {
        item: VoiceAgentLiveDecisionItem;
    } : Extract<LiveClientEventUnion, {
        type: K;
    }>;
}[Exclude<LiveClientEventType, "session.start">];

export interface VoiceAgentLiveClientOptions extends VoiceAgentRealtimeClientOptions {
    sessionTimeoutInMs?: number;
    closeTimeoutInMs?: number;
}

export interface VoiceAgentLiveCloseResult extends VoiceAgentCloseResult {
    sessionClosed?: LiveServerEventLiveSessionClosed;
}

export interface VoiceAgentLiveConnection extends AsyncIterable<VoiceAgentLiveEvent> {
    readonly state: VoiceAgentConnectionState;
    readonly session: VoiceAgentLiveSessionResource;
    readonly sessionStarted: LiveServerEventLiveSessionStarted;
    readonly closed: Promise<VoiceAgentLiveCloseResult>;
    send(event: VoiceAgentLiveClientEvent, options?: VoiceAgentSendOptions): Promise<void>;
    sendEvent(event: VoiceAgentLiveClientEvent, options?: VoiceAgentSendOptions): Promise<void>;
    on<K extends VoiceAgentLiveEvent["type"]>(type: K, handler: VoiceAgentLiveEventHandler<K>): this;
    off<K extends VoiceAgentLiveEvent["type"]>(type: K, handler: VoiceAgentLiveEventHandler<K>): this;
    once<K extends VoiceAgentLiveEvent["type"]>(type: K, handler: VoiceAgentLiveEventHandler<K>): this;
    configureSession(session: LiveSessionUpdateParams, options?: VoiceAgentEventOptions): Promise<void>;
    sendAudio(audio: Uint8Array | ArrayBuffer, options?: VoiceAgentEventOptions): Promise<void>;
    muteInputAudio(options?: VoiceAgentEventOptions): Promise<void>;
    unmuteInputAudio(options?: VoiceAgentEventOptions): Promise<void>;
    appendInstructions(content: string, options?: VoiceAgentLiveAppendOptions): Promise<void>;
    appendThinking(content: string, options?: VoiceAgentLiveAppendOptions): Promise<void>;
    appendCommentary(content: string, options?: VoiceAgentLiveAppendOptions): Promise<void>;
    sendResponseItem(item: Record<string, unknown>, options?: VoiceAgentEventOptions): Promise<void>;
    sendToolOutput(callId: string, output: string, options?: VoiceAgentSendToolOutputOptions): Promise<void>;
    requestResponse(options?: VoiceAgentEventOptions): Promise<void>;
    close(code?: number, reason?: string): Promise<void>;
    dispose(): Promise<void>;
}

export interface VoiceAgentLiveConversation {
    id: string;
    object: "voice.conversation";
    status: VoiceConversationStatus;
    created_at: Date;
    completed_at?: Date;
    metadata?: Record<string, string>;
    last_error?: ErrorModel;
    usage?: LiveSessionUsage;
}

export interface VoiceAgentLiveConversationItem {
    type: VoiceAgentLiveConversationItemType;
    id: string;
}

export type VoiceAgentLiveConversationItemType = "input" | "output" | "delegation";

export type VoiceAgentLiveConversationItemUnion = VoiceAgentLiveInputConversationItem | VoiceAgentLiveOutputConversationItem | VoiceAgentLiveDelegationConversationItemUnion | VoiceAgentLiveConversationItem;

export type VoiceAgentLiveDecisionItem = VoiceAgentLiveDecisionMessage | Extract<LiveDecisionInputItemParamUnion, {
    type: Exclude<LiveDecisionInputItemParamUnion["type"], "message">;
}>;

export interface VoiceAgentLiveDecisionMessage {
    type: "message";
    id?: string;
    role: "user";
    content: string | Record<string, unknown>[];
}

export type VoiceAgentLiveDecisionStoredItem = (VoiceAgentLiveDecisionMessage & {
    id: string;
}) | Extract<LiveDecisionStoredInputItemParamUnion, {
    type: Exclude<LiveDecisionStoredInputItemParamUnion["type"], "message">;
}>;

export interface VoiceAgentLiveDefinition extends VoiceAgentBaseDefinition {
    sub_protocol: "live";
    model_type: "self_deployed";
    model: string;
    greeting?: VoiceAgentTemplateGreetingConfig;
    audio?: LiveInitialSessionAudioParam;
    delegation?: VoiceAgentLiveDelegationUnion;
}

export interface VoiceAgentLiveDelegation {
    type: VoiceAgentLiveDelegationType;
}

export interface VoiceAgentLiveDelegationConversationItem extends VoiceAgentLiveConversationItem {
    response_id?: string;
    type: "delegation";
    target: VoiceAgentLiveDelegationTarget;
    created_at: Date;
}

export type VoiceAgentLiveDelegationConversationItemUnion = VoiceAgentLiveClientDelegationConversationItem | VoiceAgentLiveResponsesDelegationConversationItem | VoiceAgentLiveFoundryManagedAgentDelegationItem | VoiceAgentLiveDelegationConversationItem;

export interface VoiceAgentLiveDelegationItem {
    id: string;
    type: "delegation";
    response_id?: string;
    target: VoiceAgentLiveDelegationTarget;
}

export interface VoiceAgentLiveDelegationResultItem {
    commentary?: string;
    thinking?: string;
}

export type VoiceAgentLiveDelegationStatus = "in_progress" | "completed" | "failed" | "incomplete" | "cancelled";

export type VoiceAgentLiveDelegationTarget = "responses" | "client" | "foundry_managed_agent";

export type VoiceAgentLiveDelegationType = "client" | "responses" | "foundry_managed_agent";

export type VoiceAgentLiveDelegationUnion = VoiceAgentLiveClientDelegation | VoiceAgentLiveResponsesDelegation | VoiceAgentLiveManagedAgentDelegation | VoiceAgentLiveDelegation;

export type VoiceAgentLiveEvent = {
    [K in LiveServerEventType]: K extends "decision.item.created" ? Omit<Extract<LiveServerEventUnion, {
        type: K;
    }>, "item"> & {
        item: VoiceAgentLiveDecisionStoredItem;
    } : Extract<LiveServerEventUnion, {
        type: K;
    }>;
}[LiveServerEventType] | VoiceAgentUnknownEvent;

export type VoiceAgentLiveEventHandler<K extends VoiceAgentLiveEvent["type"]> = (event: Extract<VoiceAgentLiveEvent, {
    type: K;
}>) => void;

export interface VoiceAgentLiveFoundryManagedAgentDelegationItem extends VoiceAgentLiveDelegationConversationItem {
    target: "foundry_managed_agent";
    agent_name: string;
    agent_version: string;
    offset_ms: number;
    backend_conversation_id?: string;
    output: VoiceAgentLiveDelegationResultItem[];
    delegation_context?: string;
    status: VoiceAgentLiveDelegationStatus;
}

export interface VoiceAgentLiveInputConversationItem extends VoiceAgentLiveConversationItem {
    type: "input";
    transcription?: string;
    audio?: VoiceAudioItem;
}

export interface VoiceAgentLiveManagedAgentDelegation extends VoiceAgentLiveDelegation {
    type: "foundry_managed_agent";
    agent_name: string;
    agent_version?: string;
}

export interface VoiceAgentLiveOutputConversationItem extends VoiceAgentLiveConversationItem {
    type: "output";
    transcription?: string;
    audio?: VoiceAudioItem;
}

export interface VoiceAgentLiveResponsesDelegation extends VoiceAgentLiveDelegation {
    acknowledgement_delay_ms?: number;
    responses: LiveResponsesDelegationSettingsInputParam;
    type: "responses";
}

export interface VoiceAgentLiveResponsesDelegationConversationItem extends VoiceAgentLiveDelegationConversationItem {
    target: "responses";
    output?: string;
}

export interface VoiceAgentLiveSessionResource {
    model: ModelIdsLive;
    instructions?: string;
    input?: LiveInitialItemUnion[];
    audio?: LiveInitialSessionAudioParam;
    triggers?: LiveDecisionTriggerInputParam[];
    store?: boolean;
    client?: LiveClientConfigParam;
    id: string;
    expires_at: number;
    status: "active";
    delegation?: VoiceAgentLiveDelegationUnion;
}

export interface VoiceAgentLlmGeneratedGreetingConfig extends VoiceAgentGreetingConfig {
    type: "llm_generated";
    prompt: string;
    tool_choice?: VoiceAgentToolChoice;
}

export interface VoiceAgentLlmInterimResponseConfig extends VoiceAgentInterimResponseConfig {
    type: "llm_interim_response";
    model?: string;
    instructions?: string;
    max_completion_tokens?: number;
}

export type VoiceAgentMaxOutputTokens = number | "inf";

export interface VoiceAgentMcpTool extends VoiceAgentTool {
    server_label: string;
    server_url?: string;
    authorization?: string;
    server_description?: string;
    headers?: Record<string, string>;
    allowed_tools?: string[] | MCPToolFilter;
    allowed_callers?: CallableToolAllowedCaller[];
    require_approval?: MCPToolRequireApproval | "always" | "never";
    defer_loading?: boolean;
    project_connection_id?: string;
    tool_configs?: Record<string, ToolConfig>;
    type: "mcp";
    response_scheduling?: VoiceAgentToolResponseScheduling;
}

export interface VoiceAgentNoiseReduction {
    type: VoiceAgentNoiseReductionType;
}

export type VoiceAgentNoiseReductionType = "near_field" | "far_field" | "azure_deep_noise_suppression" | "azure_deep_noise_suppression_headset" | "azure_personal_noise_suppression";

export interface VoiceAgentPostCallConfig {
    destinations: VoiceAgentPostCallDestinationUnion[];
    include?: VoiceAgentPostCallIncludeOption[];
}

export interface VoiceAgentPostCallDestination {
    type: VoiceAgentPostCallDestinationType;
}

export type VoiceAgentPostCallDestinationType = "event_grid" | "routine";

export type VoiceAgentPostCallDestinationUnion = VoiceAgentEventGridPostCallDestination | VoiceAgentRoutinePostCallDestination | VoiceAgentPostCallDestination;

export type VoiceAgentPostCallIncludeOption = "audio";

export type VoiceAgentProfanityFilterMode = "masked" | "unfiltered" | "removed";

export class VoiceAgentProtocolError extends VoiceAgentRealtimeError {
    constructor(message: string, options?: {
        cause?: unknown;
    });
}

export class VoiceAgentRealtimeClient {
    constructor(endpoint: string, credential: TokenCredential, options?: VoiceAgentRealtimeClientOptions);
    connect(agentName: string, options?: VoiceAgentRealtimeClientConnectOptions): Promise<VoiceAgentConnection>;
}

export interface VoiceAgentRealtimeClientConnectOptions extends OperationOptions {
    agentSessionId?: string;
    store?: boolean;
    agentVersionOverride?: string;
    foundryFeatures?: "VoiceAgents=V1Preview";
    transport?: VoiceAgentTransport;
    structuredInputs?: Record<string, unknown>;
    query?: Readonly<Record<string, string | number | boolean | undefined>>;
    connectionTimeoutInMs?: number;
    abortSignal?: AbortSignalLike;
    onConnectionStateChange?: VoiceAgentConnectionStateChangedHandler;
}

export interface VoiceAgentRealtimeClientOptions {
    credentialScopes?: string | string[];
    connectionTimeoutInMs?: number;
    apiVersion?: string;
    userAgentPrefix?: string;
    webSocketFactory?: VoiceAgentWebSocketFactory;
}

export class VoiceAgentRealtimeError extends Error {
    readonly code: VoiceAgentRealtimeErrorCode;
    readonly cause?: unknown;
    constructor(message: string, code: VoiceAgentRealtimeErrorCode, options?: {
        cause?: unknown;
    });
}

export type VoiceAgentRealtimeErrorCode = "authenticationFailed" | "connectionFailed" | "connectionClosed" | "invalidState" | "operationCancelled" | "protocolError" | "sendFailed";

export type VoiceAgentRealtimeEvent = VoiceAgentServerEvent | VoiceAgentUnknownEvent;

export interface VoiceAgentRealtimeResponse {
    id?: string;
    object?: "realtime.response";
    status?: "completed" | "cancelled" | "failed" | "incomplete" | "in_progress";
    status_details?: RealtimeResponseStatusDetails;
    output?: RealtimeConversationItemUnion[];
    metadata?: Metadata;
    usage?: RealtimeResponseUsage;
    conversation_id?: string;
    output_modalities?: ("text" | "audio")[];
    max_output_tokens?: number | "inf";
    audio?: VoiceResponseAudio;
}

export interface VoiceAgentResponseCreateParams {
    instructions?: string;
    tools?: (RealtimeFunctionTool | MCPTool)[];
    tool_choice?: ToolChoiceOptions | ToolChoiceFunction | ToolChoiceMCP;
    parallel_tool_calls?: boolean;
    reasoning?: RealtimeReasoning;
    max_output_tokens?: number | "inf";
    conversation?: "auto" | "none";
    metadata?: Metadata;
    input?: RealtimeResponseInputItem[];
    output_modalities?: VoiceOutputModality[];
    audio?: PickPropertiesVoiceAgentAudioConfig;
    pre_generated_assistant_message?: RealtimeConversationItemUnion;
    interim_response?: VoiceAgentInterimResponseConfigUnion;
}

export interface VoiceAgentResponseOptions extends VoiceAgentEventOptions {
    response?: VoiceAgentResponseCreateParams;
}

export interface VoiceAgentRoutinePostCallDestination extends VoiceAgentPostCallDestination {
    type: "routine";
    name: string;
}

export interface VoiceAgentRtcCallErrorDetails {
    type: VoiceAgentRtcCallErrorType;
    code?: string;
    message: string;
}

export type VoiceAgentRtcCallErrorType = "invalid_request_error" | "server_error";

export interface VoiceAgentsConversationsDeleteOptionalParams extends OperationOptions {
}

export interface VoiceAgentsConversationsDownloadAudioItemOptionalParams extends OperationOptions {
}

export type VoiceAgentsConversationsDownloadAudioItemResponse = {
    blobBody?: Promise<Blob>;
    readableStreamBody?: NodeReadableStream;
};

export interface VoiceAgentsConversationsDownloadAudioOptionalParams extends OperationOptions {
}

export type VoiceAgentsConversationsDownloadAudioResponse = {
    blobBody?: Promise<Blob>;
    readableStreamBody?: NodeReadableStream;
};

export interface VoiceAgentsConversationsDownloadGeneratedAudioItemOptionalParams extends OperationOptions {
}

export type VoiceAgentsConversationsDownloadGeneratedAudioItemResponse = {
    blobBody?: Promise<Blob>;
    readableStreamBody?: NodeReadableStream;
};

export interface VoiceAgentsConversationsGetAudioItemOptionalParams extends OperationOptions {
}

export interface VoiceAgentsConversationsGetAudioOptionalParams extends OperationOptions {
}

export interface VoiceAgentsConversationsGetGeneratedAudioItemOptionalParams extends OperationOptions {
}

export interface VoiceAgentsConversationsGetItemOptionalParams extends OperationOptions {
}

export interface VoiceAgentsConversationsGetOptionalParams extends OperationOptions {
}

export interface VoiceAgentsConversationsGetResponseOptionalParams extends OperationOptions {
}

export interface VoiceAgentsConversationsListItemsOptionalParams extends OperationOptions {
    limit?: number;
    order?: PageOrder;
    after?: string;
    before?: string;
}

export interface VoiceAgentsConversationsListOptionalParams extends OperationOptions {
    limit?: number;
    order?: PageOrder;
    after?: string;
    before?: string;
}

export interface VoiceAgentsConversationsListResponseItemsOptionalParams extends OperationOptions {
    limit?: number;
    order?: PageOrder;
    after?: string;
    before?: string;
}

export interface VoiceAgentsConversationsListResponsesOptionalParams extends OperationOptions {
    limit?: number;
    order?: PageOrder;
    after?: string;
    before?: string;
}

export interface VoiceAgentsConversationsOperations {
    downloadAudio: (agentName: string, conversationId: string, options?: VoiceAgentsConversationsDownloadAudioOptionalParams) => Promise<VoiceAgentsConversationsDownloadAudioResponse>;
    getAudio: (agentName: string, conversationId: string, options?: VoiceAgentsConversationsGetAudioOptionalParams) => Promise<VoiceRecording>;
    downloadGeneratedAudioItem: (agentName: string, conversationId: string, itemId: string, options?: VoiceAgentsConversationsDownloadGeneratedAudioItemOptionalParams) => Promise<VoiceAgentsConversationsDownloadGeneratedAudioItemResponse>;
    getGeneratedAudioItem: (agentName: string, conversationId: string, itemId: string, options?: VoiceAgentsConversationsGetGeneratedAudioItemOptionalParams) => Promise<VoiceGeneratedAudioItem>;
    downloadAudioItem: (agentName: string, conversationId: string, itemId: string, options?: VoiceAgentsConversationsDownloadAudioItemOptionalParams) => Promise<VoiceAgentsConversationsDownloadAudioItemResponse>;
    getAudioItem: (agentName: string, conversationId: string, itemId: string, options?: VoiceAgentsConversationsGetAudioItemOptionalParams) => Promise<VoiceAudioItem>;
    getItem: (agentName: string, conversationId: string, itemId: string, options?: VoiceAgentsConversationsGetItemOptionalParams) => Promise<RealtimeConversationItemUnion>;
    listItems: (agentName: string, conversationId: string, options?: VoiceAgentsConversationsListItemsOptionalParams) => PagedAsyncIterableIterator<RealtimeConversationItemUnion>;
    listResponseItems: (agentName: string, conversationId: string, responseId: string, options?: VoiceAgentsConversationsListResponseItemsOptionalParams) => PagedAsyncIterableIterator<RealtimeConversationItemUnion>;
    getResponse: (agentName: string, conversationId: string, responseId: string, options?: VoiceAgentsConversationsGetResponseOptionalParams) => Promise<VoiceResponse>;
    listResponses: (agentName: string, conversationId: string, options?: VoiceAgentsConversationsListResponsesOptionalParams) => PagedAsyncIterableIterator<VoiceResponse>;
    delete: (agentName: string, conversationId: string, options?: VoiceAgentsConversationsDeleteOptionalParams) => Promise<void>;
    get: (agentName: string, conversationId: string, options?: VoiceAgentsConversationsGetOptionalParams) => Promise<VoiceConversation>;
    list: (agentName: string, options?: VoiceAgentsConversationsListOptionalParams) => PagedAsyncIterableIterator<VoiceConversation>;
}

export interface VoiceAgentSemanticVadTurnDetection extends VoiceAgentTurnDetectionConfig {
    eagerness?: "low" | "medium" | "high" | "auto";
    create_response?: boolean;
    interrupt_response?: boolean;
    type: "semantic_vad";
}

export interface VoiceAgentSendDtmfSystemTool extends VoiceAgentSystemTool {
    name: "send_dtmf";
}

export interface VoiceAgentSendItemOptions extends VoiceAgentEventOptions {
    createResponse?: boolean;
}

export interface VoiceAgentSendOptions extends OperationOptions {
}

export interface VoiceAgentSendSmsSystemTool extends VoiceAgentSystemTool {
    name: "send_sms";
}

export interface VoiceAgentSendTextOptions extends VoiceAgentSendItemOptions {
    previousItemId?: string;
}

export interface VoiceAgentSendToolOutputOptions extends VoiceAgentSendItemOptions {
}

export type VoiceAgentServerEvent = RealtimeServerEventConversationItemAdded | RealtimeServerEventConversationItemCreated | RealtimeServerEventConversationItemDeleted | RealtimeServerEventConversationItemDone | RealtimeServerEventConversationItemInputAudioTranscriptionCompleted | RealtimeServerEventConversationItemInputAudioTranscriptionDelta | RealtimeServerEventConversationItemInputAudioTranscriptionFailed | RealtimeServerEventConversationItemInputAudioTranscriptionSegment | RealtimeServerEventConversationItemRetrieved | RealtimeServerEventConversationItemTruncated | RealtimeServerEventInputAudioBufferCleared | RealtimeServerEventInputAudioBufferCommitted | RealtimeServerEventInputAudioBufferSpeechStarted | RealtimeServerEventInputAudioBufferSpeechStopped | RealtimeServerEventInputAudioBufferTimeoutTriggered | RealtimeServerEventMCPListToolsCompleted | RealtimeServerEventMCPListToolsFailed | RealtimeServerEventMCPListToolsInProgress | RealtimeServerEventOutputAudioBufferStarted | RealtimeServerEventOutputAudioBufferStopped | RealtimeServerEventOutputAudioBufferCleared | RealtimeServerEventRateLimitsUpdated | RealtimeServerEventResponseAudioDelta | RealtimeServerEventResponseAudioDone | RealtimeServerEventResponseAudioTranscriptDelta | RealtimeServerEventResponseAudioTranscriptDone | RealtimeServerEventResponseContentPartAdded | RealtimeServerEventResponseContentPartDone | RealtimeServerEventResponseCreated | RealtimeServerEventResponseDone | RealtimeServerEventResponseFunctionCallArgumentsDelta | RealtimeServerEventResponseFunctionCallArgumentsDone | VoiceAgentServerEventSystemToolArgumentsDelta | VoiceAgentServerEventSystemToolArgumentsDone | VoiceAgentServerEventInputCollectionStatus | RealtimeServerEventResponseMCPCallArgumentsDelta | RealtimeServerEventResponseMCPCallArgumentsDone | RealtimeServerEventResponseMCPCallCompleted | RealtimeServerEventResponseMCPCallFailed | RealtimeServerEventResponseMCPCallInProgress | RealtimeServerEventResponseOutputItemAdded | RealtimeServerEventResponseOutputItemDone | RealtimeServerEventResponseTextDelta | RealtimeServerEventResponseTextDone | RealtimeServerEventSessionCreated | VoiceAgentServerEventSessionSubagentStarted | VoiceAgentServerEventSessionSubagentCompleted | VoiceAgentServerEventSessionSubagentAborted | RealtimeServerEventSessionUpdated | RealtimeServerEventError | VoiceAgentServerEventWarning | VoiceAgentServerEventSessionAvatarConnecting | VoiceAgentServerEventRtcCallSdpCreated | VoiceAgentServerEventRtcCallError | VoiceAgentServerEventSessionAvatarSwitchToSpeaking | VoiceAgentServerEventSessionAvatarSwitchToIdle | VoiceAgentServerEventResponseAudioTimestampDelta | VoiceAgentServerEventResponseAudioTimestampDone | VoiceAgentServerEventResponseAnimationBlendshapesDelta | VoiceAgentServerEventResponseAnimationBlendshapesDone | VoiceAgentServerEventResponseAnimationVisemeDelta | VoiceAgentServerEventResponseAnimationVisemeDone | VoiceAgentServerEventResponseVideoDelta | VoiceAgentServerEventSessionHandoffStarted | VoiceAgentServerEventSessionHandoffCompleted | VoiceAgentServerEventSessionHandoffAborted;

export interface VoiceAgentServerEventInputCollectionStatus extends RealtimeServerEvent {
    type: "input_collection.status";
    event_id?: string;
    call_id: string;
    collection_id?: string;
    request_id?: string;
    channel?: VoiceAgentInputCollectionChannel;
    status: VoiceAgentInputCollectionStatus;
    value?: string;
    output_ref?: string;
}

export interface VoiceAgentServerEventResponseAnimationBlendshapesDelta extends RealtimeServerEvent {
    type: "response.animation_blendshapes.delta";
    event_id: string;
    response_id: string;
    item_id: string;
    output_index: number;
    content_index: number;
    frames: number[][];
    frame_index: number;
}

export interface VoiceAgentServerEventResponseAnimationBlendshapesDone extends RealtimeServerEvent {
    type: "response.animation_blendshapes.done";
    event_id: string;
    response_id: string;
    item_id: string;
    output_index: number;
}

export interface VoiceAgentServerEventResponseAnimationVisemeDelta extends RealtimeServerEvent {
    type: "response.animation_viseme.delta";
    event_id: string;
    response_id: string;
    item_id: string;
    output_index: number;
    content_index: number;
    audio_offset_ms: number;
    viseme_id: number;
}

export interface VoiceAgentServerEventResponseAnimationVisemeDone extends RealtimeServerEvent {
    type: "response.animation_viseme.done";
    event_id: string;
    response_id: string;
    item_id: string;
    output_index: number;
    content_index: number;
}

export interface VoiceAgentServerEventResponseAudioTimestampDelta extends RealtimeServerEvent {
    type: "response.audio_timestamp.delta";
    event_id: string;
    response_id: string;
    item_id: string;
    output_index: number;
    content_index: number;
    audio_offset_ms: number;
    audio_duration_ms: number;
    text: string;
    timestamp_type: "word";
}

export interface VoiceAgentServerEventResponseAudioTimestampDone extends RealtimeServerEvent {
    type: "response.audio_timestamp.done";
    event_id: string;
    response_id: string;
    item_id: string;
    output_index: number;
    content_index: number;
}

export interface VoiceAgentServerEventResponseVideoDelta extends RealtimeServerEvent {
    type: "response.video.delta";
    event_id: string;
    output_index: number;
    codec: string;
    delta: string;
}

export interface VoiceAgentServerEventRtcCallError extends RealtimeServerEvent {
    type: "rtc.call.error";
    event_id?: string;
    operation?: string;
    rtc_call_id?: string;
    error: VoiceAgentRtcCallErrorDetails;
}

export interface VoiceAgentServerEventRtcCallSdpCreated extends RealtimeServerEvent {
    type: "rtc.call.sdp.created";
    event_id: string;
    rtc_call_id: string;
    sdp_answer: string;
}

export interface VoiceAgentServerEventSessionAvatarConnecting extends RealtimeServerEvent {
    type: "session.avatar.connecting";
    event_id: string;
    server_sdp: string;
}

export interface VoiceAgentServerEventSessionAvatarSwitchToIdle extends RealtimeServerEvent {
    type: "session.avatar.switch_to_idle";
    event_id: string;
    turn_id?: string;
}

export interface VoiceAgentServerEventSessionAvatarSwitchToSpeaking extends RealtimeServerEvent {
    type: "session.avatar.switch_to_speaking";
    event_id: string;
    turn_id?: string;
}

export interface VoiceAgentServerEventSessionHandoffAborted extends RealtimeServerEvent {
    event_id: string;
    handoff_id: string;
    edge_id: string;
    from_node_id: string;
    to_node_id: string;
    from_model: string;
    to_model: string;
    tool_call_id: string;
    node_generation: number;
    reason: VoiceAgentHandoffAbortReason;
    error?: RealtimeServerEventErrorError;
    type: "session.handoff.aborted";
}

export interface VoiceAgentServerEventSessionHandoffCompleted extends RealtimeServerEvent {
    event_id: string;
    handoff_id: string;
    edge_id: string;
    from_node_id: string;
    to_node_id: string;
    from_model: string;
    to_model: string;
    tool_call_id: string;
    node_generation: number;
    prepare_duration_ms: number;
    duration_ms: number;
    type: "session.handoff.completed";
}

export interface VoiceAgentServerEventSessionHandoffStarted extends RealtimeServerEvent {
    event_id: string;
    handoff_id: string;
    edge_id: string;
    from_node_id: string;
    to_node_id: string;
    from_model: string;
    to_model: string;
    tool_call_id: string;
    node_generation: number;
    type: "session.handoff.started";
}

export interface VoiceAgentServerEventSessionSubagentAborted extends RealtimeServerEvent {
    type: "session.subagent.aborted";
    event_id: string;
    consultation_id: string;
    call_id: string;
    subagent_name: string;
    reason: VoiceAgentSubagentAbortReason;
}

export interface VoiceAgentServerEventSessionSubagentCompleted extends RealtimeServerEvent {
    type: "session.subagent.completed";
    event_id: string;
    consultation_id: string;
    call_id: string;
    subagent_name: string;
}

export interface VoiceAgentServerEventSessionSubagentStarted extends RealtimeServerEvent {
    type: "session.subagent.started";
    event_id: string;
    consultation_id: string;
    call_id: string;
    subagent_name: string;
}

export interface VoiceAgentServerEventSystemToolArgumentsDelta extends RealtimeServerEvent {
    type: "response.system_tool_arguments.delta";
    event_id: string;
    response_id: string;
    item_id: string;
    output_index: number;
    call_id: string;
    delta: string;
    obfuscation?: string;
}

export interface VoiceAgentServerEventSystemToolArgumentsDone extends RealtimeServerEvent {
    type: "response.system_tool_arguments.done";
    event_id: string;
    response_id: string;
    item_id: string;
    output_index: number;
    call_id: string;
    name: VoiceAgentSystemToolName;
    arguments: string;
}

export type VoiceAgentServerEventTypeExtension = "warning" | "session.subagent.started" | "session.subagent.completed" | "session.subagent.aborted" | "session.avatar.connecting" | "session.avatar.switch_to_speaking" | "session.avatar.switch_to_idle" | "rtc.call.sdp.created" | "rtc.call.error" | "response.audio_timestamp.delta" | "response.audio_timestamp.done" | "response.animation_blendshapes.delta" | "response.animation_blendshapes.done" | "response.animation_viseme.delta" | "response.animation_viseme.done" | "response.video.delta" | "response.system_tool_arguments.delta" | "response.system_tool_arguments.done" | "input_collection.status" | "session.handoff.started" | "session.handoff.completed" | "session.handoff.aborted";

export interface VoiceAgentServerEventWarning extends RealtimeServerEvent {
    type: "warning";
    event_id: string;
    warning: VoiceAgentServerEventWarningDetails;
}

export interface VoiceAgentServerEventWarningDetails {
    message: string;
    code?: string;
    param?: string;
}

export interface VoiceAgentServerVadTurnDetection extends VoiceAgentTurnDetectionConfig {
    threshold?: number;
    prefix_padding_ms?: number;
    silence_duration_ms?: number;
    create_response?: boolean;
    interrupt_response?: boolean;
    idle_timeout_ms?: number;
    type: "server_vad";
    speech_duration_ms?: number;
    end_of_utterance_detection?: VoiceAgentEndOfUtteranceDetection;
}

export interface VoiceAgentSessionAvatarConfig extends VoiceAgentAvatarConfig {
    ice_servers?: VoiceAgentAvatarIceServer[];
}

export type VoiceAgentSessionIncludeOption = "item.input_audio_transcription.logprobs" | "item.input_audio_transcription.phrases" | "file_search_call.results";

export type VoiceAgentSessionResponse = VoiceAgentSessionResponseConfig;

export interface VoiceAgentSessionResponseConfig {
    type: "realtime";
    instructions?: string;
    temperature?: number;
    max_output_tokens?: VoiceAgentMaxOutputTokens;
    output_modalities?: VoiceOutputModality[];
    audio?: VoiceAgentAudioConfig;
    avatar?: VoiceAgentSessionAvatarConfig;
    animation?: VoiceAgentAnimationConfig;
    tools?: VoiceAgentToolUnion[];
    tool_choice?: VoiceAgentToolChoice;
    reasoning?: RealtimeReasoning;
    parallel_tool_calls?: boolean;
    include?: VoiceAgentSessionIncludeOption[];
    metadata?: Record<string, string>;
    interim_response?: VoiceAgentInterimResponseConfigUnion;
    greeting?: VoiceAgentGreetingConfigUnion;
    handoff?: VoiceAgentHandoffState;
    object: "realtime.session";
    id: string;
    model: string;
    expires_at?: Date;
}

export type VoiceAgentSessionUpdate = VoiceAgentSessionUpdateConfig;

export interface VoiceAgentSessionUpdateConfig {
    type: "realtime";
    instructions?: string;
    temperature?: number;
    max_output_tokens?: VoiceAgentMaxOutputTokens;
    output_modalities?: VoiceOutputModality[];
    audio?: VoiceAgentAudioConfig;
    avatar?: VoiceAgentSessionAvatarConfig;
    animation?: VoiceAgentAnimationConfig;
    tools?: VoiceAgentToolUnion[];
    tool_choice?: VoiceAgentToolChoice;
    reasoning?: RealtimeReasoning;
    parallel_tool_calls?: boolean;
    include?: VoiceAgentSessionIncludeOption[];
    metadata?: Record<string, string>;
    interim_response?: VoiceAgentInterimResponseConfigUnion;
    greeting?: VoiceAgentGreetingConfigUnion;
}

export interface VoiceAgentSessionUpdateOptions extends VoiceAgentEventOptions {
}

export interface VoiceAgentsOperations {
    realtime: VoiceAgentRealtimeClient;
    telephony: VoiceAgentsTelephonyOperations;
    conversations: VoiceAgentsConversationsOperations;
}

export interface VoiceAgentSoundscapeConfig {
    background?: VoiceAgentSoundscapeTrackConfig;
    working?: VoiceAgentSoundscapeWorkingTrackConfig;
    opening?: VoiceAgentSoundscapeTrackConfig;
    transfer?: VoiceAgentSoundscapeTrackConfig;
    closing?: VoiceAgentSoundscapeTrackConfig;
}

export type VoiceAgentSoundscapeSound = "office" | "call_center" | "busy_street" | "people_talking" | "street_and_metro_station" | "ding1" | "ding2";

export interface VoiceAgentSoundscapeSourceConfig {
    type: "built_in";
    name: VoiceAgentSoundscapeSound;
}

export interface VoiceAgentSoundscapeTrackConfig {
    source: VoiceAgentSoundscapeSourceConfig;
    gain?: number;
}

export interface VoiceAgentSoundscapeWorkingTrackConfig {
    source: VoiceAgentSoundscapeSourceConfig;
    gain?: number;
    delay_ms?: number;
}

export interface VoiceAgentStaticInterimResponseConfig extends VoiceAgentInterimResponseConfig {
    type: "static_interim_response";
    texts?: string[];
}

export interface VoiceAgentsTelephonyCancelCallJobOptionalParams extends OperationOptions {
    foundryFeatures?: "VoiceAgents=V1Preview";
}

export interface VoiceAgentsTelephonyCreateBindingOptionalParams extends OperationOptions {
    foundryFeatures?: "VoiceAgents=V1Preview";
    repeatabilityRequestId?: string;
    repeatabilityFirstSent?: Date;
}

export interface VoiceAgentsTelephonyCreateCallJobOptionalParams extends OperationOptions {
    foundryFeatures?: "VoiceAgents=V1Preview";
}

export interface VoiceAgentsTelephonyDeleteBindingOptionalParams extends OperationOptions {
    foundryFeatures?: "VoiceAgents=V1Preview";
}

export interface VoiceAgentsTelephonyDeleteCallJobOptionalParams extends OperationOptions {
    foundryFeatures?: "VoiceAgents=V1Preview";
}

export interface VoiceAgentsTelephonyEndCallOptionalParams extends OperationOptions {
    foundryFeatures?: "VoiceAgents=V1Preview";
}

export interface VoiceAgentsTelephonyGetBindingOptionalParams extends OperationOptions {
    foundryFeatures?: "VoiceAgents=V1Preview";
}

export interface VoiceAgentsTelephonyGetCallJobOptionalParams extends OperationOptions {
    foundryFeatures?: "VoiceAgents=V1Preview";
}

export interface VoiceAgentsTelephonyGetCallOptionalParams extends OperationOptions {
    foundryFeatures?: "VoiceAgents=V1Preview";
}

export interface VoiceAgentsTelephonyGetTransferTargetsOptionalParams extends OperationOptions {
    foundryFeatures?: "VoiceAgents=V1Preview";
}

export interface VoiceAgentsTelephonyListBindingsOptionalParams extends OperationOptions {
    foundryFeatures?: "VoiceAgents=V1Preview";
    provider?: TelephonyProvider;
    limit?: number;
    order?: PageOrder;
    after?: string;
    before?: string;
}

export interface VoiceAgentsTelephonyListCallJobsOptionalParams extends OperationOptions {
    limit?: number;
    order?: PageOrder;
    after?: string;
    before?: string;
    status?: TelephonyCallJobStatus;
    campaignName?: string;
}

export interface VoiceAgentsTelephonyListCallsOptionalParams extends OperationOptions {
    foundryFeatures?: "VoiceAgents=V1Preview";
    provider?: TelephonyProvider;
    status?: TelephonyCallStatus;
    startedAfterTime?: Date;
    startedBeforeTime?: Date;
    limit?: number;
    order?: PageOrder;
    after?: string;
    before?: string;
}

export interface VoiceAgentsTelephonyOperations {
    cancelCallJob: (agentName: string, callJobId: string, ifMatch: string, options?: VoiceAgentsTelephonyCancelCallJobOptionalParams) => Promise<TelephonyCallJob>;
    getCallJob: (agentName: string, callJobId: string, options?: VoiceAgentsTelephonyGetCallJobOptionalParams) => Promise<TelephonyCallJob>;
    deleteCallJob: (agentName: string, callJobId: string, options?: VoiceAgentsTelephonyDeleteCallJobOptionalParams) => Promise<void>;
    listCallJobs: (agentName: string, options?: VoiceAgentsTelephonyListCallJobsOptionalParams) => PagedAsyncIterableIterator<TelephonyCallJob>;
    createCallJob: (agentName: string, idempotencyKey: string, job: TelephonyCallJobCreate, options?: VoiceAgentsTelephonyCreateCallJobOptionalParams) => Promise<TelephonyCallJob>;
    replaceTransferTargets: (agentName: string, ifMatch: string, transferTargets: TelephonyTransferTarget[], options?: VoiceAgentsTelephonyReplaceTransferTargetsOptionalParams) => Promise<TelephonyTransferTargets>;
    getTransferTargets: (agentName: string, options?: VoiceAgentsTelephonyGetTransferTargetsOptionalParams) => Promise<TelephonyTransferTargets>;
    endCall: (agentName: string, callId: string, options?: VoiceAgentsTelephonyEndCallOptionalParams) => Promise<TelephonyCallRecord>;
    transferCall: (agentName: string, callId: string, target: string, options?: VoiceAgentsTelephonyTransferCallOptionalParams) => Promise<TelephonyCallRecord>;
    getCall: (agentName: string, callId: string, options?: VoiceAgentsTelephonyGetCallOptionalParams) => Promise<TelephonyCallRecord>;
    listCalls: (agentName: string, options?: VoiceAgentsTelephonyListCallsOptionalParams) => PagedAsyncIterableIterator<TelephonyCallSummary>;
    deleteBinding: (agentName: string, bindingId: string, ifMatch: string, options?: VoiceAgentsTelephonyDeleteBindingOptionalParams) => Promise<void>;
    updateBinding: (agentName: string, bindingId: string, ifMatch: string, body: UpdateTelephonyBindingRequest, options?: VoiceAgentsTelephonyUpdateBindingOptionalParams) => Promise<TelephonyBindingUnion>;
    getBinding: (agentName: string, bindingId: string, options?: VoiceAgentsTelephonyGetBindingOptionalParams) => Promise<TelephonyBindingUnion>;
    listBindings: (agentName: string, options?: VoiceAgentsTelephonyListBindingsOptionalParams) => PagedAsyncIterableIterator<TelephonyBindingListItemUnion>;
    createBinding: (agentName: string, binding: TelephonyBindingCreateUnion, options?: VoiceAgentsTelephonyCreateBindingOptionalParams) => Promise<TelephonyBindingUnion>;
}

export interface VoiceAgentsTelephonyReplaceTransferTargetsOptionalParams extends OperationOptions {
    foundryFeatures?: "VoiceAgents=V1Preview";
}

export interface VoiceAgentsTelephonyTransferCallOptionalParams extends OperationOptions {
    foundryFeatures?: "VoiceAgents=V1Preview";
}

export interface VoiceAgentsTelephonyUpdateBindingOptionalParams extends OperationOptions {
    foundryFeatures?: "VoiceAgents=V1Preview";
}

export interface VoiceAgentSubagent {
    agent_name: string;
    agent_version?: string;
    agent_capabilities: string;
    response_policy?: VoiceAgentSubagentResponsePolicy;
    invoke_timeout_seconds?: number;
}

export type VoiceAgentSubagentAbortReason = "unknown_target" | "timeout" | "cancelled" | "stopped_by_user" | "superseded" | "failed";

export interface VoiceAgentSubagentConfig {
    subagentType: VoiceAgentSubagentType;
}

export type VoiceAgentSubagentConfigUnion = VoiceAgentDelegateSubagentConfig | VoiceAgentInlineSubagentConfig | VoiceAgentSubagentConfig;

export interface VoiceAgentSubagentResponsePolicy {
    immediate_ack?: boolean;
    gap_filling_interval?: number;
    ack_instructions?: string;
    gap_filling_instructions?: string;
    enable_delta_progress?: boolean;
    progress_instructions?: string;
    progress_update_interval?: number;
}

export type VoiceAgentSubagentType = "delegate" | "inline";

export type VoiceAgentSubProtocol = "realtime" | "live";

export interface VoiceAgentSystemTool extends VoiceAgentTool {
    type: "system";
    name: VoiceAgentSystemToolName;
    description?: string;
    timeout_seconds?: number;
}

export interface VoiceAgentSystemToolItem extends RealtimeConversationItem {
    type: "system_tool";
    id?: string;
    object?: "realtime.item";
    status: VoiceAgentSystemToolItemStatus;
    name: VoiceAgentSystemToolName;
    call_id: string;
    arguments: string;
    readonly created_at?: Date;
    readonly response_id?: string;
}

export type VoiceAgentSystemToolItemStatus = "in_progress" | "completed" | "incomplete";

export type VoiceAgentSystemToolName = "end_conversation" | "language_detection" | "digit_recognition" | "transfer" | "collect_sms" | "collect_dtmf" | "send_dtmf" | "send_sms";

export type VoiceAgentSystemToolUnion = VoiceAgentEndConversationSystemTool | VoiceAgentLanguageDetectionSystemTool | VoiceAgentDigitRecognitionSystemTool | VoiceAgentCollectSmsSystemTool | VoiceAgentCollectDtmfSystemTool | VoiceAgentTransferSystemTool | VoiceAgentSendDtmfSystemTool | VoiceAgentSendSmsSystemTool | VoiceAgentSystemTool;

export interface VoiceAgentTemplateGreetingConfig extends VoiceAgentGreetingConfig {
    type: "template";
    text: string;
}

export interface VoiceAgentTool {
    type: VoiceAgentToolType;
}

export interface VoiceAgentToolboxTool extends VoiceAgentTool {
    type: "toolbox";
    toolbox_name: string;
    toolbox_version: string;
    response_scheduling?: VoiceAgentToolResponseScheduling;
}

export type VoiceAgentToolChoice = "none" | "auto" | "required" | ToolChoiceFunction | ToolChoiceMCP;

export type VoiceAgentToolResponseScheduling = "silent" | "when_idle" | "interrupt" | "skip_if_busy";

export type VoiceAgentToolType = "function" | "mcp" | "system" | "toolbox";

export type VoiceAgentToolUnion = VoiceAgentFunctionTool | VoiceAgentMcpTool | VoiceAgentSystemToolUnion | VoiceAgentToolboxTool | VoiceAgentTool;

export interface VoiceAgentTranscriptionPhrase {
    offset_milliseconds: number;
    duration_milliseconds: number;
    text: string;
    words?: VoiceAgentTranscriptionWord[];
    locale?: string;
    confidence?: number;
}

export interface VoiceAgentTranscriptionWord {
    text: string;
    offset_milliseconds: number;
    duration_milliseconds: number;
}

export interface VoiceAgentTransferDestination {
    type: VoiceAgentTransferDestinationType;
    value: string;
}

export type VoiceAgentTransferDestinationType = "phone_number" | "teams" | "sip";

export interface VoiceAgentTransferRouting {
    strategy: VoiceAgentTransferStrategy;
    ring_timeout_seconds?: number;
}

export type VoiceAgentTransferStrategy = "sequential" | "random" | "parallel";

export interface VoiceAgentTransferSystemTool extends VoiceAgentSystemTool {
    name: "transfer";
    require_handoff?: boolean;
    targets: VoiceAgentTransferTarget[];
}

export interface VoiceAgentTransferTarget {
    name: string;
    description?: string;
    destinations: VoiceAgentTransferDestination[];
    routing: VoiceAgentTransferRouting;
}

export type VoiceAgentTransport = "websocket" | "webrtc";

export interface VoiceAgentTurnDetectionConfig {
    type: VoiceAgentTurnDetectionType;
    auto_truncate?: boolean;
}

export type VoiceAgentTurnDetectionConfigUnion = VoiceAgentServerVadTurnDetection | VoiceAgentAzureSemanticVadTurnDetection | VoiceAgentAzureSemanticVadEnTurnDetection | VoiceAgentAzureSemanticVadMultilingualTurnDetection | VoiceAgentSemanticVadTurnDetection | VoiceAgentTurnDetectionConfig;

export type VoiceAgentTurnDetectionType = "server_vad" | "semantic_vad" | "azure_semantic_vad" | "azure_semantic_vad_en" | "azure_semantic_vad_multilingual";

export interface VoiceAgentUnknownEvent {
    type: "unknown";
    eventType: string;
    rawEvent: Record<string, unknown>;
}

export interface VoiceAgentVoiceConfig {
    voice?: string;
    voice_type?: VoiceType;
    voice_locale?: string;
    speed?: number;
    voice_temperature?: number;
    custom_lexicon_url?: string;
    custom_text_normalization_url?: string;
    prefer_locales?: string[];
    style?: string;
    pitch?: string;
    volume?: string;
    custom_voice_endpoint_id?: string;
    personal_voice_model?: string;
}

export interface VoiceAgentWebSocketConnectOptions {
    url: string;
    protocols: string[];
    headers: Record<string, string>;
    connectionTimeoutInMs: number;
    abortSignal?: AbortSignalLike;
}

export interface VoiceAgentWebSocketFactory {
    create(): VoiceAgentWebSocketTransport;
}

export interface VoiceAgentWebSocketHandlers {
    onMessage: (data: string | ArrayBuffer) => void;
    onClose: (code: number, reason: string, wasClean: boolean) => void;
    onError: (error: Error) => void;
}

export type VoiceAgentWebSocketMessage = VoiceAgentClientEvent | VoiceAgentServerEvent;

export type VoiceAgentWebSocketSubprotocol = "realtime";

export interface VoiceAgentWebSocketTransport {
    setHandlers(handlers: VoiceAgentWebSocketHandlers): void;
    connect(options: VoiceAgentWebSocketConnectOptions): Promise<void>;
    send(data: string, abortSignal?: AbortSignalLike): Promise<void>;
    close(code: number, reason: string): Promise<void>;
}

export type VoiceAudioCodec = "pcm16" | "pcmu" | "pcma";

export type VoiceAudioContainerFormat = "wav";

export interface VoiceAudioItem {
    conversation_id: string;
    item_id: string;
    role?: VoiceAudioRole;
    format?: VoiceAudioContainerFormat;
    codec?: VoiceAudioCodec;
    sample_rate?: number;
    channels?: number;
    start_offset_ms?: number;
    duration_ms?: number;
    blob_uri?: string;
}

export type VoiceAudioRole = "user" | "agent";

export interface VoiceConversation {
    id: string;
    object: "voice.conversation";
    status: VoiceConversationStatus;
    created_at: Date;
    completed_at?: Date;
    metadata?: Record<string, string>;
    usage?: RealtimeResponseUsage;
    last_error?: ErrorModel;
}

export interface VoiceConversationEngine {
    type: VoiceConversationEngineType;
}

export type VoiceConversationEngineType = "hosted_agent";

export type VoiceConversationEngineUnion = VoiceHostedAgentConversationEngine | VoiceConversationEngine;

export type VoiceConversationStatus = "in_progress" | "completed" | "failed";

export interface VoiceGeneratedAudioItem {
    conversation_id: string;
    item_id: string;
    role?: VoiceAudioRole;
    format?: VoiceAudioContainerFormat;
    codec?: VoiceAudioCodec;
    sample_rate?: number;
    channels?: number;
    start_offset_ms?: number;
    duration_ms?: number;
    blob_uri?: string;
}

export interface VoiceHostedAgentConversationEngine extends VoiceConversationEngine {
    type: "hosted_agent";
    name: string;
    version?: string;
    additionalProperties?: Record<string, any>;
}

export type VoiceModelType = "managed" | "self_deployed";

export type VoiceOutputModality = "text" | "audio" | "animation" | "avatar";

export interface VoiceRecording {
    conversation_id: string;
    format: VoiceAudioContainerFormat;
    sample_rate: number;
    channels: number;
    channel_layout: VoiceRecordingChannelLayout;
    duration_ms: number;
    blob_uri?: string;
}

export interface VoiceRecordingChannelLayout {
    left: "user";
    right: "agent";
}

export interface VoiceResponse {
    id?: string;
    object?: "realtime.response";
    status?: "completed" | "cancelled" | "failed" | "incomplete" | "in_progress";
    status_details?: RealtimeResponseStatusDetails;
    output?: RealtimeConversationItemUnion[];
    metadata?: Metadata;
    usage?: RealtimeResponseUsage;
    conversation_id?: string;
    output_modalities?: ("text" | "audio")[];
    max_output_tokens?: number | "inf";
    audio?: VoiceResponseAudio;
    temperature?: number;
    created_at?: Date;
    completed_at?: Date;
}

export interface VoiceResponseAudio {
    output?: VoiceResponseAudioOutput;
}

export interface VoiceResponseAudioOutput {
    voice?: string;
    voice_type?: VoiceType;
    voice_locale?: string;
    format?: RealtimeAudioFormatsUnion;
}

export type VoiceType = "openai" | "azure-standard" | "azure-custom" | "azure-personal" | "avatar-voice-sync" | "azure-realtime-native";

export interface WebIQPreviewTool extends Tool {
    type: "web_iq_preview";
    project_connection_id: string;
    server_label?: string;
    require_approval?: MCPToolRequireApproval | string;
}

export interface WebIQPreviewToolboxTool extends ToolboxTool {
    type: "web_iq_preview";
    project_connection_id: string;
    server_label?: string;
    require_approval?: MCPToolRequireApproval | string;
}

export interface WebSearchApproximateLocation {
    type?: "approximate";
    country?: string;
    region?: string;
    city?: string;
    timezone?: string;
}

export interface WebSearchConfiguration {
    project_connection_id: string;
    instance_name: string;
}

export interface WebSearchPreviewTool extends Tool {
    type: "web_search_preview";
    user_location?: ApproximateLocation;
    search_context_size?: SearchContextSize;
    search_content_types?: SearchContentType[];
}

export interface WebSearchTool extends Tool {
    type: "web_search";
    filters?: WebSearchToolFilters;
    user_location?: WebSearchApproximateLocation;
    search_context_size?: "low" | "medium" | "high";
    name?: string;
    description?: string;
    tool_configs?: Record<string, ToolConfig>;
    custom_search_configuration?: WebSearchConfiguration;
    external_web_access?: boolean;
}

export interface WebSearchToolboxTool extends ToolboxTool {
    type: "web_search";
    filters?: WebSearchToolFilters;
    user_location?: WebSearchApproximateLocation;
    search_context_size?: "low" | "medium" | "high";
    custom_search_configuration?: WebSearchConfiguration;
    external_web_access?: boolean;
}

export interface WebSearchToolFilters {
    allowed_domains?: string[];
}

export interface WeeklyRecurrenceSchedule extends RecurrenceSchedule {
    type: "Weekly";
    daysOfWeek: DayOfWeek[];
}

export interface WorkflowAgentDefinition extends AgentDefinition {
    kind: "workflow";
    workflow?: string;
}

export interface WorkIQPreviewTool extends Tool {
    type: "work_iq_preview";
    project_connection_id: string;
}

export interface WorkIQPreviewToolboxTool extends ToolboxTool {
    type: "work_iq_preview";
    project_connection_id: string;
}

export {
    isRestError,
    RestError,
} from "@azure/core-rest-pipeline";
export {
    type PagedAsyncIterableIterator,
    type PageSettings,
} from "@azure/core-paging";
```

### Also exported from `.`

Definitions are shown under Export `.`.

- `SkillsCreateFromFilesOptionalParams`
- `SkillsCreateOptionalParams`
- `SkillsDeleteOptionalParams`
- `SkillsDeleteVersionOptionalParams`
- `SkillsDownloadOptionalParams`
- `SkillsDownloadVersionOptionalParams`
- `SkillsGetOptionalParams`
- `SkillsGetVersionOptionalParams`
- `SkillsListOptionalParams`
- `SkillsListVersionsOptionalParams`
- `SkillsOperations`
- `SkillsUpdateOptionalParams`

## Runtime differences

Identical to the ESM view: `require`.

### `browser`

#### Export `.`

```diff
-export type NodeReadableStream = NodeJS.ReadableStream;
+export type NodeReadableStream = never;
```

### `react-native`

#### Export `.`

```diff
-export type NodeReadableStream = NodeJS.ReadableStream;
+export type NodeReadableStream = never;
```
