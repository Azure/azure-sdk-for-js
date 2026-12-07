// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { describe, expect, it, vi } from "vitest";
import { AbortError } from "@azure/abort-controller";
import { createClientLogger } from "@azure/logger";
import type { Mock } from "vitest";
import type {
  PipelineRequest,
  PipelineResponse,
  PolicyTokenAcquirer,
  SendRequest,
} from "../../src/index.js";
import {
  bearerTokenAuthenticationPolicy,
  bearerTokenAuthenticationPolicyName,
  createEmptyPipeline,
  createHttpHeaders,
  createPipelineFromOptions,
  createPipelineRequest,
  externalEvaluationPolicy,
  externalEvaluationPolicyName,
  logPolicy,
  RestError,
} from "../../src/index.js";

const subscriptionId = "ae640e6b-ba3e-4256-9d62-2993eecfa6f2";
const operationUrl =
  `https://management.usgovcloudapi.net/subscriptions/${subscriptionId}` +
  "/resourceGroups/test/providers/Microsoft.Example/widgets/widget?api-version=2026-01-01";
const serializedBody = '{\r\n  "properties": { "count": 1.00, "name": "\\u0061" }\r\n}';
const policyToken = "PoP opaque-policy-token";

function challenge(isChangeReferenceRequired = false): object {
  return {
    error: {
      code: "RequestDisallowedByPolicy",
      additionalInfo: [
        { type: "Unrelated" },
        {
          info: {
            evaluationDetails: {
              missingPolicyTokenDetails: { shouldDeny: true, isChangeReferenceRequired },
            },
          },
        },
      ],
    },
  };
}

function acquisition(policyAction = "Allow"): object {
  return { result: "Succeeded", token: policyToken, results: [{ policyAction }] };
}

function acquirer(body: unknown = acquisition(), status = 200): Mock<PolicyTokenAcquirer> {
  return vi.fn<PolicyTokenAcquirer>().mockResolvedValue({ status, body });
}

function operation(): PipelineRequest {
  return createPipelineRequest({
    url: operationUrl,
    method: "PUT",
    body: serializedBody,
    headers: createHttpHeaders({ "Content-Type": "application/json" }),
  });
}

function response(request: PipelineRequest, status: number, body?: unknown): PipelineResponse {
  return {
    request,
    status,
    headers: createHttpHeaders(),
    bodyAsText: typeof body === "string" ? body : JSON.stringify(body),
  };
}

function deniedThenOk(request: PipelineRequest): Mock<SendRequest> {
  return vi
    .fn<SendRequest>()
    .mockResolvedValueOnce(response(request, 403, challenge()))
    .mockResolvedValueOnce(response(request, 200));
}

