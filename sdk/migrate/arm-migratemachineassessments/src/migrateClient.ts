// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { MigrateContext, MigrateClientOptionalParams } from "./api/index.js";
import { createMigrate } from "./api/index.js";
import type { AssessedMachinesV2OperationsOperations } from "./classic/assessedMachinesV2Operations/index.js";
import { _getAssessedMachinesV2OperationsOperations } from "./classic/assessedMachinesV2Operations/index.js";
import type { MachineAssessmentV2SummaryOperationsOperations } from "./classic/machineAssessmentV2SummaryOperations/index.js";
import { _getMachineAssessmentV2SummaryOperationsOperations } from "./classic/machineAssessmentV2SummaryOperations/index.js";
import type { MachineAssessmentsV2OperationsOperations } from "./classic/machineAssessmentsV2Operations/index.js";
import { _getMachineAssessmentsV2OperationsOperations } from "./classic/machineAssessmentsV2Operations/index.js";
import type { MachineGraphAssessmentOptionsOperationsOperations } from "./classic/machineGraphAssessmentOptionsOperations/index.js";
import { _getMachineGraphAssessmentOptionsOperationsOperations } from "./classic/machineGraphAssessmentOptionsOperations/index.js";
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
    this.machineGraphAssessmentOptionsOperations =
      _getMachineGraphAssessmentOptionsOperationsOperations(this._client);
    this.machineAssessmentV2SummaryOperations = _getMachineAssessmentV2SummaryOperationsOperations(
      this._client,
    );
    this.assessedMachinesV2Operations = _getAssessedMachinesV2OperationsOperations(this._client);
    this.machineAssessmentsV2Operations = _getMachineAssessmentsV2OperationsOperations(
      this._client,
    );
  }

  /** The operation groups for machineGraphAssessmentOptionsOperations */
  public readonly machineGraphAssessmentOptionsOperations: MachineGraphAssessmentOptionsOperationsOperations;
  /** The operation groups for machineAssessmentV2SummaryOperations */
  public readonly machineAssessmentV2SummaryOperations: MachineAssessmentV2SummaryOperationsOperations;
  /** The operation groups for assessedMachinesV2Operations */
  public readonly assessedMachinesV2Operations: AssessedMachinesV2OperationsOperations;
  /** The operation groups for machineAssessmentsV2Operations */
  public readonly machineAssessmentsV2Operations: MachineAssessmentsV2OperationsOperations;
}
