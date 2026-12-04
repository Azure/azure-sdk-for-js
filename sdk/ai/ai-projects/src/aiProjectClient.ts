// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.
/* eslint-disable tsdoc/syntax */

import type { SkillsOperations } from "./classic/skills/index.js";
import { _getSkillsOperations } from "./classic/skills/index.js";
import type { AgentInsightMonitorsOperations } from "./classic/agentInsightMonitors/index.js";
import { _getAgentInsightMonitorsOperations } from "./classic/agentInsightMonitors/index.js";
import type { VoiceAgentsOperations } from "./classic/voiceAgents/index.js";
import { _getVoiceAgentsOperations } from "./classic/voiceAgents/index.js";
import OpenAI from "openai";
import { getBearerTokenProvider } from "@azure/identity";
import type { AIProjectContext, AIProjectClientOptionalParams } from "./api/index.js";
import { createAIProject } from "./api/index.js";
import type { AgentsOperations } from "./classic/agents/index.js";
import { _getAgentsOperations } from "./classic/agents/index.js";
import type { ToolboxesOperations } from "./classic/toolboxes/index.js";
import { _getToolboxesOperations } from "./classic/toolboxes/index.js";
import type { BetaOperations } from "./classic/beta/index.js";
import { _getBetaOperations } from "./classic/beta/index.js";
import type { ConnectionsOperations } from "./classic/connections/index.js";
import { _getConnectionsOperations } from "./classic/connections/index.js";
import type { DatasetsOperations } from "./classic/datasets/index.js";
import { _getDatasetsOperations } from "./classic/datasets/index.js";
import type { DeploymentsOperations } from "./classic/deployments/index.js";
import { _getDeploymentsOperations } from "./classic/deployments/index.js";
import type { EvaluationRulesOperations } from "./classic/evaluationRules/index.js";
import { _getEvaluationRulesOperations } from "./classic/evaluationRules/index.js";
import type { EvaluatorsOperations } from "./classic/evaluators/index.js";
import { _getEvaluatorsOperations } from "./classic/evaluators/index.js";
import type { IndexesOperations } from "./classic/indexes/index.js";
import { _getIndexesOperations } from "./classic/indexes/index.js";
import type { TelemetryOperations } from "./classic/telemetry/index.js";
import { _getTelemetryOperations } from "./classic/telemetry/index.js";
import type { TokenCredential } from "@azure/core-auth";
import { overwriteOpenAIClient } from "./overwriteOpenAIClient.js";
import { getCustomFetch } from "#platform/getCustomFetch";
import { getOpenAIDefaultHeaders } from "./util.js";
import type { OpenAIClientOptionsWithAzureAgent } from "./azureAgent.interface.js";
import { KnownApiVersions } from "./models/models.js";
import { getTracingFetch } from "./tracing/tracingFetch.js";
import { resolveTracingConfig } from "./tracing/configuration.js";
import type { ResolvedTracingConfig } from "./tracing/configuration.js";
import type { VoiceAgentRealtimeClientOptions } from "./realtime/voiceAgentRealtimeClient.js";
import { withWholeSecondCallJobSchedules } from "./telephony/callJobSchedule.js";

export type { AIProjectClientOptionalParams } from "./api/aiProjectContext.js";

/**
 * Resolves the effective options for the realtime voice-agent client: explicit `realtimeOptions`
 * values win, otherwise each falls back to its corresponding top-level client option so realtime
 * connections stay consistent with the rest of the client by default.
 */
function resolveRealtimeOptions(
  options: AIProjectClientOptionalParams,
  userAgentPrefix: string | undefined,
): VoiceAgentRealtimeClientOptions {
  const { realtimeOptions } = options;
  return {
    ...realtimeOptions,
    apiVersion: realtimeOptions?.apiVersion ?? options.apiVersion,
    credentialScopes: realtimeOptions?.credentialScopes ?? options.credentials?.scopes,
    userAgentPrefix: realtimeOptions?.userAgentPrefix ?? userAgentPrefix,
  };
}

