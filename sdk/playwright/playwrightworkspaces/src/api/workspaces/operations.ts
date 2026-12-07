// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { PlaywrightContext as Client } from "../index.js";
import { Workspace, workspaceDeserializer, OS } from "../../models/models.js";
import { expandUrlTemplate } from "../../static-helpers/urlTemplate.js";
import { WorkspacesGetBrowsersOptionalParams, WorkspacesGetOptionalParams } from "./options.js";
import {
  StreamableMethod,
  PathUncheckedResponse,
  createRestError,
  operationOptionsToRequestParameters,
} from "@azure-rest/core-client";

export function _getBrowsersSend(
  context: Client,
  workspaceId: string,
  os: OS,
  options: WorkspacesGetBrowsersOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/playwrightworkspaces/{workspaceId}/browsers{?api%2Dversion,os,runId}",
    {
      workspaceId: workspaceId,
      "api%2Dversion": context.apiVersion ?? "2026-12-01-preview",
      os: os,
      runId: options?.runId,
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).get({
    ...operationOptionsToRequestParameters(options),
    headers: {
      ...(options?.clientRequestId !== undefined
        ? { "x-ms-client-request-id": options?.clientRequestId }
        : {}),
      ...(options?.xMsUseragent !== undefined ? { "x-ms-useragent": options?.xMsUseragent } : {}),
      ...options.requestOptions?.headers,
    },
  });
}

export async function _getBrowsersDeserialize(result: PathUncheckedResponse): Promise<void> {
  const expectedStatuses = ["302"];
  if (!expectedStatuses.includes(result.status)) {
    throw createRestError(result);
  }

  return;
}

/** Gets remote browsers for the specified workspace ID and redirects the client to execute Playwright scripts. Requires Bearer JWT access token provided by Entra ID or Playwright Service. */
export async function getBrowsers(
  context: Client,
  workspaceId: string,
  os: OS,
  options: WorkspacesGetBrowsersOptionalParams = { requestOptions: {} },
): Promise<void> {
  const result = await _getBrowsersSend(context, workspaceId, os, options);
  return _getBrowsersDeserialize(result);
}

export function _getSend(
  context: Client,
  workspaceId: string,
  options: WorkspacesGetOptionalParams = { requestOptions: {} },
): StreamableMethod {
  const path = expandUrlTemplate(
    "/playwrightworkspaces/{workspaceId}{?api%2Dversion}",
    {
      workspaceId: workspaceId,
      "api%2Dversion": context.apiVersion ?? "2026-12-01-preview",
    },
    {
      allowReserved: options?.requestOptions?.skipUrlEncoding,
    },
  );
  return context.path(path).get({
    ...operationOptionsToRequestParameters(options),
    headers: {
      ...(options?.clientRequestId !== undefined
        ? { "x-ms-client-request-id": options?.clientRequestId }
        : {}),
      ...(options?.xMsUseragent !== undefined ? { "x-ms-useragent": options?.xMsUseragent } : {}),
      accept: "application/json",
      ...options.requestOptions?.headers,
    },
  });
}

export async function _getDeserialize(result: PathUncheckedResponse): Promise<Workspace> {
  const expectedStatuses = ["200"];
  if (!expectedStatuses.includes(result.status)) {
    throw createRestError(result);
  }

  return workspaceDeserializer(result.body);
}

/** Get details of the Azure resource mapped to a workspace for the given workspace id. Authorization required is Bearer JWT Access token provided by EntraID. */
export async function get(
  context: Client,
  workspaceId: string,
  options: WorkspacesGetOptionalParams = { requestOptions: {} },
): Promise<Workspace> {
  const result = await _getSend(context, workspaceId, options);
  return _getDeserialize(result);
}
