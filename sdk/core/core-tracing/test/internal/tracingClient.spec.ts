// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type {
  Instrumenter,
  TracingClient,
  TracingContext,
  TracingSpan,
} from "../../src/interfaces.js";
import {
  createDefaultInstrumenter,
  createDefaultTracingSpan,
  useInstrumenter,
} from "../../src/instrumenter.js";
import { createTracingContext, knownContextKeys } from "../../src/tracingContext.js";
import { describe, it, assert, expect, beforeEach, afterEach, vi } from "vitest";
import { createTracingClient } from "../../src/tracingClient.js";

describe("TracingClient", () => {
  let instrumenter: Instrumenter;
  let span: TracingSpan;
  let context: TracingContext;
  let client: TracingClient;
  const expectedNamespace = "Microsoft.Test";

  beforeEach(() => {
    instrumenter = createDefaultInstrumenter();
    span = createDefaultTracingSpan();
    context = createTracingContext();

    useInstrumenter(instrumenter);
    client = createTracingClient({
      namespace: expectedNamespace,
      packageName: "test-package",
      packageVersion: "1.0.0",
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe("#startSpan", () => {
    it("sets namespace on span", () => {
      // Set our instrumenter to always return the same span and context so we
      // can inspect them.
      instrumenter.startSpan = () => {
        return {
          span,
          tracingContext: context,
        };
      };
      const setAttributeSpy = vi.spyOn(span, "setAttribute");
      client.startSpan("test", {});
      expect(setAttributeSpy).toBeCalledWith("az.namespace", expectedNamespace);
      expect(setAttributeSpy).toBeCalledWith(
        "azure.resource_provider.namespace",
        expectedNamespace,
      );
    });

    it("omits the modern namespace attribute when the namespace is empty and there is no parent", () => {
      const emptyNamespaceClient = createTracingClient({
        namespace: "",
        packageName: "test-package",
        packageVersion: "1.0.0",
      });
      vi.spyOn(instrumenter, "startSpan").mockReturnValue({ span, tracingContext: context });
      const setAttributeSpy = vi.spyOn(span, "setAttribute");

      emptyNamespaceClient.startSpan("test");

      expect(setAttributeSpy).toHaveBeenCalledWith("az.namespace", "");
      expect(setAttributeSpy.mock.calls.map(([name]) => name)).not.toContain(
        "azure.resource_provider.namespace",
      );
    });

    it("sets the inherited namespace on a child span", () => {
      const startSpan = instrumenter.startSpan;
      vi.spyOn(instrumenter, "startSpan").mockImplementation((name, options) => {
        const result = startSpan(name, options);
        vi.spyOn(result.span, "setAttribute");
        return result;
      });

      const parent = client.startSpan("parent");
      const childClient = createTracingClient({
        namespace: "Microsoft.Child",
        packageName: "child-package",
        packageVersion: "1.0.0",
      });
      const child = childClient.startSpan("child", parent.updatedOptions);

      expect(child.span.setAttribute).toHaveBeenCalledWith("az.namespace", expectedNamespace);
      expect(child.span.setAttribute).toHaveBeenCalledWith(
        "azure.resource_provider.namespace",
        expectedNamespace,
      );
      assert.equal(
        child.updatedOptions.tracingOptions.tracingContext.getValue(knownContextKeys.namespace),
        expectedNamespace,
      );
    });

    it("passes package information to instrumenter", () => {
      const instrumenterStartSpanSpy = vi.spyOn(instrumenter, "startSpan");
      client.startSpan("test", {});
      expect(instrumenterStartSpanSpy).toHaveBeenCalledOnce();
      expect(instrumenterStartSpanSpy).toHaveBeenCalledWith("test", {
        packageName: "test-package",
        packageVersion: "1.0.0",
        tracingContext: undefined,
      });
    });

    it("sets namespace on context", () => {
      const { updatedOptions } = client.startSpan("test");
      assert.equal(
        updatedOptions.tracingOptions?.tracingContext?.getValue(knownContextKeys.namespace),
        expectedNamespace,
      );
    });

    it("does not override existing namespace on context", () => {
      context = createTracingContext().setValue(knownContextKeys.namespace, "Existing.Namespace");
      const { updatedOptions } = client.startSpan("test", {
        tracingOptions: { tracingContext: context },
      });
      assert.equal(
        updatedOptions.tracingOptions?.tracingContext?.getValue(knownContextKeys.namespace),
        "Existing.Namespace",
      );
    });

    it("Returns tracingContext in updatedOptions", () => {
      let { updatedOptions } = client.startSpan<Record<string, unknown>>("test");
      assert.exists(updatedOptions.tracingOptions.tracingContext);
      updatedOptions = client.startSpan("test", updatedOptions).updatedOptions;
      assert.exists(updatedOptions.tracingOptions.tracingContext);
    });

    it("Does not erase unknown tracingOptions", () => {
      // this test is to future-proof any tracingOptions we might add
      const { updatedOptions } = client.startSpan<Record<string, unknown>>("test", {
        tracingOptions: { unknownProp: true } as any,
      });
      assert.exists((updatedOptions.tracingOptions as any).unknownProp);
    });
  });

  describe("#withSpan", () => {
    const spanName = "test-span";

    it("sets namespace on span", async () => {
      // Set our instrumenter to always return the same span and context so we
      // can inspect them.
      instrumenter.startSpan = () => {
        return {
          span,
          tracingContext: context,
        };
      };
      const setAttributeSpy = vi.spyOn(span, "setAttribute");
      await client.withSpan(spanName, {}, async () => {
        // no op
      });
      expect(setAttributeSpy).toBeCalledWith("az.namespace", expectedNamespace);
      expect(setAttributeSpy).toBeCalledWith(
        "azure.resource_provider.namespace",
        expectedNamespace,
      );
    });

    it("passes options and span to callback", async () => {
      await client.withSpan(spanName, { foo: "foo", bar: "bar" } as any, (options, currentSpan) => {
        assert.exists(currentSpan);
        assert.exists(options);
        assert.equal(options.foo, "foo");
        assert.equal(options.bar, "bar");
        return true;
      });
    });

    it("promisifies synchronous functions", async () => {
      const result = await client.withSpan(spanName, {}, () => {
        return 5;
      });
      assert.equal(result, 5);
    });

    it("supports asynchronous functions", async () => {
      const result = await client.withSpan(spanName, {}, () => {
        return Promise.resolve(5);
      });
      assert.equal(result, 5);
    });

    it("returns context with all existing properties", async () => {
      const [key, value] = [Symbol.for("key"), "value"];
      const parentContext = createTracingContext().setValue(key, value);
      await client.withSpan(
        spanName,
        {
          tracingOptions: {
            tracingContext: parentContext,
          },
        },
        (updatedOptions) => {
          assert.strictEqual(updatedOptions.tracingOptions.tracingContext.getValue(key), value);
        },
      );
    });

    describe("with a successful callback", () => {
      it("sets status on the span", async () => {
        // Set our instrumenter to always return the same span and context so we
        // can inspect them.
        instrumenter.startSpan = () => {
          return {
            span,
            tracingContext: context,
          };
        };
        const setStatusSpy = vi.spyOn(span, "setStatus");
        await client.withSpan(spanName, {}, () => Promise.resolve(42));

        expect(setStatusSpy).toHaveBeenCalledWith({ status: "success" });
      });
    });

    describe("with an error", () => {
      it("sets status on the span", async () => {
        // Set our instrumenter to always return the same span and context so we
        // can inspect them.
        instrumenter.startSpan = () => {
          return {
            span,
            tracingContext: context,
          };
        };
        const setStatusSpy = vi.spyOn(span, "setStatus");
        let errorThrown = false;
        try {
          await client.withSpan(spanName, {}, () => Promise.reject(new Error("test")));
        } catch (err: any) {
          errorThrown = true;
          expect(setStatusSpy).toHaveBeenCalledWith({ status: "error", error: err });
        }

        assert.isTrue(errorThrown);
      });
    });
  });

  describe("#parseTraceparentHeader", () => {
    it("delegates to the instrumenter", () => {
      const expectedContext = createTracingContext();
      const parseTraceparentHeaderSpy = vi
        .spyOn(instrumenter, "parseTraceparentHeader")
        .mockReturnValue(expectedContext);
      const result = client.parseTraceparentHeader("00-traceid-spanid-01");
      expect(parseTraceparentHeaderSpy).toHaveBeenCalledWith("00-traceid-spanid-01");
      assert.strictEqual(result, expectedContext);
    });
  });

  describe("#createRequestHeaders", () => {
    it("delegates to the instrumenter", () => {
      const expectedHeaders = { traceparent: "00-traceid-spanid-01" };
      const createRequestHeadersSpy = vi
        .spyOn(instrumenter, "createRequestHeaders")
        .mockReturnValue(expectedHeaders);
      const tracingContext = createTracingContext();
      const result = client.createRequestHeaders(tracingContext);
      expect(createRequestHeadersSpy).toHaveBeenCalledWith(tracingContext);
      assert.deepEqual(result, expectedHeaders);
    });
  });
});