/**
 * The main client for the AIProjectClient service. It provides access to the various operations available in the service.
 * @class AIProjectClient
 * @extends {AIProjectContext}
 * @description The main client for the AIProjectClient
 * @constructor
 * @param {string} endpoint - The endpoint to use
 * @param {TokenCredential} credential - The credential to use
 * @param {AIProjectClientOptionalParams} [options] - Optional parameters for the client.
 * @property {DeploymentsOperations} deployments - The operation groups for deployments
 * @property {IndexesOperations} indexes - The operation groups for indexes
 * @property {DatasetsOperations} datasets - The operation groups for datasets
 * @property {ConnectionsOperations} connections - The operation groups for connections
 * @property {AgentsOperations} agents - The operation groups for agents
 * @property {AgentInsightMonitorsOperations} agentInsightMonitors - The operation groups for Agent Insight monitors
 * @property {VoiceAgentsOperations} voiceAgents - Realtime voice connections, telephony, and stored Realtime conversations
 * @property {ToolboxesOperations} toolboxes - The operation groups for toolboxes
 * @property {EvaluatorsOperations} evaluators - The operation groups for evaluators
 * @property {BetaOperations} beta - The operation groups for beta include beta features:
 * - Memory Stores
 * - Evaluators
 * - Evaluation Taxonomies
 * - Insights
 * - Schedules
 * - Red Teams
 * - Voice Agents preview features
 * - skills
 * - routines
 * - models
 * @property {TelemetryOperations} telemetry - The operation groups for telemetry
 * @property {getEndpointUrl} getEndpointUrl - gets the endpoint of the client
 * @property {getOpenAIClient} getOpenAIClient - gets the OpenAI client with optional OpenAI client options
 */
export class AIProjectClient {
  /** The operation groups for skills */
  public readonly skills: SkillsOperations;

  /** The operation groups for agentInsightMonitors */
  public readonly agentInsightMonitors: AgentInsightMonitorsOperations;

  /** Realtime voice connections, telephony, and stored Realtime conversations. */
  public readonly voiceAgents: VoiceAgentsOperations;

  private _cognitiveScopeClient: AIProjectContext;
  private _azureScopeClient: AIProjectContext;
  private _endpoint: string;
  private _credential: TokenCredential;
  private _options: AIProjectClientOptionalParams;
  private _tracingConfig: ResolvedTracingConfig;

  constructor(
    endpoint: string,
    credential: TokenCredential,
    options: AIProjectClientOptionalParams = {},
  ) {
    this._endpoint = endpoint;
    this._credential = credential;
    this._options = options;
    this._tracingConfig = resolveTracingConfig(options.tracingOptions);
    const prefixFromOptions = options?.userAgentOptions?.userAgentPrefix;
    const userAgentPrefix = prefixFromOptions
      ? `${prefixFromOptions} azsdk-js-client`
      : `azsdk-js-client`;
    this._cognitiveScopeClient = createAIProject(endpoint, this._credential, {
      ...options,
      userAgentOptions: { userAgentPrefix },
      credentials: {
        ...options.credentials,
        scopes: ["https://ai.azure.com/.default"],
      },
    });
    this._azureScopeClient = createAIProject(endpoint, credential, {
      ...options,
      userAgentOptions: { userAgentPrefix },
    });

    this.toolboxes = _getToolboxesOperations(this._cognitiveScopeClient);
    this.evaluators = _getEvaluatorsOperations(this._cognitiveScopeClient);
    this.indexes = _getIndexesOperations(this._azureScopeClient);
    this.deployments = _getDeploymentsOperations(this._azureScopeClient);
    this.datasets = _getDatasetsOperations(this._azureScopeClient, this._options);
    this.connections = _getConnectionsOperations(this._azureScopeClient);
    this.evaluationRules = _getEvaluationRulesOperations(this._azureScopeClient);
    this.agents = _getAgentsOperations(this._azureScopeClient, this._tracingConfig);
    const voiceAgents = _getVoiceAgentsOperations(
      this._cognitiveScopeClient,
      credential,
      options.endpoint ?? endpoint,
      resolveRealtimeOptions(options, prefixFromOptions),
      this._tracingConfig,
    );
    this.voiceAgents = {
      ...voiceAgents,
      telephony: withWholeSecondCallJobSchedules(voiceAgents.telephony),
    };
    this.beta = _getBetaOperations(
      this._cognitiveScopeClient,
      credential,
      options.endpoint ?? endpoint,
      () => this.voiceAgents.realtime,
      this._tracingConfig,
      {
        ...options.liveOptions,
        apiVersion: options.liveOptions?.apiVersion ?? options.apiVersion,
        credentialScopes: options.liveOptions?.credentialScopes ?? options.credentials?.scopes,
        userAgentPrefix: options.liveOptions?.userAgentPrefix ?? prefixFromOptions,
      },
    );
    this.telemetry = _getTelemetryOperations(this.connections);
    this.agentInsightMonitors = _getAgentInsightMonitorsOperations(this._cognitiveScopeClient);
    this.skills = _getSkillsOperations(this._cognitiveScopeClient);
  }

