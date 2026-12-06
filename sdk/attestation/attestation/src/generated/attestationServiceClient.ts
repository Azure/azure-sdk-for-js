// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import {
  AttestationServiceContext,
  AttestationServiceClientOptionalParams,
  createAttestationService,
} from "./api/index.js";
import { AttestationOperations, _getAttestationOperations } from "./classic/attestation/index.js";
import {
  MetadataConfigurationOperations,
  _getMetadataConfigurationOperations,
} from "./classic/metadataConfiguration/index.js";
import { PolicyOperations, _getPolicyOperations } from "./classic/policy/index.js";
import {
  PolicyCertificatesOperations,
  _getPolicyCertificatesOperations,
} from "./classic/policyCertificates/index.js";
import {
  SigningCertificatesOperations,
  _getSigningCertificatesOperations,
} from "./classic/signingCertificates/index.js";
import {
  TcbBaselinesOperations,
  _getTcbBaselinesOperations,
} from "./classic/tcbBaselines/index.js";
import { TokenCredential } from "@azure/core-auth";
import { Pipeline } from "@azure/core-rest-pipeline";

export type { AttestationServiceClientOptionalParams } from "./api/attestationServiceContext.js";

export class AttestationServiceClient {
  private _client: AttestationServiceContext;
  /** The pipeline used by this client to make requests */
  public readonly pipeline: Pipeline;

  /** Describes the interface for the per-tenant enclave service. */
  constructor(
    endpointParam: string,
    credential: TokenCredential,
    options: AttestationServiceClientOptionalParams = {},
  ) {
    this._client = createAttestationService(endpointParam, credential, options);
    this.pipeline = this._client.pipeline;
    this.metadataConfiguration = _getMetadataConfigurationOperations(this._client);
    this.signingCertificates = _getSigningCertificatesOperations(this._client);
    this.tcbBaselines = _getTcbBaselinesOperations(this._client);
    this.attestation = _getAttestationOperations(this._client);
    this.policyCertificates = _getPolicyCertificatesOperations(this._client);
    this.policy = _getPolicyOperations(this._client);
  }

  /** The operation groups for metadataConfiguration */
  public readonly metadataConfiguration: MetadataConfigurationOperations;
  /** The operation groups for signingCertificates */
  public readonly signingCertificates: SigningCertificatesOperations;
  /** The operation groups for tcbBaselines */
  public readonly tcbBaselines: TcbBaselinesOperations;
  /** The operation groups for attestation */
  public readonly attestation: AttestationOperations;
  /** The operation groups for policyCertificates */
  public readonly policyCertificates: PolicyCertificatesOperations;
  /** The operation groups for policy */
  public readonly policy: PolicyOperations;
}
