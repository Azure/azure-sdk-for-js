// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { MigrateContext, MigrateClientOptionalParams } from "./api/index.js";
import { createMigrate } from "./api/index.js";
import type { HeterogeneousAssessmentOperationsOperations } from "./classic/heterogeneousAssessmentOperations/index.js";
import { _getHeterogeneousAssessmentOperationsOperations } from "./classic/heterogeneousAssessmentOperations/index.js";
import type { HeterogeneousAssessmentSummaryOperationsOperations } from "./classic/heterogeneousAssessmentSummaryOperations/index.js";
import { _getHeterogeneousAssessmentSummaryOperationsOperations } from "./classic/heterogeneousAssessmentSummaryOperations/index.js";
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
    this.heterogeneousAssessmentSummaryOperations =
      _getHeterogeneousAssessmentSummaryOperationsOperations(this._client);
    this.heterogeneousAssessmentOperations = _getHeterogeneousAssessmentOperationsOperations(
      this._client,
    );
  }

  /** The operation groups for heterogeneousAssessmentSummaryOperations */
  public readonly heterogeneousAssessmentSummaryOperations: HeterogeneousAssessmentSummaryOperationsOperations;
  /** The operation groups for heterogeneousAssessmentOperations */
  public readonly heterogeneousAssessmentOperations: HeterogeneousAssessmentOperationsOperations;
}
