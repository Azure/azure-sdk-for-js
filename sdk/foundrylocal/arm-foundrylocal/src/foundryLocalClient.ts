// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { FoundryLocalContext, FoundryLocalClientOptionalParams } from "./api/index.js";
import { createFoundryLocal } from "./api/index.js";
import type { ModelDeploymentsOperations } from "./classic/modelDeployments/index.js";
import { _getModelDeploymentsOperations } from "./classic/modelDeployments/index.js";
import type { ModelsServicesOperations } from "./classic/modelsServices/index.js";
import { _getModelsServicesOperations } from "./classic/modelsServices/index.js";
import type { OperationsOperations } from "./classic/operations/index.js";
import { _getOperationsOperations } from "./classic/operations/index.js";
import type { TokenCredential } from "@azure/core-auth";
import type { Pipeline } from "@azure/core-rest-pipeline";

export type { FoundryLocalClientOptionalParams } from "./api/foundryLocalContext.js";

/** Microsoft.FoundryLocal Resource Provider management API. */
export class FoundryLocalClient {
  private _client: FoundryLocalContext;
  /** The pipeline used by this client to make requests */
  public readonly pipeline: Pipeline;

  /** Microsoft.FoundryLocal Resource Provider management API. */
  constructor(
    credential: TokenCredential,
    subscriptionId: string,
    options: FoundryLocalClientOptionalParams = {},
  ) {
    this._client = createFoundryLocal(credential, subscriptionId, options);
    this.pipeline = this._client.pipeline;
    this.modelsServices = _getModelsServicesOperations(this._client);
    this.modelDeployments = _getModelDeploymentsOperations(this._client);
    this.operations = _getOperationsOperations(this._client);
  }

  /** The operation groups for modelsServices */
  public readonly modelsServices: ModelsServicesOperations;
  /** The operation groups for modelDeployments */
  public readonly modelDeployments: ModelDeploymentsOperations;
  /** The operation groups for operations */
  public readonly operations: OperationsOperations;
}
