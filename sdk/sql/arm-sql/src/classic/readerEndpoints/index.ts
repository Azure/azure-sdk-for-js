// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { SqlManagementContext } from "../../api/sqlManagementContext.js";
import {
  listByServer,
  $delete,
  update,
  createOrUpdate,
  get,
} from "../../api/readerEndpoints/operations.js";
import type {
  ReaderEndpointsListByServerOptionalParams,
  ReaderEndpointsDeleteOptionalParams,
  ReaderEndpointsUpdateOptionalParams,
  ReaderEndpointsCreateOrUpdateOptionalParams,
  ReaderEndpointsGetOptionalParams,
} from "../../api/readerEndpoints/options.js";
import type { ReaderEndpoint, ReaderEndpointUpdate } from "../../models/models.js";
import type { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";
import type { SimplePollerLike } from "../../static-helpers/simplePollerHelpers.js";
import { getSimplePoller } from "../../static-helpers/simplePollerHelpers.js";
import type { PollerLike, OperationState } from "@azure/core-lro";

/** Interface representing a ReaderEndpoints operations. */
export interface ReaderEndpointsOperations {
  /** Lists the reader endpoints for a server. */
  listByServer: (
    resourceGroupName: string,
    serverName: string,
    options?: ReaderEndpointsListByServerOptionalParams,
  ) => PagedAsyncIterableIterator<ReaderEndpoint>;
  /** Deletes a reader endpoint. */
  delete: (
    resourceGroupName: string,
    serverName: string,
    readerEndpointName: string,
    options?: ReaderEndpointsDeleteOptionalParams,
  ) => PollerLike<OperationState<void>, void>;
  /** @deprecated use delete instead */
  beginDelete: (
    resourceGroupName: string,
    serverName: string,
    readerEndpointName: string,
    options?: ReaderEndpointsDeleteOptionalParams,
  ) => Promise<SimplePollerLike<OperationState<void>, void>>;
  /** @deprecated use delete instead */
  beginDeleteAndWait: (
    resourceGroupName: string,
    serverName: string,
    readerEndpointName: string,
    options?: ReaderEndpointsDeleteOptionalParams,
  ) => Promise<void>;
  /** Updates a reader endpoint. */
  update: (
    resourceGroupName: string,
    serverName: string,
    readerEndpointName: string,
    parameters: ReaderEndpointUpdate,
    options?: ReaderEndpointsUpdateOptionalParams,
  ) => PollerLike<OperationState<ReaderEndpoint>, ReaderEndpoint>;
  /** @deprecated use update instead */
  beginUpdate: (
    resourceGroupName: string,
    serverName: string,
    readerEndpointName: string,
    parameters: ReaderEndpointUpdate,
    options?: ReaderEndpointsUpdateOptionalParams,
  ) => Promise<SimplePollerLike<OperationState<ReaderEndpoint>, ReaderEndpoint>>;
  /** @deprecated use update instead */
  beginUpdateAndWait: (
    resourceGroupName: string,
    serverName: string,
    readerEndpointName: string,
    parameters: ReaderEndpointUpdate,
    options?: ReaderEndpointsUpdateOptionalParams,
  ) => Promise<ReaderEndpoint>;
  /** Creates or updates a reader endpoint. */
  createOrUpdate: (
    resourceGroupName: string,
    serverName: string,
    readerEndpointName: string,
    parameters: ReaderEndpoint,
    options?: ReaderEndpointsCreateOrUpdateOptionalParams,
  ) => PollerLike<OperationState<ReaderEndpoint>, ReaderEndpoint>;
  /** @deprecated use createOrUpdate instead */
  beginCreateOrUpdate: (
    resourceGroupName: string,
    serverName: string,
    readerEndpointName: string,
    parameters: ReaderEndpoint,
    options?: ReaderEndpointsCreateOrUpdateOptionalParams,
  ) => Promise<SimplePollerLike<OperationState<ReaderEndpoint>, ReaderEndpoint>>;
  /** @deprecated use createOrUpdate instead */
  beginCreateOrUpdateAndWait: (
    resourceGroupName: string,
    serverName: string,
    readerEndpointName: string,
    parameters: ReaderEndpoint,
    options?: ReaderEndpointsCreateOrUpdateOptionalParams,
  ) => Promise<ReaderEndpoint>;
  /** Gets a reader endpoint. */
  get: (
    resourceGroupName: string,
    serverName: string,
    readerEndpointName: string,
    options?: ReaderEndpointsGetOptionalParams,
  ) => Promise<ReaderEndpoint>;
}

function _getReaderEndpoints(context: SqlManagementContext) {
  return {
    listByServer: (
      resourceGroupName: string,
      serverName: string,
      options?: ReaderEndpointsListByServerOptionalParams,
    ) => listByServer(context, resourceGroupName, serverName, options),
    delete: (
      resourceGroupName: string,
      serverName: string,
      readerEndpointName: string,
      options?: ReaderEndpointsDeleteOptionalParams,
    ) => $delete(context, resourceGroupName, serverName, readerEndpointName, options),
    beginDelete: async (
      resourceGroupName: string,
      serverName: string,
      readerEndpointName: string,
      options?: ReaderEndpointsDeleteOptionalParams,
    ) => {
      const poller = $delete(context, resourceGroupName, serverName, readerEndpointName, options);
      await poller.submitted();
      return getSimplePoller(poller);
    },
    beginDeleteAndWait: async (
      resourceGroupName: string,
      serverName: string,
      readerEndpointName: string,
      options?: ReaderEndpointsDeleteOptionalParams,
    ) => {
      return await $delete(context, resourceGroupName, serverName, readerEndpointName, options);
    },
    update: (
      resourceGroupName: string,
      serverName: string,
      readerEndpointName: string,
      parameters: ReaderEndpointUpdate,
      options?: ReaderEndpointsUpdateOptionalParams,
    ) => update(context, resourceGroupName, serverName, readerEndpointName, parameters, options),
    beginUpdate: async (
      resourceGroupName: string,
      serverName: string,
      readerEndpointName: string,
      parameters: ReaderEndpointUpdate,
      options?: ReaderEndpointsUpdateOptionalParams,
    ) => {
      const poller = update(
        context,
        resourceGroupName,
        serverName,
        readerEndpointName,
        parameters,
        options,
      );
      await poller.submitted();
      return getSimplePoller(poller);
    },
    beginUpdateAndWait: async (
      resourceGroupName: string,
      serverName: string,
      readerEndpointName: string,
      parameters: ReaderEndpointUpdate,
      options?: ReaderEndpointsUpdateOptionalParams,
    ) => {
      return await update(
        context,
        resourceGroupName,
        serverName,
        readerEndpointName,
        parameters,
        options,
      );
    },
    createOrUpdate: (
      resourceGroupName: string,
      serverName: string,
      readerEndpointName: string,
      parameters: ReaderEndpoint,
      options?: ReaderEndpointsCreateOrUpdateOptionalParams,
    ) =>
      createOrUpdate(
        context,
        resourceGroupName,
        serverName,
        readerEndpointName,
        parameters,
        options,
      ),
    beginCreateOrUpdate: async (
      resourceGroupName: string,
      serverName: string,
      readerEndpointName: string,
      parameters: ReaderEndpoint,
      options?: ReaderEndpointsCreateOrUpdateOptionalParams,
    ) => {
      const poller = createOrUpdate(
        context,
        resourceGroupName,
        serverName,
        readerEndpointName,
        parameters,
        options,
      );
      await poller.submitted();
      return getSimplePoller(poller);
    },
    beginCreateOrUpdateAndWait: async (
      resourceGroupName: string,
      serverName: string,
      readerEndpointName: string,
      parameters: ReaderEndpoint,
      options?: ReaderEndpointsCreateOrUpdateOptionalParams,
    ) => {
      return await createOrUpdate(
        context,
        resourceGroupName,
        serverName,
        readerEndpointName,
        parameters,
        options,
      );
    },
    get: (
      resourceGroupName: string,
      serverName: string,
      readerEndpointName: string,
      options?: ReaderEndpointsGetOptionalParams,
    ) => get(context, resourceGroupName, serverName, readerEndpointName, options),
  };
}

export function _getReaderEndpointsOperations(
  context: SqlManagementContext,
): ReaderEndpointsOperations {
  return {
    ..._getReaderEndpoints(context),
  };
}
