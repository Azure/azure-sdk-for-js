// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

/*
 * This file contains only generated model types and their (de)serializers.
 * Disable the following rules for internal models with '_' prefix and deserializers which require 'any' for raw JSON input.
 */
/* eslint-disable @typescript-eslint/naming-convention */
/* eslint-disable @typescript-eslint/explicit-module-boundary-types */

/** A list of REST API operations supported by an Azure Resource Provider. It contains an URL link to get the next set of results. */
export interface _OperationListResult {
  /** The Operation items on this page */
  value: Operation[];
  /** The link to the next page of items */
  nextLink?: string;
}

export function _operationListResultDeserializer(item: any): _OperationListResult {
  return {
    value: operationArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function operationArrayDeserializer(result: Array<Operation>): any[] {
  return result.map((item) => {
    return operationDeserializer(item);
  });
}

/** Details of a REST API operation, returned from the Resource Provider Operations API */
export interface Operation {
  /** The name of the operation, as per Resource-Based Access Control (RBAC). Examples: "Microsoft.Compute/virtualMachines/write", "Microsoft.Compute/virtualMachines/capture/action" */
  readonly name?: string;
  /** Whether the operation applies to data-plane. This is "true" for data-plane operations and "false" for Azure Resource Manager/control-plane operations. */
  readonly isDataAction?: boolean;
  /** Localized display information for this particular operation. */
  display?: OperationDisplay;
  /** The intended executor of the operation; as in Resource Based Access Control (RBAC) and audit logs UX. Default value is "user,system" */
  readonly origin?: Origin;
  /** Extensible enum. Indicates the action type. "Internal" refers to actions that are for internal only APIs. */
  readonly actionType?: ActionType;
}

export function operationDeserializer(item: any): Operation {
  return {
    name: item["name"],
    isDataAction: item["isDataAction"],
    display: !item["display"] ? item["display"] : operationDisplayDeserializer(item["display"]),
    origin: item["origin"],
    actionType: item["actionType"],
  };
}

/** Localized display information for an operation. */
export interface OperationDisplay {
  /** The localized friendly form of the resource provider name, e.g. "Microsoft Monitoring Insights" or "Microsoft Compute". */
  readonly provider?: string;
  /** The localized friendly name of the resource type related to this operation. E.g. "Virtual Machines" or "Job Schedule Collections". */
  readonly resource?: string;
  /** The concise, localized friendly name for the operation; suitable for dropdowns. E.g. "Create or Update Virtual Machine", "Restart Virtual Machine". */
  readonly operation?: string;
  /** The short, localized friendly description of the operation; suitable for tool tips and detailed views. */
  readonly description?: string;
}

export function operationDisplayDeserializer(item: any): OperationDisplay {
  return {
    provider: item["provider"],
    resource: item["resource"],
    operation: item["operation"],
    description: item["description"],
  };
}

/** The intended executor of the operation; as in Resource Based Access Control (RBAC) and audit logs UX. Default value is "user,system" */
export enum KnownOrigin {
  /** Indicates the operation is initiated by a user. */
  User = "user",
  /** Indicates the operation is initiated by a system. */
  System = "system",
  /** Indicates the operation is initiated by a user or system. */
  UserSystem = "user,system",
}

/**
 * The intended executor of the operation; as in Resource Based Access Control (RBAC) and audit logs UX. Default value is "user,system" \
 * {@link KnownOrigin} can be used interchangeably with Origin,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **user**: Indicates the operation is initiated by a user. \
 * **system**: Indicates the operation is initiated by a system. \
 * **user,system**: Indicates the operation is initiated by a user or system.
 */
export type Origin = string;

/** Extensible enum. Indicates the action type. "Internal" refers to actions that are for internal only APIs. */
export enum KnownActionType {
  /** Actions are for internal-only APIs. */
  Internal = "Internal",
}

/**
 * Extensible enum. Indicates the action type. "Internal" refers to actions that are for internal only APIs. \
 * {@link KnownActionType} can be used interchangeably with ActionType,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Internal**: Actions are for internal-only APIs.
 */
export type ActionType = string;

/** Common error response for all Azure Resource Manager APIs to return error details for failed operations. */
export interface ErrorResponse {
  /** The error object. */
  error?: ErrorDetail;
}

export function errorResponseDeserializer(item: any): ErrorResponse {
  return {
    error: !item["error"] ? item["error"] : errorDetailDeserializer(item["error"]),
  };
}

/** The error detail. */
export interface ErrorDetail {
  /** The error code. */
  readonly code?: string;
  /** The error message. */
  readonly message?: string;
  /** The error target. */
  readonly target?: string;
  /** The error details. */
  readonly details?: ErrorDetail[];
  /** The error additional info. */
  readonly additionalInfo?: ErrorAdditionalInfo[];
}

export function errorDetailDeserializer(item: any): ErrorDetail {
  return {
    code: item["code"],
    message: item["message"],
    target: item["target"],
    details: !item["details"] ? item["details"] : errorDetailArrayDeserializer(item["details"]),
    additionalInfo: !item["additionalInfo"]
      ? item["additionalInfo"]
      : errorAdditionalInfoArrayDeserializer(item["additionalInfo"]),
  };
}

export function errorDetailArrayDeserializer(result: Array<ErrorDetail>): any[] {
  return result.map((item) => {
    return errorDetailDeserializer(item);
  });
}

export function errorAdditionalInfoArrayDeserializer(result: Array<ErrorAdditionalInfo>): any[] {
  return result.map((item) => {
    return errorAdditionalInfoDeserializer(item);
  });
}

/** The resource management error additional info. */
export interface ErrorAdditionalInfo {
  /** The additional info type. */
  readonly type?: string;
  /** The additional info. */
  readonly info?: any;
}

export function errorAdditionalInfoDeserializer(item: any): ErrorAdditionalInfo {
  return {
    type: item["type"],
    info: item["info"],
  };
}

/** A model deployment in a ModelsService. Its location and Custom Location must match the parent ModelsService. */
export interface ModelDeployment extends TrackedResource {
  /** The resource-specific properties for this resource. */
  properties: ModelDeploymentProperties;
  /** Custom Location of the Arc-enabled Kubernetes cluster. Cannot be changed after creation. */
  extendedLocation: ExtendedLocation;
}

export function modelDeploymentSerializer(item: ModelDeployment): any {
  return {
    tags: item["tags"],
    location: item["location"],
    properties: modelDeploymentPropertiesSerializer(item["properties"]),
    extendedLocation: extendedLocationSerializer(item["extendedLocation"]),
  };
}

export function modelDeploymentDeserializer(item: any): ModelDeployment {
  return {
    tags: !item["tags"]
      ? item["tags"]
      : Object.fromEntries(Object.entries(item["tags"]).map(([k, p]: [string, any]) => [k, p])),
    location: item["location"],
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
    properties: modelDeploymentPropertiesDeserializer(item["properties"]),
    extendedLocation: extendedLocationDeserializer(item["extendedLocation"]),
  };
}

/** Properties of a model deployment. */
export interface ModelDeploymentProperties {
  /** Provisioning state. `Failed` means the latest create or update was not applied; after a failed update the previous configuration can keep serving. */
  readonly provisioningState?: ProvisioningState;
  /** The model to serve. Can be changed with PUT after creation, but not to or from a `Maas` model. */
  model: DeploymentModelUnion;
  /** Compute type. Required when it cannot be derived from the model; if set, it must match the model. Returned only when set; the compute type in use is in `status.effectiveCompute`. */
  compute?: ComputeType;
  /** Inference workload type. Defaults to `Generative`. Cannot be changed after creation. */
  workloadType?: WorkloadType;
  /** Inference runtime. Required when it cannot be derived from the model; if set, it must match the model. Returned only when set; the runtime in use is in `status.effectiveRuntime`. */
  runtime?: RuntimeType;
  /** Human-readable deployment name. */
  displayName?: string;
  /** Number of replicas. Defaults to 1. */
  replicas?: number;
  /** vLLM settings. Used only when `runtime` is `Vllm`. */
  vllmConfig?: VllmConfig;
  /** Resource requests and limits for each replica. */
  resources?: ResourceRequirements;
  /** Tolerations that allow replicas to run on tainted nodes. */
  tolerations?: Toleration[];
  /** Node labels that replicas must be scheduled on. */
  nodeSelector?: Record<string, string>;
  /** Inference endpoint configuration. */
  endpoint?: EndpointConfig;
  /** Observed status of the deployment. */
  readonly status?: ModelDeploymentStatus;
}

export function modelDeploymentPropertiesSerializer(item: ModelDeploymentProperties): any {
  return {
    model: deploymentModelUnionSerializer(item["model"]),
    compute: item["compute"],
    workloadType: item["workloadType"],
    runtime: item["runtime"],
    displayName: item["displayName"],
    replicas: item["replicas"],
    vllmConfig: !item["vllmConfig"] ? item["vllmConfig"] : vllmConfigSerializer(item["vllmConfig"]),
    resources: !item["resources"]
      ? item["resources"]
      : resourceRequirementsSerializer(item["resources"]),
    tolerations: !item["tolerations"]
      ? item["tolerations"]
      : tolerationArraySerializer(item["tolerations"]),
    nodeSelector: item["nodeSelector"],
    endpoint: !item["endpoint"] ? item["endpoint"] : endpointConfigSerializer(item["endpoint"]),
  };
}

export function modelDeploymentPropertiesDeserializer(item: any): ModelDeploymentProperties {
  return {
    provisioningState: item["provisioningState"],
    model: deploymentModelUnionDeserializer(item["model"]),
    compute: item["compute"],
    workloadType: item["workloadType"],
    runtime: item["runtime"],
    displayName: item["displayName"],
    replicas: item["replicas"],
    vllmConfig: !item["vllmConfig"]
      ? item["vllmConfig"]
      : vllmConfigDeserializer(item["vllmConfig"]),
    resources: !item["resources"]
      ? item["resources"]
      : resourceRequirementsDeserializer(item["resources"]),
    tolerations: !item["tolerations"]
      ? item["tolerations"]
      : tolerationArrayDeserializer(item["tolerations"]),
    nodeSelector: !item["nodeSelector"]
      ? item["nodeSelector"]
      : Object.fromEntries(
          Object.entries(item["nodeSelector"]).map(([k, p]: [string, any]) => [k, p]),
        ),
    endpoint: !item["endpoint"] ? item["endpoint"] : endpointConfigDeserializer(item["endpoint"]),
    status: !item["status"] ? item["status"] : modelDeploymentStatusDeserializer(item["status"]),
  };
}

/** Provisioning state of a resource. */
export enum KnownProvisioningState {
  /** Resource has been created. */
  Succeeded = "Succeeded",
  /** Resource creation failed. */
  Failed = "Failed",
  /** Resource creation was canceled. */
  Canceled = "Canceled",
  /** The resource request has been accepted for processing. */
  Accepted = "Accepted",
  /** The resource is being provisioned. */
  Provisioning = "Provisioning",
  /** The resource is being deleted. */
  Deleting = "Deleting",
}

/**
 * Provisioning state of a resource. \
 * {@link KnownProvisioningState} can be used interchangeably with ProvisioningState,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Succeeded**: Resource has been created. \
 * **Failed**: Resource creation failed. \
 * **Canceled**: Resource creation was canceled. \
 * **Accepted**: The resource request has been accepted for processing. \
 * **Provisioning**: The resource is being provisioned. \
 * **Deleting**: The resource is being deleted.
 */
export type ProvisioningState = string;

/** The model served by a deployment. `kind` selects the model type. */
export interface DeploymentModel {
  /** The model type. */
  /** The discriminator possible values: Catalog, Custom, Maas */
  kind: ModelKind;
}

export function deploymentModelSerializer(item: DeploymentModel): any {
  return { kind: item["kind"] };
}

export function deploymentModelDeserializer(item: any): DeploymentModel {
  return {
    kind: item["kind"],
  };
}

/** Alias for DeploymentModelUnion */
export type DeploymentModelUnion = CatalogModel | CustomModel | MaasModel | DeploymentModel;

export function deploymentModelUnionSerializer(item: DeploymentModelUnion): any {
  switch (item.kind) {
    case "Catalog":
      return catalogModelSerializer(item as CatalogModel);

    case "Custom":
      return customModelSerializer(item as CustomModel);

    case "Maas":
      return maasModelSerializer(item as MaasModel);

    default:
      return deploymentModelSerializer(item);
  }
}

export function deploymentModelUnionDeserializer(item: any): DeploymentModelUnion {
  switch (item["kind"]) {
    case "Catalog":
      return catalogModelDeserializer(item as CatalogModel);

    case "Custom":
      return customModelDeserializer(item as CustomModel);

    case "Maas":
      return maasModelDeserializer(item as MaasModel);

    default:
      return deploymentModelDeserializer(item);
  }
}

/** Kind of model served by a deployment. */
export enum KnownModelKind {
  /** Model from the Foundry Local catalog. */
  Catalog = "Catalog",
  /** Models-as-a-Service deployment. */
  Maas = "Maas",
  /** Model from an Azure Machine Learning registry. */
  Custom = "Custom",
}

/**
 * Kind of model served by a deployment. \
 * {@link KnownModelKind} can be used interchangeably with ModelKind,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Catalog**: Model from the Foundry Local catalog. \
 * **Maas**: Models-as-a-Service deployment. \
 * **Custom**: Model from an Azure Machine Learning registry.
 */
export type ModelKind = string;

/** Reference to a model from the Foundry Local catalog. */
export interface CatalogModel extends DeploymentModel {
  kind: "Catalog";
  /** Asset ID of a Foundry Local catalog model, including an exact version. 'latest' is not supported. */
  assetId: string;
}

export function catalogModelSerializer(item: CatalogModel): any {
  return { kind: item["kind"], assetId: item["assetId"] };
}

export function catalogModelDeserializer(item: any): CatalogModel {
  return {
    kind: item["kind"],
    assetId: item["assetId"],
  };
}

/** A custom model. */
export interface CustomModel extends DeploymentModel {
  kind: "Custom";
  /** Inference task, such as chat-completion or automatic-speech-recognition. */
  task?: string;
  /** Where the model comes from. */
  source: CustomModelSourceUnion;
}

export function customModelSerializer(item: CustomModel): any {
  return {
    kind: item["kind"],
    task: item["task"],
    source: customModelSourceUnionSerializer(item["source"]),
  };
}

export function customModelDeserializer(item: any): CustomModel {
  return {
    kind: item["kind"],
    task: item["task"],
    source: customModelSourceUnionDeserializer(item["source"]),
  };
}

/** Source of a custom model. */
export interface CustomModelSource {
  /** The custom source type. */
  /** The discriminator possible values: AzureML */
  kind: CustomModelSourceKind;
}

export function customModelSourceSerializer(item: CustomModelSource): any {
  return { kind: item["kind"] };
}

export function customModelSourceDeserializer(item: any): CustomModelSource {
  return {
    kind: item["kind"],
  };
}

/** Alias for CustomModelSourceUnion */
export type CustomModelSourceUnion = AzureMlCustomModelSource | CustomModelSource;

export function customModelSourceUnionSerializer(item: CustomModelSourceUnion): any {
  switch (item.kind) {
    case "AzureML":
      return azureMlCustomModelSourceSerializer(item as AzureMlCustomModelSource);

    default:
      return customModelSourceSerializer(item);
  }
}

export function customModelSourceUnionDeserializer(item: any): CustomModelSourceUnion {
  switch (item["kind"]) {
    case "AzureML":
      return azureMlCustomModelSourceDeserializer(item as AzureMlCustomModelSource);

    default:
      return customModelSourceDeserializer(item);
  }
}

/** Type of custom model source. */
export enum KnownCustomModelSourceKind {
  /** Azure Machine Learning registry source. */
  AzureML = "AzureML",
}

/**
 * Type of custom model source. \
 * {@link KnownCustomModelSourceKind} can be used interchangeably with CustomModelSourceKind,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **AzureML**: Azure Machine Learning registry source.
 */
export type CustomModelSourceKind = string;

/** An Azure Machine Learning registry model, identified either by its asset ID or by its registry, model name and model version. When identified by registry, model name and model version, `compute` and `runtime` are required. */
export interface AzureMlCustomModelSource extends CustomModelSource {
  kind: "AzureML";
  /** Asset ID of a private model registered on the cluster, including an exact version. `compute` and `runtime` are inferred if omitted and must match the model if set. Omit `task`. */
  assetId?: string;
  /** Registry name, not a URL or resource ID. Case-insensitive. */
  registry?: string;
  /** Model name in the registry. Case-sensitive. */
  model?: string;
  /** Model version, or 'latest' for the newest version when deployed. */
  tag?: string;
}

export function azureMlCustomModelSourceSerializer(item: AzureMlCustomModelSource): any {
  return {
    kind: item["kind"],
    assetId: item["assetId"],
    registry: item["registry"],
    model: item["model"],
    tag: item["tag"],
  };
}

export function azureMlCustomModelSourceDeserializer(item: any): AzureMlCustomModelSource {
  return {
    kind: item["kind"],
    assetId: item["assetId"],
    registry: item["registry"],
    model: item["model"],
    tag: item["tag"],
  };
}

/** A Models-as-a-Service (MaaS) deployment that inference requests are forwarded to. If set, `runtime` must be `Maas` and `compute` must be `Cpu`. */
export interface MaasModel extends DeploymentModel {
  kind: "Maas";
  /** API format. */
  format: MaasFormat;
  /** MaaS model name, for example 'gpt-4o'. */
  modelName: string;
  /** MaaS model version, for example '2024-08-06'. */
  modelVersion: string;
  /** Name of a MaaS backend configured on the cluster. Cannot be changed after creation. */
  backendRef: string;
  /** Name of the MaaS deployment. Cannot be changed after creation. */
  maasDeploymentName: string;
  /** SKU for the MaaS deployment. */
  sku: MaasSku;
}

export function maasModelSerializer(item: MaasModel): any {
  return {
    kind: item["kind"],
    format: item["format"],
    modelName: item["modelName"],
    modelVersion: item["modelVersion"],
    backendRef: item["backendRef"],
    maasDeploymentName: item["maasDeploymentName"],
    sku: maasSkuSerializer(item["sku"]),
  };
}

export function maasModelDeserializer(item: any): MaasModel {
  return {
    kind: item["kind"],
    format: item["format"],
    modelName: item["modelName"],
    modelVersion: item["modelVersion"],
    backendRef: item["backendRef"],
    maasDeploymentName: item["maasDeploymentName"],
    sku: maasSkuDeserializer(item["sku"]),
  };
}

/** MaaS model format. */
export enum KnownMaasFormat {
  /** OpenAI-compatible API. */
  OpenAI = "OpenAI",
}

/**
 * MaaS model format. \
 * {@link KnownMaasFormat} can be used interchangeably with MaasFormat,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **OpenAI**: OpenAI-compatible API.
 */
export type MaasFormat = string;

/** SKU for a Models-as-a-Service deployment. */
export interface MaasSku {
  /** SKU name, for example 'ProvisionedManaged'. Cannot be changed after creation. */
  name: string;
  /** Capacity units. */
  capacity: number;
}

export function maasSkuSerializer(item: MaasSku): any {
  return { name: item["name"], capacity: item["capacity"] };
}

export function maasSkuDeserializer(item: any): MaasSku {
  return {
    name: item["name"],
    capacity: item["capacity"],
  };
}

/** Supported compute types for a model deployment. */
export enum KnownComputeType {
  /** CPU compute. */
  Cpu = "Cpu",
  /** GPU compute. */
  Gpu = "Gpu",
}

/**
 * Supported compute types for a model deployment. \
 * {@link KnownComputeType} can be used interchangeably with ComputeType,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Cpu**: CPU compute. \
 * **Gpu**: GPU compute.
 */
export type ComputeType = string;

/** Type of inference workload served by a model deployment. */
export enum KnownWorkloadType {
  /** Generative inference workload. */
  Generative = "Generative",
  /** Predictive inference workload, such as classification or object detection. Requires a `Custom` model. */
  Predictive = "Predictive",
}

/**
 * Type of inference workload served by a model deployment. \
 * {@link KnownWorkloadType} can be used interchangeably with WorkloadType,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Generative**: Generative inference workload. \
 * **Predictive**: Predictive inference workload, such as classification or object detection. Requires a `Custom` model.
 */
export type WorkloadType = string;

/** Inference runtime engine that serves the model. */
export enum KnownRuntimeType {
  /** ONNX Runtime GenAI engine. */
  OnnxGenai = "OnnxGenai",
  /** vLLM engine. Requires GPU compute. */
  Vllm = "Vllm",
  /** Forwards inference requests to a Models-as-a-Service deployment. Required for `Maas` models. */
  Maas = "Maas",
}

/**
 * Inference runtime engine that serves the model. \
 * {@link KnownRuntimeType} can be used interchangeably with RuntimeType,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **OnnxGenai**: ONNX Runtime GenAI engine. \
 * **Vllm**: vLLM engine. Requires GPU compute. \
 * **Maas**: Forwards inference requests to a Models-as-a-Service deployment. Required for `Maas` models.
 */
export type RuntimeType = string;

/** vLLM settings. */
export interface VllmConfig {
  /** Model cache size per replica, in GiB. The cache is not persisted. If omitted, the cluster default applies. */
  modelCacheStorageGi?: number;
  /** Inference-aware load balancing settings. */
  epp?: EppConfig;
}

export function vllmConfigSerializer(item: VllmConfig): any {
  return {
    modelCacheStorageGi: item["modelCacheStorageGi"],
    epp: !item["epp"] ? item["epp"] : eppConfigSerializer(item["epp"]),
  };
}

export function vllmConfigDeserializer(item: any): VllmConfig {
  return {
    modelCacheStorageGi: item["modelCacheStorageGi"],
    epp: !item["epp"] ? item["epp"] : eppConfigDeserializer(item["epp"]),
  };
}

/** Inference-aware load balancing across replicas. */
export interface EppConfig {
  /** Whether inference-aware load balancing is enabled. If omitted, the cluster default applies. */
  enabled?: boolean;
}

export function eppConfigSerializer(item: EppConfig): any {
  return { enabled: item["enabled"] };
}

export function eppConfigDeserializer(item: any): EppConfig {
  return {
    enabled: item["enabled"],
  };
}

/** Resource requests and limits for each replica. */
export interface ResourceRequirements {
  /** Resource requests. */
  requests?: ResourceRequests;
  /** Resource limits. */
  limits?: ResourceLimits;
}

export function resourceRequirementsSerializer(item: ResourceRequirements): any {
  return {
    requests: !item["requests"] ? item["requests"] : resourceRequestsSerializer(item["requests"]),
    limits: !item["limits"] ? item["limits"] : resourceLimitsSerializer(item["limits"]),
  };
}

export function resourceRequirementsDeserializer(item: any): ResourceRequirements {
  return {
    requests: !item["requests"] ? item["requests"] : resourceRequestsDeserializer(item["requests"]),
    limits: !item["limits"] ? item["limits"] : resourceLimitsDeserializer(item["limits"]),
  };
}

/** Resources reserved for each replica. */
export interface ResourceRequests {
  /** CPU request, for example '500m' or '2'. If omitted, the cluster default applies. */
  cpu?: string;
  /** Memory request, for example '512Mi' or '4Gi'. If omitted, the cluster default applies. */
  memory?: string;
}

export function resourceRequestsSerializer(item: ResourceRequests): any {
  return { cpu: item["cpu"], memory: item["memory"] };
}

export function resourceRequestsDeserializer(item: any): ResourceRequests {
  return {
    cpu: item["cpu"],
    memory: item["memory"],
  };
}

/** Maximum resources for each replica. */
export interface ResourceLimits {
  /** CPU limit. If omitted, the cluster default applies. */
  cpu?: string;
  /** Memory limit. If omitted, the cluster default applies. */
  memory?: string;
  /** Number of GPUs. Required when `compute` is `Gpu`. */
  gpu?: number;
}

export function resourceLimitsSerializer(item: ResourceLimits): any {
  return { cpu: item["cpu"], memory: item["memory"], gpu: item["gpu"] };
}

export function resourceLimitsDeserializer(item: any): ResourceLimits {
  return {
    cpu: item["cpu"],
    memory: item["memory"],
    gpu: item["gpu"],
  };
}

export function tolerationArraySerializer(result: Array<Toleration>): any[] {
  return result.map((item) => {
    return tolerationSerializer(item);
  });
}

export function tolerationArrayDeserializer(result: Array<Toleration>): any[] {
  return result.map((item) => {
    return tolerationDeserializer(item);
  });
}

/** A Kubernetes toleration that allows replicas to run on tainted nodes. */
export interface Toleration {
  /** Taint key to tolerate. */
  key: string;
  /** `Equal` matches key and value; `Exists` matches the key only. */
  operator: TolerationOperator;
  /** Taint value. Required when `operator` is `Equal`. */
  value?: string;
  /** Taint effect to tolerate. */
  effect: TolerationEffect;
  /** Seconds to tolerate the taint. Valid only for `NoExecute`. */
  tolerationSeconds?: number;
}

export function tolerationSerializer(item: Toleration): any {
  return {
    key: item["key"],
    operator: item["operator"],
    value: item["value"],
    effect: item["effect"],
    tolerationSeconds: item["tolerationSeconds"],
  };
}

export function tolerationDeserializer(item: any): Toleration {
  return {
    key: item["key"],
    operator: item["operator"],
    value: item["value"],
    effect: item["effect"],
    tolerationSeconds: item["tolerationSeconds"],
  };
}

/** Toleration operator. */
export enum KnownTolerationOperator {
  /** Toleration value must equal the taint value. */
  Equal = "Equal",
  /** Toleration matches any value. */
  Exists = "Exists",
}

/**
 * Toleration operator. \
 * {@link KnownTolerationOperator} can be used interchangeably with TolerationOperator,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Equal**: Toleration value must equal the taint value. \
 * **Exists**: Toleration matches any value.
 */
export type TolerationOperator = string;

/** Taint effect. */
export enum KnownTolerationEffect {
  /** Replicas are not scheduled on the node unless they tolerate the taint. */
  NoSchedule = "NoSchedule",
  /** Scheduling on the node is avoided but not prevented. */
  PreferNoSchedule = "PreferNoSchedule",
  /** Running replicas that do not tolerate the taint are evicted. */
  NoExecute = "NoExecute",
}

/**
 * Taint effect. \
 * {@link KnownTolerationEffect} can be used interchangeably with TolerationEffect,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **NoSchedule**: Replicas are not scheduled on the node unless they tolerate the taint. \
 * **PreferNoSchedule**: Scheduling on the node is avoided but not prevented. \
 * **NoExecute**: Running replicas that do not tolerate the taint are evicted.
 */
export type TolerationEffect = string;

/** Inference endpoint configuration. */
export interface EndpointConfig {
  /** Where the endpoint is reachable from. */
  exposure?: EndpointExposure;
  /** Hostname the endpoint is served on. */
  host?: string;
  /** URL path override for the endpoint. If omitted, the endpoint is served under the deployment name and this property stays unset. */
  path?: string;
  /** Path that incoming requests are rewritten to. */
  rewritePath?: string;
}

export function endpointConfigSerializer(item: EndpointConfig): any {
  return {
    exposure: item["exposure"],
    host: item["host"],
    path: item["path"],
    rewritePath: item["rewritePath"],
  };
}

export function endpointConfigDeserializer(item: any): EndpointConfig {
  return {
    exposure: item["exposure"],
    host: item["host"],
    path: item["path"],
    rewritePath: item["rewritePath"],
  };
}

/** Where the inference endpoint is reachable from. */
export enum KnownEndpointExposure {
  /** Reachable only from within the cluster. */
  Internal = "Internal",
  /** Reachable from outside the cluster. */
  External = "External",
  /** Not exposed. */
  None = "None",
}

/**
 * Where the inference endpoint is reachable from. \
 * {@link KnownEndpointExposure} can be used interchangeably with EndpointExposure,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Internal**: Reachable only from within the cluster. \
 * **External**: Reachable from outside the cluster. \
 * **None**: Not exposed.
 */
export type EndpointExposure = string;

/** Observed status of a model deployment. */
export interface ModelDeploymentStatus {
  /** Current lifecycle phase. */
  phase?: ModelDeploymentPhase;
  /** Latest status message. Explains why the latest create or update failed, and whether the previous configuration is still serving. */
  message?: string;
  /** Inference endpoint URL, once ready. */
  endpointUrl?: string;
  /** Number of replicas ready to serve. */
  readyReplicas?: number;
  /** Latest conditions. */
  conditions?: ModelDeploymentCondition[];
  /** The model currently serving. Can differ from `properties.model` after a failed update. */
  resolvedModel?: ResolvedModel;
  /** Compute type in use. */
  effectiveCompute?: ComputeType;
  /** Inference runtime in use. */
  effectiveRuntime?: RuntimeType;
  /** Time the status was last updated. */
  lastObservedAt?: Date;
}

export function modelDeploymentStatusDeserializer(item: any): ModelDeploymentStatus {
  return {
    phase: item["phase"],
    message: item["message"],
    endpointUrl: item["endpointUrl"],
    readyReplicas: item["readyReplicas"],
    conditions: !item["conditions"]
      ? item["conditions"]
      : modelDeploymentConditionArrayDeserializer(item["conditions"]),
    resolvedModel: !item["resolvedModel"]
      ? item["resolvedModel"]
      : resolvedModelDeserializer(item["resolvedModel"]),
    effectiveCompute: item["effectiveCompute"],
    effectiveRuntime: item["effectiveRuntime"],
    lastObservedAt: !item["lastObservedAt"]
      ? item["lastObservedAt"]
      : new Date(item["lastObservedAt"]),
  };
}

/** Observed lifecycle phase of a model deployment on the cluster. */
export enum KnownModelDeploymentPhase {
  /** Accepted but not yet scheduled. */
  Pending = "Pending",
  /** Being created. */
  Creating = "Creating",
  /** Starting and not yet ready. */
  Starting = "Starting",
  /** Running. Readiness is reported in `conditions`. */
  Running = "Running",
  /** Being updated. */
  Updating = "Updating",
  /** Failed. See `message`. */
  Error = "Error",
  /** Being deleted. */
  Terminating = "Terminating",
}

/**
 * Observed lifecycle phase of a model deployment on the cluster. \
 * {@link KnownModelDeploymentPhase} can be used interchangeably with ModelDeploymentPhase,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Pending**: Accepted but not yet scheduled. \
 * **Creating**: Being created. \
 * **Starting**: Starting and not yet ready. \
 * **Running**: Running. Readiness is reported in `conditions`. \
 * **Updating**: Being updated. \
 * **Error**: Failed. See `message`. \
 * **Terminating**: Being deleted.
 */
export type ModelDeploymentPhase = string;

export function modelDeploymentConditionArrayDeserializer(
  result: Array<ModelDeploymentCondition>,
): any[] {
  return result.map((item) => {
    return modelDeploymentConditionDeserializer(item);
  });
}

/** Detailed status condition reported for a model deployment. */
export interface ModelDeploymentCondition {
  /** Condition type. */
  type: ModelDeploymentConditionType;
  /** Condition status. */
  status: ModelDeploymentConditionStatus;
  /** Machine-readable reason for the last transition. */
  reason?: string;
  /** Human-readable message describing the condition. */
  message?: string;
  /** Time of the last transition. */
  lastTransitionTime?: Date;
}

export function modelDeploymentConditionDeserializer(item: any): ModelDeploymentCondition {
  return {
    type: item["type"],
    status: item["status"],
    reason: item["reason"],
    message: item["message"],
    lastTransitionTime: !item["lastTransitionTime"]
      ? item["lastTransitionTime"]
      : new Date(item["lastTransitionTime"]),
  };
}

/** Standard Kubernetes-style condition type for a model deployment. */
export enum KnownModelDeploymentConditionType {
  /** Whether the deployment is available and serving traffic. */
  Available = "Available",
  /** Whether a rollout is in progress or has completed. */
  Progressing = "Progressing",
  /** Whether the deployment is in a degraded state. */
  Degraded = "Degraded",
}

/**
 * Standard Kubernetes-style condition type for a model deployment. \
 * {@link KnownModelDeploymentConditionType} can be used interchangeably with ModelDeploymentConditionType,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **Available**: Whether the deployment is available and serving traffic. \
 * **Progressing**: Whether a rollout is in progress or has completed. \
 * **Degraded**: Whether the deployment is in a degraded state.
 */
export type ModelDeploymentConditionType = string;

/** Standard Kubernetes-style condition status. */
export enum KnownModelDeploymentConditionStatus {
  /** The condition is currently true. */
  True = "True",
  /** The condition is currently false. */
  False = "False",
  /** The current condition status is unknown. */
  Unknown = "Unknown",
}

/**
 * Standard Kubernetes-style condition status. \
 * {@link KnownModelDeploymentConditionStatus} can be used interchangeably with ModelDeploymentConditionStatus,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **True**: The condition is currently true. \
 * **False**: The condition is currently false. \
 * **Unknown**: The current condition status is unknown.
 */
export type ModelDeploymentConditionStatus = string;

/** The model the deployment is currently serving. */
export interface ResolvedModel {
  /** Model name. */
  name?: string;
  /** Model variant. */
  variant?: string;
  /** Model asset ID. */
  assetId?: string;
}

export function resolvedModelDeserializer(item: any): ResolvedModel {
  return {
    name: item["name"],
    variant: item["variant"],
    assetId: item["assetId"],
  };
}

/** The complex type of the extended location. */
export interface ExtendedLocation {
  /** The name of the extended location. */
  name: string;
  /** The type of the extended location. */
  type: ExtendedLocationType;
}

export function extendedLocationSerializer(item: ExtendedLocation): any {
  return { name: item["name"], type: item["type"] };
}

export function extendedLocationDeserializer(item: any): ExtendedLocation {
  return {
    name: item["name"],
    type: item["type"],
  };
}

/** The supported ExtendedLocation types. */
export enum KnownExtendedLocationType {
  /** Azure Edge Zones location type */
  EdgeZone = "EdgeZone",
  /** Azure Custom Locations type */
  CustomLocation = "CustomLocation",
}

/**
 * The supported ExtendedLocation types. \
 * {@link KnownExtendedLocationType} can be used interchangeably with ExtendedLocationType,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **EdgeZone**: Azure Edge Zones location type \
 * **CustomLocation**: Azure Custom Locations type
 */
export type ExtendedLocationType = string;

/** The resource model definition for an Azure Resource Manager tracked top level resource which has 'tags' and a 'location' */
export interface TrackedResource extends Resource {
  /** Resource tags. */
  tags?: Record<string, string>;
  /** The geo-location where the resource lives */
  location: string;
}

export function trackedResourceSerializer(item: TrackedResource): any {
  return { tags: item["tags"], location: item["location"] };
}

export function trackedResourceDeserializer(item: any): TrackedResource {
  return {
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
    tags: !item["tags"]
      ? item["tags"]
      : Object.fromEntries(Object.entries(item["tags"]).map(([k, p]: [string, any]) => [k, p])),
    location: item["location"],
  };
}

/** Common fields that are returned in the response for all Azure Resource Manager resources */
export interface Resource {
  /** Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName} */
  readonly id?: string;
  /** The name of the resource */
  readonly name?: string;
  /** The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts" */
  readonly type?: string;
  /** Azure Resource Manager metadata containing createdBy and modifiedBy information. */
  readonly systemData?: SystemData;
}

export function resourceSerializer(_item: Resource): any {
  return {};
}

export function resourceDeserializer(item: any): Resource {
  return {
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
  };
}

/** Metadata pertaining to creation and last modification of the resource. */
export interface SystemData {
  /** The identity that created the resource. */
  createdBy?: string;
  /** The type of identity that created the resource. */
  createdByType?: CreatedByType;
  /** The timestamp of resource creation (UTC). */
  createdAt?: Date;
  /** The identity that last modified the resource. */
  lastModifiedBy?: string;
  /** The type of identity that last modified the resource. */
  lastModifiedByType?: CreatedByType;
  /** The timestamp of resource last modification (UTC) */
  lastModifiedAt?: Date;
}

export function systemDataDeserializer(item: any): SystemData {
  return {
    createdBy: item["createdBy"],
    createdByType: item["createdByType"],
    createdAt: !item["createdAt"] ? item["createdAt"] : new Date(item["createdAt"]),
    lastModifiedBy: item["lastModifiedBy"],
    lastModifiedByType: item["lastModifiedByType"],
    lastModifiedAt: !item["lastModifiedAt"]
      ? item["lastModifiedAt"]
      : new Date(item["lastModifiedAt"]),
  };
}

/** The kind of entity that created the resource. */
export enum KnownCreatedByType {
  /** The entity was created by a user. */
  User = "User",
  /** The entity was created by an application. */
  Application = "Application",
  /** The entity was created by a managed identity. */
  ManagedIdentity = "ManagedIdentity",
  /** The entity was created by a key. */
  Key = "Key",
}

/**
 * The kind of entity that created the resource. \
 * {@link KnownCreatedByType} can be used interchangeably with CreatedByType,
 *  this enum contains the known values that the service supports.
 * ### Known values supported by the service
 * **User**: The entity was created by a user. \
 * **Application**: The entity was created by an application. \
 * **ManagedIdentity**: The entity was created by a managed identity. \
 * **Key**: The entity was created by a key.
 */
export type CreatedByType = string;

/** Update to a model deployment. */
export interface ModelDeploymentUpdate {
  /** Resource tags. */
  tags?: Record<string, string>;
  /** Properties to update. */
  properties?: ModelDeploymentUpdateProperties;
}

export function modelDeploymentUpdateSerializer(item: ModelDeploymentUpdate): any {
  return {
    tags: item["tags"],
    properties: !item["properties"]
      ? item["properties"]
      : modelDeploymentUpdatePropertiesSerializer(item["properties"]),
  };
}

/** Updatable properties of a model deployment. */
export interface ModelDeploymentUpdateProperties {
  /** Human-readable deployment name. */
  displayName?: string;
  /** Number of replicas. */
  replicas?: number;
  /** vLLM settings. */
  vllmConfig?: VllmConfig;
  /** Resource requests and limits for each replica. */
  resources?: ResourceRequirements;
  /** Tolerations that allow replicas to run on tainted nodes. */
  tolerations?: Toleration[];
  /** Node labels that replicas must be scheduled on. */
  nodeSelector?: Record<string, string>;
  /** Inference endpoint configuration. */
  endpoint?: EndpointConfigUpdate;
}

export function modelDeploymentUpdatePropertiesSerializer(
  item: ModelDeploymentUpdateProperties,
): any {
  return {
    displayName: item["displayName"],
    replicas: item["replicas"],
    vllmConfig: !item["vllmConfig"] ? item["vllmConfig"] : vllmConfigSerializer(item["vllmConfig"]),
    resources: !item["resources"]
      ? item["resources"]
      : resourceRequirementsSerializer(item["resources"]),
    tolerations: !item["tolerations"]
      ? item["tolerations"]
      : tolerationArraySerializer(item["tolerations"]),
    nodeSelector: item["nodeSelector"],
    endpoint: !item["endpoint"]
      ? item["endpoint"]
      : endpointConfigUpdateSerializer(item["endpoint"]),
  };
}

/** Changes to the inference endpoint configuration. */
export interface EndpointConfigUpdate {
  /** Where the endpoint is reachable from. */
  exposure?: EndpointExposure;
  /** Hostname the endpoint is served on. */
  host?: string;
  /** URL path override for the endpoint. If omitted, the endpoint is served under the deployment name and this property stays unset. */
  path?: string;
  /** Path that incoming requests are rewritten to. */
  rewritePath?: string;
}

export function endpointConfigUpdateSerializer(item: EndpointConfigUpdate): any {
  return {
    exposure: item["exposure"],
    host: item["host"],
    path: item["path"],
    rewritePath: item["rewritePath"],
  };
}

/** The response of a ModelDeployment list operation. */
export interface _ModelDeploymentListResult {
  /** The ModelDeployment items on this page */
  value: ModelDeployment[];
  /** The link to the next page of items */
  nextLink?: string;
}

export function _modelDeploymentListResultDeserializer(item: any): _ModelDeploymentListResult {
  return {
    value: modelDeploymentArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function modelDeploymentArraySerializer(result: Array<ModelDeployment>): any[] {
  return result.map((item) => {
    return modelDeploymentSerializer(item);
  });
}

export function modelDeploymentArrayDeserializer(result: Array<ModelDeployment>): any[] {
  return result.map((item) => {
    return modelDeploymentDeserializer(item);
  });
}

/** A service that groups model deployments on an Azure Arc-enabled Kubernetes cluster. Only one ModelsService can exist per Custom Location. */
export interface ModelsService extends TrackedResource {
  /** The resource-specific properties for this resource. */
  properties?: ModelsServiceProperties;
  /** Custom Location of the Arc-enabled Kubernetes cluster. Cannot be changed after creation. */
  extendedLocation: ExtendedLocation;
}

export function modelsServiceSerializer(item: ModelsService): any {
  return {
    tags: item["tags"],
    location: item["location"],
    properties: !item["properties"]
      ? item["properties"]
      : modelsServicePropertiesSerializer(item["properties"]),
    extendedLocation: extendedLocationSerializer(item["extendedLocation"]),
  };
}

export function modelsServiceDeserializer(item: any): ModelsService {
  return {
    tags: !item["tags"]
      ? item["tags"]
      : Object.fromEntries(Object.entries(item["tags"]).map(([k, p]: [string, any]) => [k, p])),
    location: item["location"],
    id: item["id"],
    name: item["name"],
    type: item["type"],
    systemData: !item["systemData"]
      ? item["systemData"]
      : systemDataDeserializer(item["systemData"]),
    properties: !item["properties"]
      ? item["properties"]
      : modelsServicePropertiesDeserializer(item["properties"]),
    extendedLocation: extendedLocationDeserializer(item["extendedLocation"]),
  };
}

/** Properties of a ModelsService. */
export interface ModelsServiceProperties {
  /** Human-readable service name. */
  displayName?: string;
  /** Provisioning state of the service. */
  readonly provisioningState?: ProvisioningState;
  /** Observed status of the service. */
  readonly status?: ModelsServiceStatus;
}

export function modelsServicePropertiesSerializer(item: ModelsServiceProperties): any {
  return { displayName: item["displayName"] };
}

export function modelsServicePropertiesDeserializer(item: any): ModelsServiceProperties {
  return {
    displayName: item["displayName"],
    provisioningState: item["provisioningState"],
    status: !item["status"] ? item["status"] : modelsServiceStatusDeserializer(item["status"]),
  };
}

/** Observed status of a ModelsService. */
export interface ModelsServiceStatus {
  /** Latest status message. Explains why the latest create or update failed. */
  message?: string;
}

export function modelsServiceStatusDeserializer(item: any): ModelsServiceStatus {
  return {
    message: item["message"],
  };
}

/** Update to a ModelsService. */
export interface ModelsServiceUpdate {
  /** Resource tags. */
  tags?: Record<string, string>;
  /** Properties to update. */
  properties?: ModelsServiceUpdateProperties;
}

export function modelsServiceUpdateSerializer(item: ModelsServiceUpdate): any {
  return {
    tags: item["tags"],
    properties: !item["properties"]
      ? item["properties"]
      : modelsServiceUpdatePropertiesSerializer(item["properties"]),
  };
}

/** The updatable service properties. */
export interface ModelsServiceUpdateProperties {
  /** Human-readable service name. */
  displayName?: string;
}

export function modelsServiceUpdatePropertiesSerializer(item: ModelsServiceUpdateProperties): any {
  return { displayName: item["displayName"] };
}

/** The response of a ModelsService list operation. */
export interface _ModelsServiceListResult {
  /** The ModelsService items on this page */
  value: ModelsService[];
  /** The link to the next page of items */
  nextLink?: string;
}

export function _modelsServiceListResultDeserializer(item: any): _ModelsServiceListResult {
  return {
    value: modelsServiceArrayDeserializer(item["value"]),
    nextLink: item["nextLink"],
  };
}

export function modelsServiceArraySerializer(result: Array<ModelsService>): any[] {
  return result.map((item) => {
    return modelsServiceSerializer(item);
  });
}

export function modelsServiceArrayDeserializer(result: Array<ModelsService>): any[] {
  return result.map((item) => {
    return modelsServiceDeserializer(item);
  });
}

/** Microsoft.FoundryLocal Resource Provider supported API versions. */
export enum KnownVersions {
  /** Microsoft.FoundryLocal Resource Provider management API version 2026-12-01-preview. */
  V20261201Preview = "2026-12-01-preview",
}
