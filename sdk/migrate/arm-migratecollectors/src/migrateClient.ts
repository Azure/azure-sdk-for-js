// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { MigrateContext, MigrateClientOptionalParams } from "./api/index.js";
import { createMigrate } from "./api/index.js";
import type { HypervCollectorsOperationsOperations } from "./classic/hypervCollectorsOperations/index.js";
import { _getHypervCollectorsOperationsOperations } from "./classic/hypervCollectorsOperations/index.js";
import type { ImportCollectorsOperationsOperations } from "./classic/importCollectorsOperations/index.js";
import { _getImportCollectorsOperationsOperations } from "./classic/importCollectorsOperations/index.js";
import type { ImportSqlCollectorOperationsOperations } from "./classic/importSqlCollectorOperations/index.js";
import { _getImportSqlCollectorOperationsOperations } from "./classic/importSqlCollectorOperations/index.js";
import type { ServerCollectorsOperationsOperations } from "./classic/serverCollectorsOperations/index.js";
import { _getServerCollectorsOperationsOperations } from "./classic/serverCollectorsOperations/index.js";
import type { SqlCollectorOperationsOperations } from "./classic/sqlCollectorOperations/index.js";
import { _getSqlCollectorOperationsOperations } from "./classic/sqlCollectorOperations/index.js";
import type { VmwareCollectorsOperationsOperations } from "./classic/vmwareCollectorsOperations/index.js";
import { _getVmwareCollectorsOperationsOperations } from "./classic/vmwareCollectorsOperations/index.js";
import type { WebAppCollectorOperationsOperations } from "./classic/webAppCollectorOperations/index.js";
import { _getWebAppCollectorOperationsOperations } from "./classic/webAppCollectorOperations/index.js";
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
    this.webAppCollectorOperations = _getWebAppCollectorOperationsOperations(this._client);
    this.importSqlCollectorOperations = _getImportSqlCollectorOperationsOperations(this._client);
    this.sqlCollectorOperations = _getSqlCollectorOperationsOperations(this._client);
    this.importCollectorsOperations = _getImportCollectorsOperationsOperations(this._client);
    this.serverCollectorsOperations = _getServerCollectorsOperationsOperations(this._client);
    this.vmwareCollectorsOperations = _getVmwareCollectorsOperationsOperations(this._client);
    this.hypervCollectorsOperations = _getHypervCollectorsOperationsOperations(this._client);
  }

  /** The operation groups for webAppCollectorOperations */
  public readonly webAppCollectorOperations: WebAppCollectorOperationsOperations;
  /** The operation groups for importSqlCollectorOperations */
  public readonly importSqlCollectorOperations: ImportSqlCollectorOperationsOperations;
  /** The operation groups for sqlCollectorOperations */
  public readonly sqlCollectorOperations: SqlCollectorOperationsOperations;
  /** The operation groups for importCollectorsOperations */
  public readonly importCollectorsOperations: ImportCollectorsOperationsOperations;
  /** The operation groups for serverCollectorsOperations */
  public readonly serverCollectorsOperations: ServerCollectorsOperationsOperations;
  /** The operation groups for vmwareCollectorsOperations */
  public readonly vmwareCollectorsOperations: VmwareCollectorsOperationsOperations;
  /** The operation groups for hypervCollectorsOperations */
  public readonly hypervCollectorsOperations: HypervCollectorsOperationsOperations;
}
