// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type {
  MigrateWavesManagementContext,
  MigrateWavesManagementClientOptionalParams,
} from "./api/index.js";
import { createMigrateWavesManagement } from "./api/index.js";
import type { MigrateProjectsOperations } from "./classic/migrateProjects/index.js";
import { _getMigrateProjectsOperations } from "./classic/migrateProjects/index.js";
import type { MigrationEntitiesOperations } from "./classic/migrationEntities/index.js";
import { _getMigrationEntitiesOperations } from "./classic/migrationEntities/index.js";
import type { MigrationEntityGroupsOperations } from "./classic/migrationEntityGroups/index.js";
import { _getMigrationEntityGroupsOperations } from "./classic/migrationEntityGroups/index.js";
import type { OperationsOperations } from "./classic/operations/index.js";
import { _getOperationsOperations } from "./classic/operations/index.js";
import type { RunbookExecutionsOperations } from "./classic/runbookExecutions/index.js";
import { _getRunbookExecutionsOperations } from "./classic/runbookExecutions/index.js";
import type { RunbooksOperations } from "./classic/runbooks/index.js";
import { _getRunbooksOperations } from "./classic/runbooks/index.js";
import type { TasksOperations } from "./classic/tasks/index.js";
import { _getTasksOperations } from "./classic/tasks/index.js";
import type { WavesOperations } from "./classic/waves/index.js";
import { _getWavesOperations } from "./classic/waves/index.js";
import type { TokenCredential } from "@azure/core-auth";
import type { Pipeline } from "@azure/core-rest-pipeline";

export type { MigrateWavesManagementClientOptionalParams } from "./api/migrateWavesManagementContext.js";

/** Azure Migrate Resource Provider management API. */
export class MigrateWavesManagementClient {
  private _client: MigrateWavesManagementContext;
  /** The pipeline used by this client to make requests */
  public readonly pipeline: Pipeline;

  /** Azure Migrate Resource Provider management API. */
  constructor(
    credential: TokenCredential,
    subscriptionId: string,
    options: MigrateWavesManagementClientOptionalParams = {},
  ) {
    this._client = createMigrateWavesManagement(credential, subscriptionId, options);
    this.pipeline = this._client.pipeline;
    this.runbookExecutions = _getRunbookExecutionsOperations(this._client);
    this.runbooks = _getRunbooksOperations(this._client);
    this.tasks = _getTasksOperations(this._client);
    this.migrationEntityGroups = _getMigrationEntityGroupsOperations(this._client);
    this.migrationEntities = _getMigrationEntitiesOperations(this._client);
    this.waves = _getWavesOperations(this._client);
    this.migrateProjects = _getMigrateProjectsOperations(this._client);
    this.operations = _getOperationsOperations(this._client);
  }

  /** The operation groups for runbookExecutions */
  public readonly runbookExecutions: RunbookExecutionsOperations;
  /** The operation groups for runbooks */
  public readonly runbooks: RunbooksOperations;
  /** The operation groups for tasks */
  public readonly tasks: TasksOperations;
  /** The operation groups for migrationEntityGroups */
  public readonly migrationEntityGroups: MigrationEntityGroupsOperations;
  /** The operation groups for migrationEntities */
  public readonly migrationEntities: MigrationEntitiesOperations;
  /** The operation groups for waves */
  public readonly waves: WavesOperations;
  /** The operation groups for migrateProjects */
  public readonly migrateProjects: MigrateProjectsOperations;
  /** The operation groups for operations */
  public readonly operations: OperationsOperations;
}
