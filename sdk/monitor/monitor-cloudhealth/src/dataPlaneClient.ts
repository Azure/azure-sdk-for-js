// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { DataPlaneContext, DataPlaneClientOptionalParams } from "./api/index.js";
import { createDataPlane } from "./api/index.js";
import type { DataAnnotationsOperations } from "./classic/dataAnnotations/index.js";
import { _getDataAnnotationsOperations } from "./classic/dataAnnotations/index.js";
import type { EntityOperations } from "./classic/entity/index.js";
import { _getEntityOperations } from "./classic/entity/index.js";
import type { EntityHealthAnalysisOperations } from "./classic/entityHealthAnalysis/index.js";
import { _getEntityHealthAnalysisOperations } from "./classic/entityHealthAnalysis/index.js";
import type { EntityHealthStateHistoryOperations } from "./classic/entityHealthStateHistory/index.js";
import { _getEntityHealthStateHistoryOperations } from "./classic/entityHealthStateHistory/index.js";
import type { EntityTransitionHistoryOperations } from "./classic/entityTransitionHistory/index.js";
import { _getEntityTransitionHistoryOperations } from "./classic/entityTransitionHistory/index.js";
import type { HealthReportIngestionOperations } from "./classic/healthReportIngestion/index.js";
import { _getHealthReportIngestionOperations } from "./classic/healthReportIngestion/index.js";
import type { ModelOperations } from "./classic/model/index.js";
import { _getModelOperations } from "./classic/model/index.js";
import type { SignalHistoryOperations } from "./classic/signalHistory/index.js";
import { _getSignalHistoryOperations } from "./classic/signalHistory/index.js";
import type { TokenCredential } from "@azure/core-auth";
import type { Pipeline } from "@azure/core-rest-pipeline";

export type { DataPlaneClientOptionalParams } from "./api/dataPlaneContext.js";

export class DataPlaneClient {
  private _client: DataPlaneContext;
  /** The pipeline used by this client to make requests */
  public readonly pipeline: Pipeline;

  constructor(
    endpointParam: string,
    credential: TokenCredential,
    options: DataPlaneClientOptionalParams = {},
  ) {
    this._client = createDataPlane(endpointParam, credential, options);
    this.pipeline = this._client.pipeline;
    this.healthReportIngestion = _getHealthReportIngestionOperations(this._client);
    this.dataAnnotations = _getDataAnnotationsOperations(this._client);
    this.signalHistory = _getSignalHistoryOperations(this._client);
    this.entityHealthAnalysis = _getEntityHealthAnalysisOperations(this._client);
    this.entityHealthStateHistory = _getEntityHealthStateHistoryOperations(this._client);
    this.entity = _getEntityOperations(this._client);
    this.entityTransitionHistory = _getEntityTransitionHistoryOperations(this._client);
    this.model = _getModelOperations(this._client);
  }

  /** The operation groups for healthReportIngestion */
  public readonly healthReportIngestion: HealthReportIngestionOperations;
  /** The operation groups for dataAnnotations */
  public readonly dataAnnotations: DataAnnotationsOperations;
  /** The operation groups for signalHistory */
  public readonly signalHistory: SignalHistoryOperations;
  /** The operation groups for entityHealthAnalysis */
  public readonly entityHealthAnalysis: EntityHealthAnalysisOperations;
  /** The operation groups for entityHealthStateHistory */
  public readonly entityHealthStateHistory: EntityHealthStateHistoryOperations;
  /** The operation groups for entity */
  public readonly entity: EntityOperations;
  /** The operation groups for entityTransitionHistory */
  public readonly entityTransitionHistory: EntityTransitionHistoryOperations;
  /** The operation groups for model */
  public readonly model: ModelOperations;
}
