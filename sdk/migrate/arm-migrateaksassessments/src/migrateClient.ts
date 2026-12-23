// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { MigrateContext, MigrateClientOptionalParams } from "./api/index.js";
import { createMigrate } from "./api/index.js";
import type { AKSAssessmentOperationsOperations } from "./classic/aksAssessmentOperations/index.js";
import { _getAKSAssessmentOperationsOperations } from "./classic/aksAssessmentOperations/index.js";
import type { AKSClusterOperationsOperations } from "./classic/aksClusterOperations/index.js";
import { _getAKSClusterOperationsOperations } from "./classic/aksClusterOperations/index.js";
import type { AKSCostDetailOperationsOperations } from "./classic/aksCostDetailOperations/index.js";
import { _getAKSCostDetailOperationsOperations } from "./classic/aksCostDetailOperations/index.js";
import type { AKSOptionsOperationsOperations } from "./classic/aksOptionsOperations/index.js";
import { _getAKSOptionsOperationsOperations } from "./classic/aksOptionsOperations/index.js";
import type { AKSSummaryOperationsOperations } from "./classic/aksSummaryOperations/index.js";
import { _getAKSSummaryOperationsOperations } from "./classic/aksSummaryOperations/index.js";
import type { AssessedWebApplicationOperationsOperations } from "./classic/assessedWebApplicationOperations/index.js";
import { _getAssessedWebApplicationOperationsOperations } from "./classic/assessedWebApplicationOperations/index.js";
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
    this.aksCostDetailOperations = _getAKSCostDetailOperationsOperations(this._client);
    this.aksClusterOperations = _getAKSClusterOperationsOperations(this._client);
    this.aksSummaryOperations = _getAKSSummaryOperationsOperations(this._client);
    this.aksOptionsOperations = _getAKSOptionsOperationsOperations(this._client);
    this.assessedWebApplicationOperations = _getAssessedWebApplicationOperationsOperations(
      this._client,
    );
    this.aksAssessmentOperations = _getAKSAssessmentOperationsOperations(this._client);
  }

  /** The operation groups for aksCostDetailOperations */
  public readonly aksCostDetailOperations: AKSCostDetailOperationsOperations;
  /** The operation groups for aksClusterOperations */
  public readonly aksClusterOperations: AKSClusterOperationsOperations;
  /** The operation groups for aksSummaryOperations */
  public readonly aksSummaryOperations: AKSSummaryOperationsOperations;
  /** The operation groups for aksOptionsOperations */
  public readonly aksOptionsOperations: AKSOptionsOperationsOperations;
  /** The operation groups for assessedWebApplicationOperations */
  public readonly assessedWebApplicationOperations: AssessedWebApplicationOperationsOperations;
  /** The operation groups for aksAssessmentOperations */
  public readonly aksAssessmentOperations: AKSAssessmentOperationsOperations;
}
