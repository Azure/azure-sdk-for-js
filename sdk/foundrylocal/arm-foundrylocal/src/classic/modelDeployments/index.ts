// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { FoundryLocalContext } from "../../api/foundryLocalContext.js";
import {
  listByModelsService,
  update,
  $delete,
  createOrUpdate,
  get,
} from "../../api/modelDeployments/operations.js";
import type {
  ModelDeploymentsListByModelsServiceOptionalParams,
  ModelDeploymentsUpdateOptionalParams,
  ModelDeploymentsDeleteOptionalParams,
  ModelDeploymentsCreateOrUpdateOptionalParams,
  ModelDeploymentsGetOptionalParams,
} from "../../api/modelDeployments/options.js";
import type { ModelDeployment, ModelDeploymentUpdate } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import type { PollerLike, OperationState } from "@azure/core-lro";

/** Interface representing a ModelDeployments operations. */
export interface ModelDeploymentsOperations {
  /** List ModelDeployment resources by ModelsService */
  listByModelsService: (
    resourceGroupName: string,
    modelsServiceName: string,
    options?: ModelDeploymentsListByModelsServiceOptionalParams,
  ) => PagedAsyncIterableIterator<ModelDeployment>;
  /** Update a ModelDeployment */
  update: (
    resourceGroupName: string,
    modelsServiceName: string,
    modelDeploymentName: string,
    properties: ModelDeploymentUpdate,
    options?: ModelDeploymentsUpdateOptionalParams,
  ) => PollerLike<OperationState<ModelDeployment>, ModelDeployment>;
  /** Delete a ModelDeployment */
  delete: (
    resourceGroupName: string,
    modelsServiceName: string,
    modelDeploymentName: string,
    options?: ModelDeploymentsDeleteOptionalParams,
  ) => PollerLike<OperationState<void>, void>;
  /** Create a ModelDeployment */
  createOrUpdate: (
    resourceGroupName: string,
    modelsServiceName: string,
    modelDeploymentName: string,
    resource: ModelDeployment,
    options?: ModelDeploymentsCreateOrUpdateOptionalParams,
  ) => PollerLike<OperationState<ModelDeployment>, ModelDeployment>;
  /** Get a ModelDeployment */
  get: (
    resourceGroupName: string,
    modelsServiceName: string,
    modelDeploymentName: string,
    options?: ModelDeploymentsGetOptionalParams,
  ) => Promise<ModelDeployment>;
}

function _getModelDeployments(context: FoundryLocalContext) {
  return {
    listByModelsService: (
      resourceGroupName: string,
      modelsServiceName: string,
      options?: ModelDeploymentsListByModelsServiceOptionalParams,
    ) => listByModelsService(context, resourceGroupName, modelsServiceName, options),
    update: (
      resourceGroupName: string,
      modelsServiceName: string,
      modelDeploymentName: string,
      properties: ModelDeploymentUpdate,
      options?: ModelDeploymentsUpdateOptionalParams,
    ) =>
      update(
        context,
        resourceGroupName,
        modelsServiceName,
        modelDeploymentName,
        properties,
        options,
      ),
    delete: (
      resourceGroupName: string,
      modelsServiceName: string,
      modelDeploymentName: string,
      options?: ModelDeploymentsDeleteOptionalParams,
    ) => $delete(context, resourceGroupName, modelsServiceName, modelDeploymentName, options),
    createOrUpdate: (
      resourceGroupName: string,
      modelsServiceName: string,
      modelDeploymentName: string,
      resource: ModelDeployment,
      options?: ModelDeploymentsCreateOrUpdateOptionalParams,
    ) =>
      createOrUpdate(
        context,
        resourceGroupName,
        modelsServiceName,
        modelDeploymentName,
        resource,
        options,
      ),
    get: (
      resourceGroupName: string,
      modelsServiceName: string,
      modelDeploymentName: string,
      options?: ModelDeploymentsGetOptionalParams,
    ) => get(context, resourceGroupName, modelsServiceName, modelDeploymentName, options),
  };
}

export function _getModelDeploymentsOperations(
  context: FoundryLocalContext,
): ModelDeploymentsOperations {
  return {
    ..._getModelDeployments(context),
  };
}
