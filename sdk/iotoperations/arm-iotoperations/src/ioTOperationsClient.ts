// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { IoTOperationsContext, IoTOperationsClientOptionalParams } from "./api/index.js";
import { createIoTOperations } from "./api/index.js";
import type { AioApplicationConfigurationOperations } from "./classic/aioApplicationConfiguration/index.js";
import { _getAioApplicationConfigurationOperations } from "./classic/aioApplicationConfiguration/index.js";
import type { AioApplicationConfigurationV1Operations } from "./classic/aioApplicationConfigurationV1/index.js";
import { _getAioApplicationConfigurationV1Operations } from "./classic/aioApplicationConfigurationV1/index.js";
import type { AioApplicationDefinitionOperations } from "./classic/aioApplicationDefinition/index.js";
import { _getAioApplicationDefinitionOperations } from "./classic/aioApplicationDefinition/index.js";
import type { AioApplicationProfileOperations } from "./classic/aioApplicationProfile/index.js";
import { _getAioApplicationProfileOperations } from "./classic/aioApplicationProfile/index.js";
import type { AioConnectorApplicationConfigurationOperations } from "./classic/aioConnectorApplicationConfiguration/index.js";
import { _getAioConnectorApplicationConfigurationOperations } from "./classic/aioConnectorApplicationConfiguration/index.js";
import type { AioConnectorConfigurationOperations } from "./classic/aioConnectorConfiguration/index.js";
import { _getAioConnectorConfigurationOperations } from "./classic/aioConnectorConfiguration/index.js";
import type { AkriConnectorOperations } from "./classic/akriConnector/index.js";
import { _getAkriConnectorOperations } from "./classic/akriConnector/index.js";
import type { AkriConnectorTemplateOperations } from "./classic/akriConnectorTemplate/index.js";
import { _getAkriConnectorTemplateOperations } from "./classic/akriConnectorTemplate/index.js";
import type { AkriServiceOperations } from "./classic/akriService/index.js";
import { _getAkriServiceOperations } from "./classic/akriService/index.js";
import type { BrokerOperations } from "./classic/broker/index.js";
import { _getBrokerOperations } from "./classic/broker/index.js";
import type { BrokerAuthenticationOperations } from "./classic/brokerAuthentication/index.js";
import { _getBrokerAuthenticationOperations } from "./classic/brokerAuthentication/index.js";
import type { BrokerAuthorizationOperations } from "./classic/brokerAuthorization/index.js";
import { _getBrokerAuthorizationOperations } from "./classic/brokerAuthorization/index.js";
import type { BrokerListenerOperations } from "./classic/brokerListener/index.js";
import { _getBrokerListenerOperations } from "./classic/brokerListener/index.js";
import type { DataflowOperations } from "./classic/dataflow/index.js";
import { _getDataflowOperations } from "./classic/dataflow/index.js";
import type { DataflowEndpointOperations } from "./classic/dataflowEndpoint/index.js";
import { _getDataflowEndpointOperations } from "./classic/dataflowEndpoint/index.js";
import type { DataflowGraphOperations } from "./classic/dataflowGraph/index.js";
import { _getDataflowGraphOperations } from "./classic/dataflowGraph/index.js";
import type { DataflowProfileOperations } from "./classic/dataflowProfile/index.js";
import { _getDataflowProfileOperations } from "./classic/dataflowProfile/index.js";
import type { EdgeRegistryOperations } from "./classic/edgeRegistry/index.js";
import { _getEdgeRegistryOperations } from "./classic/edgeRegistry/index.js";
import type { InstanceOperations } from "./classic/instance/index.js";
import { _getInstanceOperations } from "./classic/instance/index.js";
import type { McpAuthorizationPolicyOperations } from "./classic/mcpAuthorizationPolicy/index.js";
import { _getMcpAuthorizationPolicyOperations } from "./classic/mcpAuthorizationPolicy/index.js";
import type { McpGatewayOperations } from "./classic/mcpGateway/index.js";
import { _getMcpGatewayOperations } from "./classic/mcpGateway/index.js";
import type { McpServerConnectionOperations } from "./classic/mcpServerConnection/index.js";
import { _getMcpServerConnectionOperations } from "./classic/mcpServerConnection/index.js";
import type { OperationsOperations } from "./classic/operations/index.js";
import { _getOperationsOperations } from "./classic/operations/index.js";
import type { RegistryEndpointOperations } from "./classic/registryEndpoint/index.js";
import { _getRegistryEndpointOperations } from "./classic/registryEndpoint/index.js";
import type { TokenCredential } from "@azure/core-auth";
import type { Pipeline } from "@azure/core-rest-pipeline";

export type { IoTOperationsClientOptionalParams } from "./api/ioTOperationsContext.js";

/** Microsoft.IoTOperations Resource Provider management API. */
export class IoTOperationsClient {
  private _client: IoTOperationsContext;
  /** The pipeline used by this client to make requests */
  public readonly pipeline: Pipeline;

