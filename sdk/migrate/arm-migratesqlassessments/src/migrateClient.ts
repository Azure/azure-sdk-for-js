// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { MigrateContext, MigrateClientOptionalParams } from "./api/index.js";
import { createMigrate } from "./api/index.js";
import type { AssessedSqlDatabaseV3OperationsOperations } from "./classic/assessedSqlDatabaseV3Operations/index.js";
import { _getAssessedSqlDatabaseV3OperationsOperations } from "./classic/assessedSqlDatabaseV3Operations/index.js";
import type { AssessedSqlInstanceV3OperationsOperations } from "./classic/assessedSqlInstanceV3Operations/index.js";
import { _getAssessedSqlInstanceV3OperationsOperations } from "./classic/assessedSqlInstanceV3Operations/index.js";
import type { AssessedSqlMachinesV3OperationsOperations } from "./classic/assessedSqlMachinesV3Operations/index.js";
import { _getAssessedSqlMachinesV3OperationsOperations } from "./classic/assessedSqlMachinesV3Operations/index.js";
import type { SqlAssessmentV3OperationsOperations } from "./classic/sqlAssessmentV3Operations/index.js";
import { _getSqlAssessmentV3OperationsOperations } from "./classic/sqlAssessmentV3Operations/index.js";
import type { SqlAssessmentV3SummaryOperationsOperations } from "./classic/sqlAssessmentV3SummaryOperations/index.js";
import { _getSqlAssessmentV3SummaryOperationsOperations } from "./classic/sqlAssessmentV3SummaryOperations/index.js";
import type { SqlGraphAssessmentOptionsOperationsOperations } from "./classic/sqlGraphAssessmentOptionsOperations/index.js";
import { _getSqlGraphAssessmentOptionsOperationsOperations } from "./classic/sqlGraphAssessmentOptionsOperations/index.js";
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
    this.sqlGraphAssessmentOptionsOperations = _getSqlGraphAssessmentOptionsOperationsOperations(
      this._client,
    );
    this.sqlAssessmentV3SummaryOperations = _getSqlAssessmentV3SummaryOperationsOperations(
      this._client,
    );
    this.assessedSqlDatabaseV3Operations = _getAssessedSqlDatabaseV3OperationsOperations(
      this._client,
    );
    this.assessedSqlInstanceV3Operations = _getAssessedSqlInstanceV3OperationsOperations(
      this._client,
    );
    this.assessedSqlMachinesV3Operations = _getAssessedSqlMachinesV3OperationsOperations(
      this._client,
    );
    this.sqlAssessmentV3Operations = _getSqlAssessmentV3OperationsOperations(this._client);
  }

  /** The operation groups for sqlGraphAssessmentOptionsOperations */
  public readonly sqlGraphAssessmentOptionsOperations: SqlGraphAssessmentOptionsOperationsOperations;
  /** The operation groups for sqlAssessmentV3SummaryOperations */
  public readonly sqlAssessmentV3SummaryOperations: SqlAssessmentV3SummaryOperationsOperations;
  /** The operation groups for assessedSqlDatabaseV3Operations */
  public readonly assessedSqlDatabaseV3Operations: AssessedSqlDatabaseV3OperationsOperations;
  /** The operation groups for assessedSqlInstanceV3Operations */
  public readonly assessedSqlInstanceV3Operations: AssessedSqlInstanceV3OperationsOperations;
  /** The operation groups for assessedSqlMachinesV3Operations */
  public readonly assessedSqlMachinesV3Operations: AssessedSqlMachinesV3OperationsOperations;
  /** The operation groups for sqlAssessmentV3Operations */
  public readonly sqlAssessmentV3Operations: SqlAssessmentV3OperationsOperations;
}
