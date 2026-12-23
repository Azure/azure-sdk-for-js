// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { MigrateContext, MigrateClientOptionalParams } from "./api/index.js";
import { createMigrate } from "./api/index.js";
import type { AssessmentProjectSummaryOperationsOperations } from "./classic/assessmentProjectSummaryOperations/index.js";
import { _getAssessmentProjectSummaryOperationsOperations } from "./classic/assessmentProjectSummaryOperations/index.js";
import type { AssessmentProjectsOperationsOperations } from "./classic/assessmentProjectsOperations/index.js";
import { _getAssessmentProjectsOperationsOperations } from "./classic/assessmentProjectsOperations/index.js";
import type { OperationsOperations } from "./classic/operations/index.js";
import { _getOperationsOperations } from "./classic/operations/index.js";
import type { PrivateEndpointConnectionOperationsOperations } from "./classic/privateEndpointConnectionOperations/index.js";
import { _getPrivateEndpointConnectionOperationsOperations } from "./classic/privateEndpointConnectionOperations/index.js";
import type { PrivateLinkResourceOperationsOperations } from "./classic/privateLinkResourceOperations/index.js";
import { _getPrivateLinkResourceOperationsOperations } from "./classic/privateLinkResourceOperations/index.js";
import type { TokenCredential } from "@azure/core-auth";
import type { Pipeline } from "@azure/core-rest-pipeline";

export type { MigrateClientOptionalParams } from "./api/migrateContext.js";

/** Azure Migrate Resource Provider management API. */
export class MigrateClient {
  private _client: MigrateContext;
  /** The pipeline used by this client to make requests */
  public readonly pipeline: Pipeline;

  /** Azure Migrate Resource Provider management API. */
  constructor(
    credential: TokenCredential,
    subscriptionId: string,
    options: MigrateClientOptionalParams = {},
  ) {
    this._client = createMigrate(credential, subscriptionId, options);
    this.pipeline = this._client.pipeline;
    this.privateLinkResourceOperations = _getPrivateLinkResourceOperationsOperations(this._client);
    this.privateEndpointConnectionOperations = _getPrivateEndpointConnectionOperationsOperations(
      this._client,
    );
    this.assessmentProjectSummaryOperations = _getAssessmentProjectSummaryOperationsOperations(
      this._client,
    );
    this.assessmentProjectsOperations = _getAssessmentProjectsOperationsOperations(this._client);
    this.operations = _getOperationsOperations(this._client);
  }

  /** The operation groups for privateLinkResourceOperations */
  public readonly privateLinkResourceOperations: PrivateLinkResourceOperationsOperations;
  /** The operation groups for privateEndpointConnectionOperations */
  public readonly privateEndpointConnectionOperations: PrivateEndpointConnectionOperationsOperations;
  /** The operation groups for assessmentProjectSummaryOperations */
  public readonly assessmentProjectSummaryOperations: AssessmentProjectSummaryOperationsOperations;
  /** The operation groups for assessmentProjectsOperations */
  public readonly assessmentProjectsOperations: AssessmentProjectsOperationsOperations;
  /** The operation groups for operations */
  public readonly operations: OperationsOperations;
}