  /** Microsoft.IoTOperations Resource Provider management API. */
  constructor(
    credential: TokenCredential,
    subscriptionId: string,
    options: IoTOperationsClientOptionalParams = {},
  ) {
    this._client = createIoTOperations(credential, subscriptionId, options);
    this.pipeline = this._client.pipeline;
    this.aioApplicationConfiguration = _getAioApplicationConfigurationOperations(this._client);
    this.aioApplicationConfigurationV1 = _getAioApplicationConfigurationV1Operations(this._client);
    this.aioConnectorConfiguration = _getAioConnectorConfigurationOperations(this._client);
    this.aioConnectorApplicationConfiguration = _getAioConnectorApplicationConfigurationOperations(
      this._client,
    );
    this.aioApplicationDefinition = _getAioApplicationDefinitionOperations(this._client);
    this.aioApplicationProfile = _getAioApplicationProfileOperations(this._client);
    this.mcpAuthorizationPolicy = _getMcpAuthorizationPolicyOperations(this._client);
    this.mcpServerConnection = _getMcpServerConnectionOperations(this._client);
    this.akriService = _getAkriServiceOperations(this._client);
    this.akriConnector = _getAkriConnectorOperations(this._client);
    this.akriConnectorTemplate = _getAkriConnectorTemplateOperations(this._client);
    this.mcpGateway = _getMcpGatewayOperations(this._client);
    this.edgeRegistry = _getEdgeRegistryOperations(this._client);
    this.registryEndpoint = _getRegistryEndpointOperations(this._client);
    this.dataflowGraph = _getDataflowGraphOperations(this._client);
    this.dataflowEndpoint = _getDataflowEndpointOperations(this._client);
    this.dataflow = _getDataflowOperations(this._client);
    this.dataflowProfile = _getDataflowProfileOperations(this._client);
    this.brokerAuthorization = _getBrokerAuthorizationOperations(this._client);
    this.brokerAuthentication = _getBrokerAuthenticationOperations(this._client);
    this.brokerListener = _getBrokerListenerOperations(this._client);
    this.broker = _getBrokerOperations(this._client);
    this.instance = _getInstanceOperations(this._client);
    this.operations = _getOperationsOperations(this._client);
  }

  /** The operation groups for aioApplicationConfiguration */
  public readonly aioApplicationConfiguration: AioApplicationConfigurationOperations;
  /** The operation groups for aioApplicationConfigurationV1 */
  public readonly aioApplicationConfigurationV1: AioApplicationConfigurationV1Operations;
  /** The operation groups for aioConnectorConfiguration */
  public readonly aioConnectorConfiguration: AioConnectorConfigurationOperations;
  /** The operation groups for aioConnectorApplicationConfiguration */
  public readonly aioConnectorApplicationConfiguration: AioConnectorApplicationConfigurationOperations;
  /** The operation groups for aioApplicationDefinition */
  public readonly aioApplicationDefinition: AioApplicationDefinitionOperations;
  /** The operation groups for aioApplicationProfile */
  public readonly aioApplicationProfile: AioApplicationProfileOperations;
  /** The operation groups for mcpAuthorizationPolicy */
  public readonly mcpAuthorizationPolicy: McpAuthorizationPolicyOperations;
  /** The operation groups for mcpServerConnection */
  public readonly mcpServerConnection: McpServerConnectionOperations;
  /** The operation groups for akriService */
  public readonly akriService: AkriServiceOperations;
  /** The operation groups for akriConnector */
  public readonly akriConnector: AkriConnectorOperations;
  /** The operation groups for akriConnectorTemplate */
  public readonly akriConnectorTemplate: AkriConnectorTemplateOperations;
  /** The operation groups for mcpGateway */
  public readonly mcpGateway: McpGatewayOperations;
  /** The operation groups for edgeRegistry */
  public readonly edgeRegistry: EdgeRegistryOperations;
  /** The operation groups for registryEndpoint */
  public readonly registryEndpoint: RegistryEndpointOperations;
  /** The operation groups for dataflowGraph */
  public readonly dataflowGraph: DataflowGraphOperations;
  /** The operation groups for dataflowEndpoint */
  public readonly dataflowEndpoint: DataflowEndpointOperations;
  /** The operation groups for dataflow */
  public readonly dataflow: DataflowOperations;
  /** The operation groups for dataflowProfile */
  public readonly dataflowProfile: DataflowProfileOperations;
  /** The operation groups for brokerAuthorization */
  public readonly brokerAuthorization: BrokerAuthorizationOperations;
  /** The operation groups for brokerAuthentication */
  public readonly brokerAuthentication: BrokerAuthenticationOperations;
  /** The operation groups for brokerListener */
  public readonly brokerListener: BrokerListenerOperations;
  /** The operation groups for broker */
  public readonly broker: BrokerOperations;
  /** The operation groups for instance */
  public readonly instance: InstanceOperations;
  /** The operation groups for operations */
  public readonly operations: OperationsOperations;
}
