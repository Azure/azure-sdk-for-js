// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { Windows365Context, Windows365ClientOptionalParams } from "./api/index.js";
import { createWindows365 } from "./api/index.js";
import type { OperationsOperations } from "./classic/operations/index.js";
import { _getOperationsOperations } from "./classic/operations/index.js";
import type { ServiceConnectorOperations } from "./classic/serviceConnector/index.js";
import { _getServiceConnectorOperations } from "./classic/serviceConnector/index.js";
import type { TokenCredential } from "@azure/core-auth";
import type { Pipeline } from "@azure/core-rest-pipeline";

export type { Windows365ClientOptionalParams } from "./api/windows365Context.js";

export class Windows365Client {
  private _client: Windows365Context;
  /** The pipeline used by this client to make requests */
  public readonly pipeline: Pipeline;

  /** Windows 365 Resource Provider management API. */
  constructor(
    credential: TokenCredential,
    subscriptionId: string,
    options: Windows365ClientOptionalParams = {},
  ) {
    this._client = createWindows365(credential, subscriptionId, options);
    this.pipeline = this._client.pipeline;
    this.serviceConnector = _getServiceConnectorOperations(this._client);
    this.operations = _getOperationsOperations(this._client);
  }

  /** The operation groups for serviceConnector */
  public readonly serviceConnector: ServiceConnectorOperations;
  /** The operation groups for operations */
  public readonly operations: OperationsOperations;
}
