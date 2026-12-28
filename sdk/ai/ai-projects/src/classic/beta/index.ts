// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { AIProjectContext } from "../../api/aiProjectContext.js";
import type { TokenCredential } from "@azure/core-auth";
import type { BetaEvaluationTaxonomiesOperations } from "./evaluationTaxonomies/index.js";
import { _getBetaEvaluationTaxonomiesOperations } from "./evaluationTaxonomies/index.js";
import type { BetaEvaluatorsOperations } from "./evaluators/index.js";
import { _getBetaEvaluatorsOperations } from "./evaluators/index.js";
import type { BetaInsightsOperations } from "./insights/index.js";
import { _getBetaInsightsOperations } from "./insights/index.js";
import type { BetaMemoryStoresOperations } from "./memoryStores/index.js";
import { _getBetaMemoryStoresOperations } from "./memoryStores/index.js";
import type { BetaModelsOperations } from "./models/index.js";
import { _getBetaModelsOperations } from "./models/index.js";
import type { BetaRedTeamsOperations } from "./redTeams/index.js";
import { _getBetaRedTeamsOperations } from "./redTeams/index.js";
import type { BetaRoutinesOperations } from "./routines/index.js";
import { _getBetaRoutinesOperations } from "./routines/index.js";
import type { BetaSchedulesOperations } from "./schedules/index.js";
import { _getBetaSchedulesOperations } from "./schedules/index.js";
import type { BetaVoiceAgentsOperations } from "./voiceAgents/index.js";
import { _getBetaVoiceAgentsOperations } from "./voiceAgents/index.js";
import type { VoiceAgentRealtimeClient } from "../../realtime/voiceAgentRealtimeClient.js";
import type { ResolvedTracingConfig } from "../../tracing/configuration.js";
import type { VoiceAgentLiveClientOptions } from "../../live/voiceAgentLiveClient.js";

import type { BetaKnowledgeBasesOperations } from "./knowledgeBases/index.js";
import { _getBetaKnowledgeBasesOperations } from "./knowledgeBases/index.js";
import type { BetaKnowledgeSourcesOperations } from "./knowledgeSources/index.js";
import { _getBetaKnowledgeSourcesOperations } from "./knowledgeSources/index.js";

/** Interface representing a Beta operations. */
export interface BetaOperations {
  /** Operations for managing knowledge bases (private preview). */
  knowledgeBases: BetaKnowledgeBasesOperations;
  /** Operations for managing knowledge sources (private preview). */
  knowledgeSources: BetaKnowledgeSourcesOperations;
  /** Operations for managing schedules. */
  schedules: BetaSchedulesOperations;
  /** Operations for managing routines. */
  routines: BetaRoutinesOperations;
  /** Operations for managing red team evaluations. */
  redTeams: BetaRedTeamsOperations;
  /** Operations for managing models. */
  models: BetaModelsOperations;
  /** Operations for managing memory stores. */
  memoryStores: BetaMemoryStoresOperations;
  /** Operations for managing evaluation insights. */
  insights: BetaInsightsOperations;
  /** Operations for managing evaluators. */
  evaluators: BetaEvaluatorsOperations;
  /** Operations for managing evaluation taxonomies. */
  evaluationTaxonomies: BetaEvaluationTaxonomiesOperations;
  /** Preview Live connections, stored Live conversations, and campaigns. */
  voiceAgents: BetaVoiceAgentsOperations;
}

export function _getBetaOperations(
  context: AIProjectContext,
  credential: TokenCredential,
  endpoint: string,
  getRealtimeClient: () => VoiceAgentRealtimeClient,
  tracingConfig?: ResolvedTracingConfig,
  liveOptions?: VoiceAgentLiveClientOptions,
): BetaOperations {
  return {
    knowledgeBases: _getBetaKnowledgeBasesOperations(context),
    knowledgeSources: _getBetaKnowledgeSourcesOperations(context),
    /** Operations for managing schedules. */
    schedules: _getBetaSchedulesOperations(context),
    /** Operations for managing routines. */
    routines: _getBetaRoutinesOperations(context),
    /** Operations for managing red team evaluations. */
    redTeams: _getBetaRedTeamsOperations(context),
    /** Operations for managing models. */
    models: _getBetaModelsOperations(context),
    /** Operations for managing memory stores. */
    memoryStores: _getBetaMemoryStoresOperations(context),
    /** Operations for managing evaluation insights. */
    insights: _getBetaInsightsOperations(context),
    /** Operations for managing evaluators. */
    evaluators: _getBetaEvaluatorsOperations(context),
    /** Operations for managing evaluation taxonomies. */
    evaluationTaxonomies: _getBetaEvaluationTaxonomiesOperations(context),
    /** Preview Live connections, stored Live conversations, and campaigns. */
    voiceAgents: _getBetaVoiceAgentsOperations(
      context,
      credential,
      endpoint,
      getRealtimeClient,
      tracingConfig,
      liveOptions,
    ),
  };
}
