// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { PlaywrightContext } from "../../api/playwrightContext.js";
import { list, get, createOrUpdate } from "../../api/testRuns/operations.js";
import {
  TestRunsListOptionalParams,
  TestRunsGetOptionalParams,
  TestRunsCreateOrUpdateOptionalParams,
} from "../../api/testRuns/options.js";
import { TestRun } from "../../models/models.js";
import { PagedAsyncIterableIterator } from "../../static-helpers/pagingHelpers.js";

/** Interface representing a TestRuns operations. */
export interface TestRunsOperations {
  /** Lists test runs for the specified workspace ID. Supports OData query parameters such as $filter and $top. Default page size is 10. Use nextLink in response to fetch additional results. Requires Bearer JWT access token provided by Entra ID or Playwright Service. */
  list: (
    workspaceId: string,
    options?: TestRunsListOptionalParams,
  ) => PagedAsyncIterableIterator<TestRun>;
  /** Gets a test run for the specified run and workspace ID. Requires Bearer JWT access token provided by Entra ID or Playwright Service. */
  get: (
    workspaceId: string,
    runId: string,
    options?: TestRunsGetOptionalParams,
  ) => Promise<TestRun>;
  /** Creates or updates a test run for the workspace with the specified test run ID. Requires Bearer JWT access token provided by Entra ID or Playwright Service. */
  createOrUpdate: (
    workspaceId: string,
    runId: string,
    resource: TestRun,
    options?: TestRunsCreateOrUpdateOptionalParams,
  ) => Promise<TestRun>;
}

function _getTestRuns(context: PlaywrightContext) {
  return {
    list: (workspaceId: string, options?: TestRunsListOptionalParams) =>
      list(context, workspaceId, options),
    get: (workspaceId: string, runId: string, options?: TestRunsGetOptionalParams) =>
      get(context, workspaceId, runId, options),
    createOrUpdate: (
      workspaceId: string,
      runId: string,
      resource: TestRun,
      options?: TestRunsCreateOrUpdateOptionalParams,
    ) => createOrUpdate(context, workspaceId, runId, resource, options),
  };
}

export function _getTestRunsOperations(context: PlaywrightContext): TestRunsOperations {
  return {
    ..._getTestRuns(context),
  };
}
