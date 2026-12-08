// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { describe, it, assert, beforeEach } from "vitest";
import {
  InMemorySpanExporter,
  SimpleSpanProcessor,
  TracerProvider,
} from "@opentelemetry/sdk-trace";
import { SpanStatusCode, trace } from "@opentelemetry/api";
import { OpenTelemetrySpanWrapper } from "../../src/spanWrapper.js";
import { getExportedSpan } from "./util/testHelpers.js";
import { inMemoryExporter } from "./util/setup.js";
import { RestError } from "@azure/core-rest-pipeline";

describe("OpenTelemetrySpanWrapper", () => {
  let span: OpenTelemetrySpanWrapper;

  beforeEach(() => {
    span = new OpenTelemetrySpanWrapper(trace.getTracer("test").startSpan("test-span"));
    inMemoryExporter.reset();
  });

  describe("#setStatus", () => {
    describe("with a successful status", () => {
      it("Maintains a span status of unset", () => {
        span.setStatus({ status: "success" });
        const otSpan = getExportedSpan(span);
        assert.deepEqual(otSpan.status, { code: SpanStatusCode.UNSET });
      });
    });

    describe("with an error", () => {
      it("sets the failed status on the span", () => {
        span.setStatus({ status: "error" });
        const otSpan = getExportedSpan(span);
        assert.deepEqual(otSpan.status, { code: SpanStatusCode.ERROR });
      });

      it("records the exception if provided", () => {
        const error = new Error("test");
        span.setStatus({ status: "error", error });

        const otSpan = getExportedSpan(span);
        assert.lengthOf(otSpan.events, 1);
        const exception = otSpan.events[0];
        assert.equal(exception.name, "exception");
        assert.equal(exception.attributes!["exception.message"], error.message);
      });
    });

    describe("with a non-recordable error", () => {
      const error = new RestError("test", {
        statusCode: 304,
      });

      it("leaves the status unset", () => {
        span.setStatus({ status: "error", error });
        const otSpan = getExportedSpan(span);
        assert.equal(otSpan.status.code, SpanStatusCode.UNSET);
      });

      it("does not record an exception", () => {
        span.setStatus({ status: "error", error });
        const otSpan = getExportedSpan(span);
        assert.lengthOf(otSpan.events, 0);
      });
    });
  });

  describe("#setAttribute", () => {
    it("records the attribute on the span", () => {
      span.setAttribute("test", "value");
      span.setAttribute("array", ["value"]);
      span.setAttribute("object", { nested: 42 });

      const otSpan = getExportedSpan(span);
      assert.deepEqual(otSpan.attributes, {
        test: "value",
        array: ["value"],
        object: { nested: 42 },
      });
    });

    it("ignores null", () => {
      span.setAttribute("test", null);

      const otSpan = getExportedSpan(span);
      assert.isEmpty(otSpan.attributes);
    });

    it("ignores undefined", () => {
      span.setAttribute("test", undefined);

      const otSpan = getExportedSpan(span);
      assert.isEmpty(otSpan.attributes);
    });
  });

  describe("#addEvent", () => {
    it("records events on the span", () => {
      span.addEvent("test", {
        startTime: new Date(2024, 1, 1),
        attributes: { key: "value" },
      });

      const otSpan = getExportedSpan(span);
      assert.lengthOf(otSpan.events, 1);
      const event = otSpan.events[0];
      assert.equal(event.name, "test");
      assert.deepEqual(event.attributes, { key: "value" });
      assert.equal(
        event.time[0],
        new Date(2024, 1, 1).getTime() / 1000 /** Millseconds to seconds */,
      );
    });

    it("uses the provider limit and reports dropped event attributes", async () => {
      const exporter = new InMemorySpanExporter();
      const provider = new TracerProvider({
        spanLimits: { attributePerEventCountLimit: 129 },
        spanProcessors: [new SimpleSpanProcessor({ exporter })],
      });
      try {
        const wrapped = new OpenTelemetrySpanWrapper(provider.getTracer("test").startSpan("test"));
        const attributes = Object.fromEntries(
          Array.from({ length: 130 }, (_, i) => [`key${i}`, i]),
        );
        wrapped.addEvent("test", { attributes });
        wrapped.end();
        const [event] = exporter.getFinishedSpans()[0].events;
        assert.lengthOf(Object.keys(event.attributes!), 129);
        assert.equal(event.droppedAttributesCount, 1);
      } finally {
        await provider.shutdown();
      }
    });

    it("drops invalid event attributes", () => {
      span.addEvent("test", {
        attributes: { key: { key1: 5 } },
      });

      const otSpan = getExportedSpan(span);
      assert.lengthOf(otSpan.events, 1);
      const event = otSpan.events[0];
      assert.deepEqual(event.attributes, {});
    });
  });

  describe("#recordException", () => {
    it("sets the error on the wrapped span", () => {
      const error = new Error("test");
      span.recordException(error);

      const otSpan = getExportedSpan(span);
      assert.lengthOf(otSpan.events, 1);
      const exception = otSpan.events[0];
      assert.equal(exception.name, "exception");
      assert.equal(exception.attributes!["exception.message"], error.message);
    });
  });

  describe("#isRecording", () => {
    it("returns the value of the wrapped span", () => {
      // Our setup creates recording spans
      assert.isTrue(span.isRecording());
    });
  });
});