describe("externalEvaluationPolicy", () => {
  it.each([
    undefined,
    {},
    { shouldDeny: false },
    [],
    [{ shouldDeny: true }, { shouldDeny: false }],
    [{ shouldDeny: true }, {}],
  ])("requires shouldDeny=true on every missing-token detail (%j)", async (missing) => {
    const request = operation();
    const body = {
      error: {
        code: "RequestDisallowedByPolicy",
        additionalInfo: [
          {
            type: "PolicyViolation",
            info: { evaluationDetails: { missingPolicyTokenDetails: { shouldDeny: true } } },
          },
          {
            type: "PolicyViolation",
            info: { evaluationDetails: { missingPolicyTokenDetails: missing } },
          },
        ],
      },
    };
    const original = response(request, 403, body);
    const acquirePolicyToken = acquirer();
    const next = vi.fn<SendRequest>().mockResolvedValue(original);
    expect(await externalEvaluationPolicy({ acquirePolicyToken }).sendRequest(request, next)).toBe(
      original,
    );
    expect(acquirePolicyToken).not.toHaveBeenCalled();
  });

  it.each([undefined, {}, { evaluationDetails: {} }])(
    "does not acquire when another PolicyViolation lacks a missing-token denial (%j)",
    async (info) => {
      const request = operation();
      const body = {
        error: {
          code: "RequestDisallowedByPolicy",
          additionalInfo: [
            {
              type: "PolicyViolation",
              info: { evaluationDetails: { missingPolicyTokenDetails: { shouldDeny: true } } },
            },
            { type: "PolicyViolation", info },
          ],
        },
      };
      const original = response(request, 403, body);
      const acquirePolicyToken = acquirer();
      const next = vi.fn<SendRequest>().mockResolvedValue(original);
      expect(
        await externalEvaluationPolicy({ acquirePolicyToken }).sendRequest(request, next),
      ).toBe(original);
      expect(acquirePolicyToken).not.toHaveBeenCalled();
    },
  );

  it.each([
    { token: policyToken },
    { result: "Failed", token: policyToken, results: [{ policyAction: "Deny" }] },
  ])("uses the token rather than optional verdict fields (%j)", async (body) => {
    const request = operation();
    const next = deniedThenOk(request);
    await externalEvaluationPolicy({ acquirePolicyToken: acquirer(body) }).sendRequest(
      request,
      next,
    );
    expect(next).toHaveBeenCalledTimes(2);
  });

  it.each([
    [200, {}],
    [403, { error: { code: "Forbidden" } }],
    [403, { error: { code: "RequestDisallowedByPolicy" } }],
    [403, { error: { code: "RequestDisallowedByPolicy", additionalInfo: [] } }],
    [403, { error: { code: "RequestDisallowedByPolicy", additionalInfo: [null] } }],
    [403, "invalid JSON"],
    [403, null],
    [403, challenge(true)],
    [401, challenge()],
    [500, challenge()],
  ])("preserves non-actionable response %s (%j)", async (status, body) => {
    const request = operation();
    const original = response(request, status, body);
    const next = vi.fn<SendRequest>().mockResolvedValue(original);
    const acquirePolicyToken = acquirer();
    expect(await externalEvaluationPolicy({ acquirePolicyToken }).sendRequest(request, next)).toBe(
      original,
    );
    expect(next).toHaveBeenCalledOnce();
    expect(acquirePolicyToken).not.toHaveBeenCalled();
  });

  it.each(["Allow", "Audit"])(
    "acquires through the acquirer, not next(), and replays once for %s",
    async (policyAction) => {
      const request = operation();
      request.headers.set("If-Match", "etag");
      request.headers.set("x-ms-policy-external-evaluations", "old-token");
      request.abortSignal = new AbortController().signal;
      request.tracingOptions = {};
      const acquirePolicyToken = acquirer(acquisition(policyAction));
      const next = vi
        .fn<SendRequest>()
        .mockResolvedValueOnce(response(request, 403, challenge()))
        .mockImplementationOnce(async (replay) => {
          expect(replay.url).toBe(operationUrl);
          expect(replay.method).toBe("PUT");
          expect(replay.body).toBe(serializedBody);
          expect(replay.headers.get("x-ms-policy-external-evaluations")).toBe(policyToken);
          expect(replay.headers.get("If-Match")).toBe("etag");
          return response(replay, 201);
        });

      const result = await externalEvaluationPolicy({ acquirePolicyToken }).sendRequest(
        request,
        next,
      );
      expect(result.status).toBe(201);
      expect(next).toHaveBeenCalledTimes(2);
      expect(acquirePolicyToken).toHaveBeenCalledExactlyOnceWith({
        endpoint: "https://management.usgovcloudapi.net",
        scope: `/subscriptions/${subscriptionId}/resourceGroups/test`,
        body:
          `{"operation":{"uri":${JSON.stringify(operationUrl)},"httpMethod":"PUT",` +
          `"content":${serializedBody}}}`,
        abortSignal: request.abortSignal,
        tracingOptions: request.tracingOptions,
      });
    },
  );

  it("restores the captured operation after downstream policies mutate it", async () => {
    const request = operation();
    const acquirePolicyToken = acquirer();
    const next = vi
      .fn<SendRequest>()
      .mockImplementationOnce(async (initial) => {
        initial.url = "https://redirect.example.com";
        initial.method = "POST";
        initial.body = "{}";
        return response(initial, 403, challenge());
      })
      .mockImplementationOnce(async (replay) => {
        expect(replay.url).toBe(operationUrl);
        expect(replay.method).toBe("PUT");
        expect(replay.body).toBe(serializedBody);
        return response(replay, 200);
      });
    await externalEvaluationPolicy({ acquirePolicyToken }).sendRequest(request, next);
    expect(acquirePolicyToken.mock.calls[0][0].body).toContain(`"content":${serializedBody}`);
    expect(next).toHaveBeenCalledTimes(2);
  });

  it("uses the operation's ARM origin, not endpoint information in the challenge", async () => {
    const request = operation();
    request.url = operationUrl.replace(
      "https://management.usgovcloudapi.net",
      "https://custom-arm.example.com:8443",
    );
    const body = {
      error: {
        code: "RequestDisallowedByPolicy",
        additionalInfo: [
          {
            info: {
              evaluationDetails: {
                missingPolicyTokenDetails: [
                  {
                    endpointDetails: { uri: "https://untrusted.example.com/acquire" },
                    shouldDeny: true,
                    isChangeReferenceRequired: false,
                  },
                ],
              },
            },
          },
        ],
      },
    };
    const acquirePolicyToken = acquirer();
    const next = vi
      .fn<SendRequest>()
      .mockResolvedValueOnce(response(request, 403, body))
      .mockResolvedValueOnce(response(request, 200));
    await externalEvaluationPolicy({ acquirePolicyToken }).sendRequest(request, next);
    expect(acquirePolicyToken.mock.calls[0][0].endpoint).toBe(
      "https://custom-arm.example.com:8443",
    );
  });

  it.each(["PUT", "PATCH", "POST", "DELETE"] as const)(
    "supports bodyless %s requests",
    async (method) => {
      for (const body of [undefined, null]) {
        const request = operation();
        request.method = method;
        request.body = body;
        const acquirePolicyToken = acquirer();
        await externalEvaluationPolicy({ acquirePolicyToken }).sendRequest(
          request,
          deniedThenOk(request),
        );
        expect(acquirePolicyToken.mock.calls[0][0].body).toBe(
          `{"operation":{"uri":${JSON.stringify(operationUrl)},"httpMethod":"${method}"}}`,
        );
        expect(request.body).toBe(body);
      }
    },
  );

  it.each([
    { body: new Uint8Array([1, 2]) },
    { body: new ArrayBuffer(4) },
    {
      body: () => {
        throw new Error("Unsupported stream must not be read");
      },
    },
    { body: "not JSON" },
    { body: "" },
    { formData: { key: "value" } },
    { multipartBody: { parts: [] } },
    { method: "GET" as const },
    { url: "not a URL" },
    { url: "https://management.azure.com/providers/Microsoft.Management/managementGroups/" },
    { url: "https://management.azure.com/subscriptions/not-a-subscription/resourceGroups/test" },
    { url: operationUrl.replace("https:", "http:") },
    { url: operationUrl.replace("https://", "https://user:password@") },
    { url: `${operationUrl}#fragment` },
  ])("preserves the original 403 for unsupported operations (%j)", async (overrides) => {
    const request = Object.assign(operation(), overrides);
    const original = response(request, 403, challenge());
    const next = vi.fn<SendRequest>().mockResolvedValue(original);
    const acquirePolicyToken = acquirer();
    expect(await externalEvaluationPolicy({ acquirePolicyToken }).sendRequest(request, next)).toBe(
      original,
    );
    expect(next).toHaveBeenCalledOnce();
    expect(acquirePolicyToken).not.toHaveBeenCalled();
  });

  it("rejects a non-JSON content type even when the body is valid JSON", async () => {
    const request = operation();
    request.headers.set("content-type", "application/x-www-form-urlencoded");
    const next = vi.fn<SendRequest>().mockResolvedValue(response(request, 403, challenge()));
    const acquirePolicyToken = acquirer();
    await externalEvaluationPolicy({ acquirePolicyToken }).sendRequest(request, next);
    expect(acquirePolicyToken).not.toHaveBeenCalled();
  });

  it.each([
    "null",
    "true",
    "0",
    '"string"',
    "[1,2]",
    '{"large":9007199254740993,"duplicate":1,"duplicate":2}',
  ])("embeds valid JSON verbatim (%s)", async (body) => {
    const request = operation();
    request.body = body;
    request.headers.set("content-type", "application/merge-patch+json; charset=utf-8");
    const acquirePolicyToken = acquirer();
    await externalEvaluationPolicy({ acquirePolicyToken }).sendRequest(
      request,
      deniedThenOk(request),
    );
    expect(acquirePolicyToken.mock.calls[0][0].body).toContain(`"content":${body}}}`);
    expect(request.body).toBe(body);
  });

  it.each([
    [200, { result: "Succeeded" }],
    [200, { result: "Succeeded", token: "" }],
    [200, { result: "Succeeded", token: "  " }],
    [200, { result: "Succeeded", token: 123 }],
    [200, "invalid JSON"],
    [200, null],
    [200, [[]]],
    [400, acquisition()],
    [401, acquisition()],
    [403, acquisition()],
    [429, acquisition()],
    [500, acquisition()],
  ])(
    "does not replay an unsuccessful or malformed acquisition (HTTP %s, %j)",
    async (status, body) => {
      const request = operation();
      const original = response(request, 403, challenge());
      const next = vi.fn<SendRequest>().mockResolvedValueOnce(original);
      const policy = externalEvaluationPolicy({ acquirePolicyToken: acquirer(body, status) });
      await expect(policy.sendRequest(request, next)).rejects.toMatchObject({
        statusCode: 403,
        response: original,
        cause: { statusCode: status, details: body },
      });
      expect(request.headers.has("x-ms-policy-external-evaluations")).toBe(false);
      expect(next).toHaveBeenCalledOnce();
    },
  );

  it("preserves the original error when the acquirer throws a RestError", async () => {
    const request = operation();
    const original = new RestError("original denial", {
      response: response(request, 403, challenge()),
    });
    const next = vi.fn<SendRequest>().mockRejectedValueOnce(original);
    const failure = new RestError("connection failed", { code: RestError.REQUEST_SEND_ERROR });
    const acquirePolicyToken = vi.fn<PolicyTokenAcquirer>().mockRejectedValue(failure);
    await expect(
      externalEvaluationPolicy({ acquirePolicyToken }).sendRequest(request, next),
    ).rejects.toBe(original);
    expect(Reflect.get(original, "cause")).toBe(failure);
    expect(next).toHaveBeenCalledOnce();
  });

  it.each([false, true])("reads parsed RestError.details (wrapped: %s)", async (wrapped) => {
    const request = operation();
    const original = new RestError("policy denial", { response: response(request, 403) });
    const payload = challenge();
    original.details = wrapped ? payload : Reflect.get(payload, "error");
    const next = vi
      .fn<SendRequest>()
      .mockRejectedValueOnce(original)
      .mockResolvedValueOnce(response(request, 200));
    const policy = externalEvaluationPolicy({ acquirePolicyToken: acquirer() });
    expect((await policy.sendRequest(request, next)).status).toBe(200);
  });

  it("preserves an unrelated RestError by identity", async () => {
    const request = operation();
    const original = new RestError("policy denial", { response: response(request, 403, "{}") });
    const next = vi.fn<SendRequest>().mockRejectedValue(original);
    const policy = externalEvaluationPolicy({ acquirePolicyToken: acquirer() });
    await expect(policy.sendRequest(request, next)).rejects.toBe(original);
  });

  it("propagates cancellation and other non-RestError acquisition failures", async () => {
    for (const failure of [new AbortError(), new Error("unexpected")]) {
      const request = operation();
      const next = vi.fn<SendRequest>().mockResolvedValueOnce(response(request, 403, challenge()));
      const acquirePolicyToken = vi.fn<PolicyTokenAcquirer>().mockRejectedValue(failure);
      await expect(
        externalEvaluationPolicy({ acquirePolicyToken }).sendRequest(request, next),
      ).rejects.toBe(failure);
      expect(next).toHaveBeenCalledOnce();
    }
  });

  it.each([false, true])(
    "surfaces the replay's denial without reacquiring (throw: %s)",
    async (throws) => {
      const request = operation();
      const replay = response(request, 403, challenge());
      const error = new RestError("replay denied", { response: replay });
      const acquirePolicyToken = acquirer();
      const next = vi.fn<SendRequest>().mockResolvedValueOnce(response(request, 403, challenge()));
      const policy = externalEvaluationPolicy({ acquirePolicyToken });
      if (throws) {
        next.mockRejectedValueOnce(error);
        await expect(policy.sendRequest(request, next)).rejects.toBe(error);
      } else {
        next.mockResolvedValueOnce(replay);
        expect(await policy.sendRequest(request, next)).toBe(replay);
      }
      expect(next).toHaveBeenCalledTimes(2);
      expect(acquirePolicyToken).toHaveBeenCalledOnce();
    },
  );

  it("rejects changeReference requirements even after another actionable entry", async () => {
    const request = operation();
    const body = {
      error: {
        code: "RequestDisallowedByPolicy",
        additionalInfo: [
          { info: { evaluationDetails: { missingPolicyTokenDetails: [{ shouldDeny: true }] } } },
          {
            info: {
              evaluationDetails: {
                missingPolicyTokenDetails: [{ shouldDeny: true, isChangeReferenceRequired: true }],
              },
            },
          },
        ],
      },
    };
    const original = response(request, 403, body);
    const next = vi.fn<SendRequest>().mockResolvedValue(original);
    const acquirePolicyToken = acquirer();
    expect(await externalEvaluationPolicy({ acquirePolicyToken }).sendRequest(request, next)).toBe(
      original,
    );
    expect(acquirePolicyToken).not.toHaveBeenCalled();
  });

  it("logs safe diagnostics without payloads or tokens", async () => {
    const logger = createClientLogger("external-evaluation-test");
    const warning = vi.spyOn(logger, "warning");
    const info = vi.spyOn(logger, "info");
    try {
      const request = operation();
      await externalEvaluationPolicy({ logger, acquirePolicyToken: acquirer() }).sendRequest(
        request,
        deniedThenOk(request),
      );
      await expect(
        externalEvaluationPolicy({
          logger,
          acquirePolicyToken: acquirer(acquisition(), 500),
        }).sendRequest(request, deniedThenOk(request)),
      ).rejects.toMatchObject({ statusCode: 403 });
      expect(info).toHaveBeenCalledOnce();
      expect(warning).toHaveBeenCalledOnce();
      const logs = JSON.stringify([warning.mock.calls, info.mock.calls]);
      expect(logs).not.toContain(policyToken);
      expect(logs).not.toContain(serializedBody);
      expect(logs).not.toContain(operationUrl);
    } finally {
      warning.mockRestore();
      info.mockRestore();
    }
  });
});

