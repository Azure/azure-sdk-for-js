// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { AIProjectContext } from "../../api/aiProjectContext.js";
import {
  BetaEvaluationTaxonomiesOperations,
  _getBetaEvaluationTaxonomiesOperations,
} from "./evaluationTaxonomies/index.js";
import { BetaEvaluatorsOperations, _getBetaEvaluatorsOperations } from "./evaluators/index.js";
import { BetaInsightsOperations, _getBetaInsightsOperations } from "./insights/index.js";
import {
  BetaMemoryStoresOperations,
  _getBetaMemoryStoresOperations,
} from "./memoryStores/index.js";
import { BetaModelsOperations, _getBetaModelsOperations } from "./models/index.js";
import { BetaRedTeamsOperations, _getBetaRedTeamsOperations } from "./redTeams/index.js";
import { BetaRoutinesOperations, _getBetaRoutinesOperations } from "./routines/index.js";
import { BetaSchedulesOperations, _getBetaSchedulesOperations } from "./schedules/index.js";
import {
  BetaTrainingJobsOperations,
  _getBetaTrainingJobsOperations,
} from "./trainingJobs/index.js";
import { BetaVoiceAgentsOperations, _getBetaVoiceAgentsOperations } from "./voiceAgents/index.js";

/** Interface representing a Beta operations. */
export interface BetaOperations {
  schedules: BetaSchedulesOperations;
  routines: BetaRoutinesOperations;
  redTeams: BetaRedTeamsOperations;
  models: BetaModelsOperations;
  memoryStores: BetaMemoryStoresOperations;
  insights: BetaInsightsOperations;
  evaluators: BetaEvaluatorsOperations;
  evaluationTaxonomies: BetaEvaluationTaxonomiesOperations;
  trainingJobs: BetaTrainingJobsOperations;
  voiceAgents: BetaVoiceAgentsOperations;
}

export function _getBetaOperations(context: AIProjectContext): BetaOperations {
  return {
    schedules: _getBetaSchedulesOperations(context),
    routines: _getBetaRoutinesOperations(context),
    redTeams: _getBetaRedTeamsOperations(context),
    models: _getBetaModelsOperations(context),
    memoryStores: _getBetaMemoryStoresOperations(context),
    insights: _getBetaInsightsOperations(context),
    evaluators: _getBetaEvaluatorsOperations(context),
    evaluationTaxonomies: _getBetaEvaluationTaxonomiesOperations(context),
    trainingJobs: _getBetaTrainingJobsOperations(context),
    voiceAgents: _getBetaVoiceAgentsOperations(context),
  };
}
