// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { MigrateContext, MigrateClientOptionalParams } from "./api/index.js";
import { createMigrate } from "./api/index.js";
import type { AvsAssessedMachinesV2OperationsOperations } from "./classic/avsAssessedMachinesV2Operations/index.js";
import { _getAvsAssessedMachinesV2OperationsOperations } from "./classic/avsAssessedMachinesV2Operations/index.js";
import type { AvsAssessmentV2SummaryOperationsOperations } from "./classic/avsAssessmentV2SummaryOperations/index.js";
import { _getAvsAssessmentV2SummaryOperationsOperations } from "./classic/avsAssessmentV2SummaryOperations/index.js";
import type { AvsAssessmentsV2OperationsOperations } from "./classic/avsAssessmentsV2Operations/index.js";
import { _getAvsAssessmentsV2OperationsOperations } from "./classic/avsAssessmentsV2Operations/index.js";
import type { AvsGraphAssessmentOptionsOperationsOperations } from "./classic/avsGraphAssessmentOptionsOperations/index.js";
import { _getAvsGraphAssessmentOptionsOperationsOperations } from "./classic/avsGraphAssessmentOptionsOperations/index.js";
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
    this.avsGraphAssessmentOptionsOperations = _getAvsGraphAssessmentOptionsOperationsOperations(
      this._client,
    );
    this.avsAssessmentV2SummaryOperations = _getAvsAssessmentV2SummaryOperationsOperations(
      this._client,
    );
    this.avsAssessedMachinesV2Operations = _getAvsAssessedMachinesV2OperationsOperations(
      this._client,
    );
    this.avsAssessmentsV2Operations = _getAvsAssessmentsV2OperationsOperations(this._client);
  }

  /** The operation groups for avsGraphAssessmentOptionsOperations */
  public readonly avsGraphAssessmentOptionsOperations: AvsGraphAssessmentOptionsOperationsOperations;
  /** The operation groups for avsAssessmentV2SummaryOperations */
  public readonly avsAssessmentV2SummaryOperations: AvsAssessmentV2SummaryOperationsOperations;
  /** The operation groups for avsAssessedMachinesV2Operations */
  public readonly avsAssessedMachinesV2Operations: AvsAssessedMachinesV2OperationsOperations;
  /** The operation groups for avsAssessmentsV2Operations */
  public readonly avsAssessmentsV2Operations: AvsAssessmentsV2OperationsOperations;
}