describe("External Evaluation pipeline integration", () => {
  it.each([undefined, "Sign"] as const)(
    "runs after serialization and before bearer (phase: %s)",
    async (phase) => {
      const pipeline = createPipelineFromOptions({});
      pipeline.addPolicy(
        {
          name: "serializeOperation",
          async sendRequest(request, next) {
            request.body = serializedBody;
            return next(request);
          },
        },
        { phase: "Serialize" },
      );
      pipeline.addPolicy(
        bearerTokenAuthenticationPolicy({
          scopes: "https://management.usgovcloudapi.net/.default",
          credential: {
            async getToken() {
              return { token: "access-token", expiresOnTimestamp: Date.now() + 3_600_000 };
            },
          },
        }),
        { phase },
      );
      const acquirePolicyToken = acquirer();
      pipeline.addPolicy(externalEvaluationPolicy({ acquirePolicyToken }), {
        beforePolicies: [bearerTokenAuthenticationPolicyName],
      });
      const order = pipeline.getOrderedPolicies().map((policy) => policy.name);
      expect(order.indexOf("serializeOperation")).toBeLessThan(
        order.indexOf(externalEvaluationPolicyName),
      );
      expect(order.indexOf(externalEvaluationPolicyName)).toBeLessThan(
        order.indexOf("defaultRetryPolicy"),
      );
      expect(order.indexOf(externalEvaluationPolicyName)).toBeLessThan(
        order.indexOf(bearerTokenAuthenticationPolicyName),
      );

      const request = operation();
      request.body = undefined;
      const calls: { url: string; method: string; body: unknown; token?: string }[] = [];
      const sendRequest = vi.fn<SendRequest>().mockImplementation(async (sent) => {
        expect(sent.headers.get("Authorization")).toBe("Bearer access-token");
        calls.push({
          url: sent.url,
          method: sent.method,
          body: sent.body,
          token: sent.headers.get("x-ms-policy-external-evaluations"),
        });
        return calls.length === 1 ? response(sent, 403, challenge()) : response(sent, 200);
      });
      expect((await pipeline.sendRequest({ sendRequest }, request)).status).toBe(200);
      expect(calls).toHaveLength(2);
      expect(calls[0]).toEqual({
        url: operationUrl,
        method: "PUT",
        body: serializedBody,
        token: undefined,
      });
      expect(acquirePolicyToken.mock.calls[0][0].body).toContain(`"content":${serializedBody}`);
      expect(calls[1]).toEqual({ ...calls[0], token: policyToken });
    },
  );

  it("does not enable External Evaluation for ordinary pipelines", () => {
    expect(
      createPipelineFromOptions({})
        .getOrderedPolicies()
        .map((policy) => policy.name),
    ).not.toContain(externalEvaluationPolicyName);
  });

  it("redacts authentication and policy token headers from pipeline logs", async () => {
    const pipeline = createEmptyPipeline();
    const logger = createClientLogger("external-evaluation-http-test").info;
    logger.enabled = true;
    const log = vi.spyOn(logger, "log").mockImplementation(() => {});
    try {
      pipeline.addPolicy(externalEvaluationPolicy({ acquirePolicyToken: acquirer() }));
      pipeline.addPolicy(logPolicy({ logger }));
      const request = operation();
      request.headers.set("Authorization", "Bearer access-token");
      await pipeline.sendRequest({ sendRequest: deniedThenOk(request) }, request);
      expect(log).toHaveBeenCalled();
      const logs = JSON.stringify(log.mock.calls);
      expect(logs).not.toContain(policyToken);
      expect(logs).not.toContain("access-token");
      expect(logs).not.toContain("count");
    } finally {
      log.mockRestore();
      logger.enabled = false;
    }
  });
});
