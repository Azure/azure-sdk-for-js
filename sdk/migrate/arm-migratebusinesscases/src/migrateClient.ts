// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { MigrateContext, MigrateClientOptionalParams } from "./api/index.js";
import { createMigrate } from "./api/index.js";
import type { BusinessCaseAvsSummaryOperationsOperations } from "./classic/businessCaseAvsSummaryOperations/index.js";
import { _getBusinessCaseAvsSummaryOperationsOperations } from "./classic/businessCaseAvsSummaryOperations/index.js";
import type { BusinessCaseIaasSummaryOperationsOperations } from "./classic/businessCaseIaasSummaryOperations/index.js";
import { _getBusinessCaseIaasSummaryOperationsOperations } from "./classic/businessCaseIaasSummaryOperations/index.js";
import type { BusinessCaseOperationsOperations } from "./classic/businessCaseOperations/index.js";
import { _getBusinessCaseOperationsOperations } from "./classic/businessCaseOperations/index.js";
import type { BusinessCaseOverviewSummaryOperationsOperations } from "./classic/businessCaseOverviewSummaryOperations/index.js";
import { _getBusinessCaseOverviewSummaryOperationsOperations } from "./classic/businessCaseOverviewSummaryOperations/index.js";
import type { BusinessCasePaasSummaryOperationsOperations } from "./classic/businessCasePaasSummaryOperations/index.js";
import { _getBusinessCasePaasSummaryOperationsOperations } from "./classic/businessCasePaasSummaryOperations/index.js";
import type { EvaluatedAvsMachinesOperationsOperations } from "./classic/evaluatedAvsMachinesOperations/index.js";
import { _getEvaluatedAvsMachinesOperationsOperations } from "./classic/evaluatedAvsMachinesOperations/index.js";
import type { EvaluatedMachinesOperationsOperations } from "./classic/evaluatedMachinesOperations/index.js";
import { _getEvaluatedMachinesOperationsOperations } from "./classic/evaluatedMachinesOperations/index.js";
import type { EvaluatedSqlEntitiesOperationsOperations } from "./classic/evaluatedSqlEntitiesOperations/index.js";
import { _getEvaluatedSqlEntitiesOperationsOperations } from "./classic/evaluatedSqlEntitiesOperations/index.js";
import type { EvaluatedWebAppsOperationsOperations } from "./classic/evaluatedWebAppsOperations/index.js";
import { _getEvaluatedWebAppsOperationsOperations } from "./classic/evaluatedWebAppsOperations/index.js";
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
    this.evaluatedAvsMachinesOperations = _getEvaluatedAvsMachinesOperationsOperations(
      this._client,
    );
    this.evaluatedWebAppsOperations = _getEvaluatedWebAppsOperationsOperations(this._client);
    this.evaluatedSqlEntitiesOperations = _getEvaluatedSqlEntitiesOperationsOperations(
      this._client,
    );
    this.evaluatedMachinesOperations = _getEvaluatedMachinesOperationsOperations(this._client);
    this.businessCaseAvsSummaryOperations = _getBusinessCaseAvsSummaryOperationsOperations(
      this._client,
    );
    this.businessCaseOverviewSummaryOperations =
      _getBusinessCaseOverviewSummaryOperationsOperations(this._client);
    this.businessCasePaasSummaryOperations = _getBusinessCasePaasSummaryOperationsOperations(
      this._client,
    );
    this.businessCaseIaasSummaryOperations = _getBusinessCaseIaasSummaryOperationsOperations(
      this._client,
    );
    this.businessCaseOperations = _getBusinessCaseOperationsOperations(this._client);
  }

  /** The operation groups for evaluatedAvsMachinesOperations */
  public readonly evaluatedAvsMachinesOperations: EvaluatedAvsMachinesOperationsOperations;
  /** The operation groups for evaluatedWebAppsOperations */
  public readonly evaluatedWebAppsOperations: EvaluatedWebAppsOperationsOperations;
  /** The operation groups for evaluatedSqlEntitiesOperations */
  public readonly evaluatedSqlEntitiesOperations: EvaluatedSqlEntitiesOperationsOperations;
  /** The operation groups for evaluatedMachinesOperations */
  public readonly evaluatedMachinesOperations: EvaluatedMachinesOperationsOperations;
  /** The operation groups for businessCaseAvsSummaryOperations */
  public readonly businessCaseAvsSummaryOperations: BusinessCaseAvsSummaryOperationsOperations;
  /** The operation groups for businessCaseOverviewSummaryOperations */
  public readonly businessCaseOverviewSummaryOperations: BusinessCaseOverviewSummaryOperationsOperations;
  /** The operation groups for businessCasePaasSummaryOperations */
  public readonly businessCasePaasSummaryOperations: BusinessCasePaasSummaryOperationsOperations;
  /** The operation groups for businessCaseIaasSummaryOperations */
  public readonly businessCaseIaasSummaryOperations: BusinessCaseIaasSummaryOperationsOperations;
  /** The operation groups for businessCaseOperations */
  public readonly businessCaseOperations: BusinessCaseOperationsOperations;
}
