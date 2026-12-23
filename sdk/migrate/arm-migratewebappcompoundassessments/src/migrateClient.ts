// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { MigrateContext, MigrateClientOptionalParams } from "./api/index.js";
import { createMigrate } from "./api/index.js";
import type { CompoundAssessmentOperationsOperations } from "./classic/compoundAssessmentOperations/index.js";
import { _getCompoundAssessmentOperationsOperations } from "./classic/compoundAssessmentOperations/index.js";
import type { CompoundAssessmentSummaryOperationsOperations } from "./classic/compoundAssessmentSummaryOperations/index.js";
import { _getCompoundAssessmentSummaryOperationsOperations } from "./classic/compoundAssessmentSummaryOperations/index.js";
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
    this.compoundAssessmentSummaryOperations = _getCompoundAssessmentSummaryOperationsOperations(
      this._client,
    );
    this.compoundAssessmentOperations = _getCompoundAssessmentOperationsOperations(this._client);
  }

  /** The operation groups for compoundAssessmentSummaryOperations */
  public readonly compoundAssessmentSummaryOperations: CompoundAssessmentSummaryOperationsOperations;
  /** The operation groups for compoundAssessmentOperations */
  public readonly compoundAssessmentOperations: CompoundAssessmentOperationsOperations;
}
