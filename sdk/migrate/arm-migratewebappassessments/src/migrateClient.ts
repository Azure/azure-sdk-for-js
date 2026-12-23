// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { MigrateContext, MigrateClientOptionalParams } from "./api/index.js";
import { createMigrate } from "./api/index.js";
import type { AssessedWebAppsV3OperationsOperations } from "./classic/assessedWebAppsV3Operations/index.js";
import { _getAssessedWebAppsV3OperationsOperations } from "./classic/assessedWebAppsV3Operations/index.js";
import type { WebAppAssessmentV3OperationsOperations } from "./classic/webAppAssessmentV3Operations/index.js";
import { _getWebAppAssessmentV3OperationsOperations } from "./classic/webAppAssessmentV3Operations/index.js";
import type { WebAppAssessmentV3SummaryOperationsOperations } from "./classic/webAppAssessmentV3SummaryOperations/index.js";
import { _getWebAppAssessmentV3SummaryOperationsOperations } from "./classic/webAppAssessmentV3SummaryOperations/index.js";
import type { WebAppGraphAssessmentOptionsOperationsOperations } from "./classic/webAppGraphAssessmentOptionsOperations/index.js";
import { _getWebAppGraphAssessmentOptionsOperationsOperations } from "./classic/webAppGraphAssessmentOptionsOperations/index.js";
import type { WebAppServicePlansOperationsOperations } from "./classic/webAppServicePlansOperations/index.js";
import { _getWebAppServicePlansOperationsOperations } from "./classic/webAppServicePlansOperations/index.js";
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
    this.webAppGraphAssessmentOptionsOperations =
      _getWebAppGraphAssessmentOptionsOperationsOperations(this._client);
    this.assessedWebAppsV3Operations = _getAssessedWebAppsV3OperationsOperations(this._client);
    this.webAppServicePlansOperations = _getWebAppServicePlansOperationsOperations(this._client);
    this.webAppAssessmentV3SummaryOperations = _getWebAppAssessmentV3SummaryOperationsOperations(
      this._client,
    );
    this.webAppAssessmentV3Operations = _getWebAppAssessmentV3OperationsOperations(this._client);
  }

  /** The operation groups for webAppGraphAssessmentOptionsOperations */
  public readonly webAppGraphAssessmentOptionsOperations: WebAppGraphAssessmentOptionsOperationsOperations;
  /** The operation groups for assessedWebAppsV3Operations */
  public readonly assessedWebAppsV3Operations: AssessedWebAppsV3OperationsOperations;
  /** The operation groups for webAppServicePlansOperations */
  public readonly webAppServicePlansOperations: WebAppServicePlansOperationsOperations;
  /** The operation groups for webAppAssessmentV3SummaryOperations */
  public readonly webAppAssessmentV3SummaryOperations: WebAppAssessmentV3SummaryOperationsOperations;
  /** The operation groups for webAppAssessmentV3Operations */
  public readonly webAppAssessmentV3Operations: WebAppAssessmentV3OperationsOperations;
}
