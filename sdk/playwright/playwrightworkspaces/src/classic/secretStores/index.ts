// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { PlaywrightContext } from "../../api/playwrightContext.js";
import { deleteSecretStore, list, get, createOrUpdate } from "../../api/secretStores/operations.js";
import {
  SecretStoresDeleteOptionalParams,
  SecretStoresListOptionalParams,
  SecretStoresGetOptionalParams,
  SecretStoresCreateOrUpdateOptionalParams,
} from "../../api/secretStores/options.js";
import { SecretStore } from "../../models/models.js";
import { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a SecretStores operations. */
export interface SecretStoresOperations {
  /** Deletes the secret store with the specified ID. */
  deleteSecretStore: (
    secretStoreId: string,
    options?: SecretStoresDeleteOptionalParams,
  ) => Promise<void>;
  /** Lists secret stores, using nextLink to retrieve additional pages. */
  list: (options?: SecretStoresListOptionalParams) => PagedAsyncIterableIterator<SecretStore>;
  /** Gets the secret store with the specified ID. */
  get: (secretStoreId: string, options?: SecretStoresGetOptionalParams) => Promise<SecretStore>;
  /** Creates or updates a secret store with the specified ID. Omitted properties remain unchanged on update. */
  createOrUpdate: (
    secretStoreId: string,
    resource: SecretStore,
    options?: SecretStoresCreateOrUpdateOptionalParams,
  ) => Promise<SecretStore>;
}

function _getSecretStores(context: PlaywrightContext) {
  return {
    deleteSecretStore: (secretStoreId: string, options?: SecretStoresDeleteOptionalParams) =>
      deleteSecretStore(context, secretStoreId, options),
    list: (options?: SecretStoresListOptionalParams) => list(context, options),
    get: (secretStoreId: string, options?: SecretStoresGetOptionalParams) =>
      get(context, secretStoreId, options),
    createOrUpdate: (
      secretStoreId: string,
      resource: SecretStore,
      options?: SecretStoresCreateOrUpdateOptionalParams,
    ) => createOrUpdate(context, secretStoreId, resource, options),
  };
}

export function _getSecretStoresOperations(context: PlaywrightContext): SecretStoresOperations {
  return {
    ..._getSecretStores(context),
  };
}