  /** The operation groups for toolboxes */
  public readonly toolboxes: ToolboxesOperations;
  /** The operation groups for evaluators */
  public readonly evaluators: EvaluatorsOperations;
  /** The operation groups for indexes */
  public readonly indexes: IndexesOperations;
  /** The operation groups for deployments */
  public readonly deployments: DeploymentsOperations;
  /** The operation groups for datasets */
  public readonly datasets: DatasetsOperations;
  /** The operation groups for connections */
  public readonly connections: ConnectionsOperations;
  /** The operation groups for evaluationRules */
  public readonly evaluationRules: EvaluationRulesOperations;
  /** The operation groups for agents */
  public readonly agents: AgentsOperations;
  /** The operation groups for beta include beta features:
   * - Memory Stores
   * - Evaluators
   * - Evaluation Taxonomies
   * - Insights
   * - Schedules
   * - Red Teams
   * - agents
   * - skills
   * - routines
   * - models
   * - realtime (voice-agent WebSocket connections)
   * - live (native GPT Live voice-agent WebSocket connections)
   */
  public readonly beta: BetaOperations;
  /** The operation groups for telemetry */
  public readonly telemetry: TelemetryOperations;
  /**
   * gets the OpenAI client
   * @returns the OpenAI client
   */
  // eslint-disable-next-line @azure/azure-sdk/ts-naming-options
  public getOpenAIClient(optsWithAzureAgent?: OpenAIClientOptionsWithAzureAgent): OpenAI {
    const scope = "https://ai.azure.com/.default";
    const { azureConfig, ...opts } = optsWithAzureAgent || {};
    let customFetch: NonNullable<ConstructorParameters<typeof OpenAI>[0]>["fetch"];

    if (
      this._options.additionalPolicies?.find((policy) => policy.policy.name === "recording policy")
    ) {
      customFetch = getCustomFetch(this._azureScopeClient.pipeline, this._options.httpClient);
    }

    // Wrap fetch with tracing to inject traceparent/tracestate headers
    customFetch = getTracingFetch(customFetch, this._tracingConfig);

    let baseURL: string;
    if (opts?.baseURL) {
      baseURL = opts.baseURL;
    } else if (azureConfig?.agentName) {
      if (!azureConfig.allowPreview) {
        throw new Error(
          "Calling `getOpenAIClient` with an `agentName` requires you to set `allowPreview: true`" +
            "\nwhen providing azureConfig. Note that preview features are under development and " +
            "\nsubject to change. They should not be used in production environments.",
        );
      }
      baseURL = `${this._endpoint}/agents/${azureConfig.agentName}/endpoint/protocols/openai`;
    } else {
      baseURL = `${this._endpoint}/openai/v1`;
    }

    const defaultHeaders = getOpenAIDefaultHeaders(
      opts?.defaultHeaders,
      this._options?.userAgentOptions?.userAgentPrefix,
    );

    // When targeting an agent endpoint, add api-version to defaultQuery if not already present
    const defaultQuery = {
      ...(opts?.defaultQuery || {}),
    };
    if (azureConfig?.agentName && !defaultQuery["api-version"]) {
      defaultQuery["api-version"] = this._options.apiVersion ?? KnownApiVersions.v1;
    }

    // Destructure opts to exclude defaultHeaders, baseURL, and defaultQuery, then override specific properties
    const {
      defaultHeaders: _ignoredHeaders,
      baseURL: _ignoredBaseURL,
      defaultQuery: _ignoredQuery,
      ...restOpts
    } = opts || {};
    const openAIOptions: ConstructorParameters<typeof OpenAI>[0] = {
      ...restOpts,
      apiKey: getBearerTokenProvider(this._credential, scope),
      baseURL,
      dangerouslyAllowBrowser: true,
      defaultHeaders: defaultHeaders.toJSON({ preserveCase: true }),
      defaultQuery: Object.keys(defaultQuery).length > 0 ? defaultQuery : undefined,
      fetch: customFetch,
    };

    const openaiClient = new OpenAI(openAIOptions);
    return overwriteOpenAIClient(openaiClient, this._endpoint, this._tracingConfig);
  }
  /**
   * gets the endpoint of the client
   * @returns the endpoint of the client
   */
  public get endpoint(): string {
    return this._endpoint;
  }
}
