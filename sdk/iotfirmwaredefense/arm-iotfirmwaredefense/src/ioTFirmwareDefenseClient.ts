// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type {
  IoTFirmwareDefenseContext,
  IoTFirmwareDefenseClientOptionalParams,
} from "./api/index.js";
import { createIoTFirmwareDefense } from "./api/index.js";
import type { BinaryHardeningOperations } from "./classic/binaryHardening/index.js";
import { _getBinaryHardeningOperations } from "./classic/binaryHardening/index.js";
import type { CryptoCertificatesOperations } from "./classic/cryptoCertificates/index.js";
import { _getCryptoCertificatesOperations } from "./classic/cryptoCertificates/index.js";
import type { CryptoKeysOperations } from "./classic/cryptoKeys/index.js";
import { _getCryptoKeysOperations } from "./classic/cryptoKeys/index.js";
import type { CvesOperations } from "./classic/cves/index.js";
import { _getCvesOperations } from "./classic/cves/index.js";
import type { FirmwaresOperations } from "./classic/firmwares/index.js";
import { _getFirmwaresOperations } from "./classic/firmwares/index.js";
import type { LatestCvesOperations } from "./classic/latestCves/index.js";
import { _getLatestCvesOperations } from "./classic/latestCves/index.js";
import type { OperationsOperations } from "./classic/operations/index.js";
import { _getOperationsOperations } from "./classic/operations/index.js";
import type { PasswordHashesOperations } from "./classic/passwordHashes/index.js";
import { _getPasswordHashesOperations } from "./classic/passwordHashes/index.js";
import type { SbomComponentsOperations } from "./classic/sbomComponents/index.js";
import { _getSbomComponentsOperations } from "./classic/sbomComponents/index.js";
import type { SummariesOperations } from "./classic/summaries/index.js";
import { _getSummariesOperations } from "./classic/summaries/index.js";
import type { UnsafeFunctionCallsOperations } from "./classic/unsafeFunctionCalls/index.js";
import { _getUnsafeFunctionCallsOperations } from "./classic/unsafeFunctionCalls/index.js";
import type { UsageMetricsOperations } from "./classic/usageMetrics/index.js";
import { _getUsageMetricsOperations } from "./classic/usageMetrics/index.js";
import type { WorkspacesOperations } from "./classic/workspaces/index.js";
import { _getWorkspacesOperations } from "./classic/workspaces/index.js";
import type { TokenCredential } from "@azure/core-auth";
import type { Pipeline } from "@azure/core-rest-pipeline";

export type { IoTFirmwareDefenseClientOptionalParams } from "./api/ioTFirmwareDefenseContext.js";

/** Firmware & IoT Security REST API */
export class IoTFirmwareDefenseClient {
  private _client: IoTFirmwareDefenseContext;
  /** The pipeline used by this client to make requests */
  public readonly pipeline: Pipeline;

  /** Firmware & IoT Security REST API */
  constructor(
    credential: TokenCredential,
    subscriptionId: string,
    options: IoTFirmwareDefenseClientOptionalParams = {},
  ) {
    this._client = createIoTFirmwareDefense(credential, subscriptionId, options);
    this.pipeline = this._client.pipeline;
    this.unsafeFunctionCalls = _getUnsafeFunctionCallsOperations(this._client);
    this.usageMetrics = _getUsageMetricsOperations(this._client);
    this.summaries = _getSummariesOperations(this._client);
    this.sbomComponents = _getSbomComponentsOperations(this._client);
    this.passwordHashes = _getPasswordHashesOperations(this._client);
    this.latestCves = _getLatestCvesOperations(this._client);
    this.cves = _getCvesOperations(this._client);
    this.cryptoKeys = _getCryptoKeysOperations(this._client);
    this.cryptoCertificates = _getCryptoCertificatesOperations(this._client);
    this.binaryHardening = _getBinaryHardeningOperations(this._client);
    this.workspaces = _getWorkspacesOperations(this._client);
    this.firmwares = _getFirmwaresOperations(this._client);
    this.operations = _getOperationsOperations(this._client);
  }

  /** The operation groups for unsafeFunctionCalls */
  public readonly unsafeFunctionCalls: UnsafeFunctionCallsOperations;
  /** The operation groups for usageMetrics */
  public readonly usageMetrics: UsageMetricsOperations;
  /** The operation groups for summaries */
  public readonly summaries: SummariesOperations;
  /** The operation groups for sbomComponents */
  public readonly sbomComponents: SbomComponentsOperations;
  /** The operation groups for passwordHashes */
  public readonly passwordHashes: PasswordHashesOperations;
  /** The operation groups for latestCves */
  public readonly latestCves: LatestCvesOperations;
  /** The operation groups for cves */
  public readonly cves: CvesOperations;
  /** The operation groups for cryptoKeys */
  public readonly cryptoKeys: CryptoKeysOperations;
  /** The operation groups for cryptoCertificates */
  public readonly cryptoCertificates: CryptoCertificatesOperations;
  /** The operation groups for binaryHardening */
  public readonly binaryHardening: BinaryHardeningOperations;
  /** The operation groups for workspaces */
  public readonly workspaces: WorkspacesOperations;
  /** The operation groups for firmwares */
  public readonly firmwares: FirmwaresOperations;
  /** The operation groups for operations */
  public readonly operations: OperationsOperations;
}
