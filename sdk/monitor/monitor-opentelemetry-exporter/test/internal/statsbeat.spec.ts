// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { ExportResultCode } from "@opentelemetry/core";
import { azureVmDetector } from "@opentelemetry/resource-detector-azure";
import { detectResources, resourceFromAttributes } from "@opentelemetry/resources";
import { _setDetectedAzureResource } from "../../src/_configuration/index.js";
import { failedBreezeResponse, successfulBreezeResponse } from "../utils/breezeTestUtils.js";
import {
  DEFAULT_BREEZE_ENDPOINT,
  ENV_DISABLE_STATSBEAT,
  LEGACY_ENV_DISABLE_STATSBEAT,
} from "../../src/Declarations/Constants.js";
import nock from "nock";
import { NetworkStatsbeatMetrics } from "../../src/export/statsbeat/networkStatsbeatMetrics.js";
import {
  AZURE_MONITOR_AUTO_ATTACH,
  EU_CONNECTION_STRING,
  NETWORK_STATSBEAT_ENDPOINT,
  NON_EU_CONNECTION_STRING,
  StatsbeatCounter,
} from "../../src/export/statsbeat/types.js";
import { LongIntervalStatsbeatMetrics } from "../../src/export/statsbeat/longIntervalStatsbeatMetrics.js";
import { StatsbeatManager } from "../../src/export/statsbeat/statsbeatManager.js";
import { ConfigurationManager } from "../../src/_configuration/configurationManager.js";
import { getInstance as getContext } from "../../src/platform/nodejs/context/context.js";
import { AzureMonitorTraceExporter } from "../../src/export/trace.js";
import { diag } from "@opentelemetry/api";
import {
  describe,
  it,
  assert,
  expect,
  vi,
  beforeAll,
  afterAll,
  beforeEach,
  afterEach,
} from "vitest";

describe("#AzureMonitorStatsbeatExporter", () => {
  process.env.LONG_INTERVAL_EXPORT_MILLIS = "100";
  process.env.AZURE_MONITOR_STATSBEAT_FEATURES = JSON.stringify({
    // Represents DISKRETRY and AADHANDLING features enabled
    feature: 3,
    // Represents REDIS and MONGODB instrumentations enabled
    instrumentation: 10,
  });

  const options = {
    instrumentationKey: "1aa11111-bbbb-1ccc-8ddd-eeeeffff3333",
    endpointUrl: "https://westeurope-5.in.applicationinsights.azure.com",
  };

  const exportOptions = {
    connectionString: `InstrumentationKey=1aa11111-bbbb-1ccc-8ddd-eeeeffff3333`,
  };

  const disableOfflineStorageOptions = {
    connectionString: `InstrumentationKey=1aa11111-bbbb-1ccc-8ddd-eeeeffff3333`,
    disableOfflineStorage: true,
  };

  describe("Export/Statsbeat", () => {
    let scope: nock.Interceptor;
    const envelope = {
      name: "Name",
      time: new Date(),
    };

    beforeAll(() => {
      nock.disableNetConnect();
      vi.spyOn(ConfigurationManager.getInstance(), "initialize").mockImplementation(() => {});
      for (const endpoint of [
        "https://westus-0.in.applicationinsights.azure.com",
        "https://westeurope-5.in.applicationinsights.azure.com",
      ]) {
        nock(endpoint)
          .post("/v2.1/track")
          .reply(200, JSON.stringify(successfulBreezeResponse(1)))
          .persist();
      }
      scope = nock(DEFAULT_BREEZE_ENDPOINT).post("/v2.1/track");

      it("should wait 15 seconds from startup to export long interval statsbeat", async () => {
        const longIntervalStatsbeat = LongIntervalStatsbeatMetrics.getInstance(options);
        const mockExport = vi.spyOn(longIntervalStatsbeat["longIntervalAzureExporter"], "export");
        longIntervalStatsbeat["initialize"]();
        expect(mockExport).not.toHaveBeenCalled();
        setTimeout(async () => {
          expect(mockExport).toHaveBeenCalled();
        }, 15000);
      });
    });

    afterAll(async () => {
      try {
        await StatsbeatManager.getInstance().shutdown();
      } finally {
        vi.restoreAllMocks();
        nock.cleanAll();
        nock.enableNetConnect();
      }
    });

    describe("Initialization, shutdown, and connection string functions", () => {
      it("should pass the options to the exporter and create an HTTP sender", () => {
        const exporter = new AzureMonitorTraceExporter(exportOptions);
        assert.isDefined(exporter["sender"]);
        assert.isDefined(exporter["options"]);
      });
      it("should initialize statsbeat by default", async () => {
        const exporter = new AzureMonitorTraceExporter(exportOptions);
        const response = successfulBreezeResponse(1);
        scope.reply(200, JSON.stringify(response));

        const result = await exporter["sender"]["exportEnvelopes"]([envelope]);
        assert.strictEqual(result.code, ExportResultCode.SUCCESS);
        assert.isDefined(exporter["sender"]["statsbeatManager"].networkStatsbeatMetrics);
        assert.strictEqual(
          exporter["sender"]["statsbeatManager"].networkStatsbeatMetrics?.["isInitialized"],
          true,
        );
      });

      it.each([
        ["westus-0", "https://westus-0.in.applicationinsights.azure.com", NON_EU_CONNECTION_STRING],
        ["westeurope-5", options.endpointUrl, EU_CONNECTION_STRING],
        [
          "GermanyNorth-42",
          "https://GermanyNorth-42.in.applicationinsights.azure.com",
          EU_CONNECTION_STRING,
        ],
      ])(
        "should route %s to the expected Statsbeat backend",
        async (host, endpointUrl, expected) => {
          (NetworkStatsbeatMetrics as any).instance = null;
          const statsbeat = NetworkStatsbeatMetrics.getInstance({
            instrumentationKey: "1aa11111-bbbb-1ccc-8ddd-eeeeffff3333",
            endpointUrl,
          });
          assert.strictEqual(statsbeat["host"], host);
          assert.strictEqual(statsbeat["connectionString"], expected);
          await statsbeat.shutdown();
        },
      );

      it("should retain Network Statsbeat state and dimensions after an EU redirect", async () => {
        (NetworkStatsbeatMetrics as any).instance = null;
        const statsbeat = NetworkStatsbeatMetrics.getInstance({
          instrumentationKey: "1aa11111-bbbb-1ccc-8ddd-eeeeffff3333",
          endpointUrl: DEFAULT_BREEZE_ENDPOINT,
        });
        try {
          statsbeat["networkStatsbeatCollection"] = [];
          statsbeat.countSuccess(100);
          statsbeat.countFailure(20, 500);
          statsbeat.countRetry(503);
          statsbeat.countThrottle(429);
          statsbeat.countException(new Error("network failure"));

          const collection = statsbeat["networkStatsbeatCollection"];
          const counter = collection[0];
          const provider = statsbeat["networkStatsbeatMeterProvider"];
          const reader = (provider as any)["_sharedState"].metricCollectors[0]["_metricReader"];
          const timer = reader["_interval"];
          const meter = statsbeat["networkStatsbeatMeter"];
          const exporter = statsbeat["networkAzureExporter"];
          const interval = statsbeat["statsCollectionShortInterval"];
          const lastTime = counter.lastTime;

          await statsbeat.updateEndpoint(
            "https://northeurope-0.in.applicationinsights.azure.com/v2.1/track",
          );

          assert.strictEqual(statsbeat["connectionString"], EU_CONNECTION_STRING);
          assert.strictEqual(
            statsbeat["networkAzureExporter"]["endpointUrl"],
            "https://westeurope-5.in.applicationinsights.azure.com",
          );
          assert.strictEqual(
            statsbeat["networkAzureExporter"]["instrumentationKey"],
            "7dc56bab-3c0c-4e9f-9ebb-d1acadee8d0f",
          );
          assert.strictEqual(statsbeat["networkStatsbeatCollection"], collection);
          assert.strictEqual(statsbeat["networkStatsbeatCollection"][0], counter);
          assert.strictEqual(statsbeat["networkStatsbeatMeterProvider"], provider);
          assert.strictEqual(
            (statsbeat["networkStatsbeatMeterProvider"] as any)["_sharedState"].metricCollectors[0][
              "_metricReader"
            ],
            reader,
          );
          assert.strictEqual(reader["_interval"], timer);
          assert.strictEqual(statsbeat["networkStatsbeatMeter"], meter);
          assert.strictEqual(statsbeat["networkAzureExporter"], exporter);
          assert.strictEqual(statsbeat["statsCollectionShortInterval"], interval);
          assert.strictEqual(counter.endpoint, NETWORK_STATSBEAT_ENDPOINT);
          assert.strictEqual(counter.host, "northeurope-0");
          assert.strictEqual(counter.totalRequestCount, 2);
          assert.strictEqual(counter.totalSuccessfulRequestCount, 1);
          assert.deepEqual(counter.totalFailedRequestCount, [{ statusCode: 500, count: 1 }]);
          assert.deepEqual(counter.retryCount, [{ statusCode: 503, count: 1 }]);
          assert.deepEqual(counter.throttleCount, [{ statusCode: 429, count: 1 }]);
          assert.deepEqual(counter.exceptionCount, [{ exceptionType: "Error", count: 1 }]);
          assert.strictEqual(counter.intervalRequestExecutionTime, 120);
          assert.strictEqual(counter.lastTime, lastTime);
          assert.deepEqual(statsbeat["networkProperties"], {
            endpoint: NETWORK_STATSBEAT_ENDPOINT,
            host: "northeurope-0",
          });

          statsbeat.countSuccess(30);
          assert.lengthOf(statsbeat["networkStatsbeatCollection"], 1);
          assert.strictEqual(counter.totalRequestCount, 3);
          assert.strictEqual(counter.totalSuccessfulRequestCount, 2);
          assert.strictEqual(counter.intervalRequestExecutionTime, 150);
        } finally {
          await statsbeat.shutdown();
          (NetworkStatsbeatMetrics as any).instance = null;
        }
      });

      it("should retain Long Interval Statsbeat infrastructure after a route change", async () => {
        (LongIntervalStatsbeatMetrics as any).instance = null;
        const statsbeat = LongIntervalStatsbeatMetrics.getInstance({
          instrumentationKey: "1aa11111-bbbb-1ccc-8ddd-eeeeffff3333",
          endpointUrl: DEFAULT_BREEZE_ENDPOINT,
        });
        const provider = statsbeat["longIntervalStatsbeatMeterProvider"];
        const reader = statsbeat["longIntervalMetricReader"];
        const timer = (reader as any)["_interval"];
        const meter = statsbeat["longIntervalStatsbeatMeter"];
        const exporter = statsbeat["longIntervalAzureExporter"];
        const featureGauge = statsbeat["featureStatsbeatGauge"];
        const attachGauge = statsbeat["attachStatsbeatGauge"];

        try {
          await statsbeat.updateEndpoint(
            "https://germanynorth-0.in.applicationinsights.azure.com/v2.1/track",
          );

          assert.strictEqual(statsbeat["connectionString"], EU_CONNECTION_STRING);
          assert.strictEqual(statsbeat["longIntervalStatsbeatMeterProvider"], provider);
          assert.strictEqual(statsbeat["longIntervalMetricReader"], reader);
          assert.strictEqual((statsbeat["longIntervalMetricReader"] as any)["_interval"], timer);
          assert.strictEqual(statsbeat["longIntervalStatsbeatMeter"], meter);
          assert.strictEqual(statsbeat["longIntervalAzureExporter"], exporter);
          assert.strictEqual(statsbeat["featureStatsbeatGauge"], featureGauge);
          assert.strictEqual(statsbeat["attachStatsbeatGauge"], attachGauge);
        } finally {
          await statsbeat.shutdown();
          (LongIntervalStatsbeatMetrics as any).instance = null;
        }
      });

      it("getShortHost", () => {
        const statsbeat = NetworkStatsbeatMetrics.getInstance(options);
        assert.strictEqual(
          statsbeat["getShortHost"]("http://westus02-1.in.applicationinsights.azure.com"),
          "westus02-1",
        );
        assert.strictEqual(
          statsbeat["getShortHost"]("https://westus02-1.in.applicationinsights.azure.com"),
          "westus02-1",
        );
        assert.strictEqual(statsbeat["getShortHost"]("https://dc.services.visualstudio.com"), "dc");
        assert.strictEqual(statsbeat["getShortHost"]("https://www.test.com"), "test");
      });

      it("should add correct network properties to the custom metric", () => {
        (NetworkStatsbeatMetrics as any).instance = null;
        const statsbeat = NetworkStatsbeatMetrics.getInstance(options);
        // Clear any existing state
        statsbeat["networkStatsbeatCollection"] = [];
        // eslint-disable-next-line no-unused-expressions
        statsbeat["statsCollectionShortInterval"];
        statsbeat.countSuccess(100);
        const metric = statsbeat["networkStatsbeatCollection"][0];
        assert.strictEqual(metric.intervalRequestExecutionTime, 100);
        assert.strictEqual(metric.totalSuccessfulRequestCount, 1);

        // Ensure network statsbeat attributes are populated
        assert.strictEqual(statsbeat["attach"], "Manual");
        assert.strictEqual(statsbeat["cikey"], "1aa11111-bbbb-1ccc-8ddd-eeeeffff3333");
        assert.strictEqual(statsbeat["language"], "node");
        assert.strictEqual(statsbeat["resourceProvider"], "unknown");
        assert.strictEqual(
          statsbeat["endpointUrl"],
          "https://westeurope-5.in.applicationinsights.azure.com",
        );
        assert.strictEqual(statsbeat["networkProperties"].endpoint, NETWORK_STATSBEAT_ENDPOINT);
        assert.isDefined(statsbeat["os"]);
        assert.isDefined(statsbeat["runtimeVersion"]);
        assert.isDefined(statsbeat["version"]);
      });

      it("should add correct attach value to the attach metric", async () => {
        const originalEnv = process.env;
        const newEnv = <{ [id: string]: string }>{};
        process.env = newEnv;
        newEnv[AZURE_MONITOR_AUTO_ATTACH] = "true";

        // Reset singleton to pick up new environment variable
        (NetworkStatsbeatMetrics as any).instance = null;
        const statsbeat = NetworkStatsbeatMetrics.getInstance(options);
        try {
          // Clear any existing state
          statsbeat["networkStatsbeatCollection"] = [];
          // eslint-disable-next-line no-unused-expressions
          statsbeat["statsCollectionShortInterval"];
          statsbeat.countSuccess(100);
          const metric = statsbeat["networkStatsbeatCollection"][0];
          assert.strictEqual(metric.intervalRequestExecutionTime, 100);

          // Ensure network statsbeat attributes are populated
          assert.strictEqual(statsbeat["attach"], "IntegratedAuto");
          assert.isDefined(getContext().tags["ai.internal.sdkVersion"]);
        } finally {
          process.env = originalEnv;
          await statsbeat.shutdown();
        }
      });

      it("should set common properties correctly", async () => {
        const originalEnv = process.env;
        const newEnv = <{ [id: string]: string }>{};
        newEnv.WEBSITE_SITE_NAME = "test";
        process.env = newEnv;
        // Reset the singleton to pick up new environment
        (NetworkStatsbeatMetrics as any).instance = null;
        const statsbeat = NetworkStatsbeatMetrics.getInstance(options);
        try {
          assert.strictEqual(statsbeat["commonProperties"]["rp"], "appsvc");
        } finally {
          process.env = originalEnv;
          // Reset singleton again for clean state
          (NetworkStatsbeatMetrics as any).instance = null;
          await statsbeat.shutdown();
        }
      });

      it("should add correct long interval properties to the custom metric", async () => {
        const longIntervalStatsbeatMetrics = LongIntervalStatsbeatMetrics.getInstance(options);
        try {
          // Represents the bitwise OR of NONE and AADHANDLING features
          assert.strictEqual(longIntervalStatsbeatMetrics["feature"], 3);
          // Represents the bitwise OR of MONGODB and REDIS instrumentations
          assert.strictEqual(longIntervalStatsbeatMetrics["instrumentation"], 10);
          assert.strictEqual(longIntervalStatsbeatMetrics["attachProperties"].rpId, "");
        } finally {
          await longIntervalStatsbeatMetrics.shutdown();
        }
      });

      it("should turn off statsbeat after max failures", async () => {
        const exporter = new AzureMonitorTraceExporter(exportOptions);
        const response = failedBreezeResponse(1, 200);
        scope.reply(200, JSON.stringify(response));
        exporter["sender"]["statsbeatFailureCount"] = 4;

        const result = await exporter["sender"]["exportEnvelopes"]([envelope]);
        assert.strictEqual(result.code, ExportResultCode.SUCCESS);
      });

      it("should not log error upon failed send if statsbeat is being sent", async () => {
        const mockExport = vi.spyOn(diag, "error");
        const exporter = new AzureMonitorTraceExporter(exportOptions);
        const response = failedBreezeResponse(1, 500);
        scope.reply(500, JSON.stringify(response));
        exporter["sender"]["isStatsbeatSender"] = true;
        await exporter["sender"]["exportEnvelopes"]([envelope]);
        // Filter out timeout errors which come from unrelated background timers
        const nonTimeoutCalls = mockExport.mock.calls.filter(
          (call) => !String(call[0]).includes("timed out"),
        );
        expect(nonTimeoutCalls.length).toBe(0);
      });
    });

    it("should mark statsbeat exporters as disableOfflineStorage when in the config", async () => {
      const exporter = new AzureMonitorTraceExporter(disableOfflineStorageOptions);
      const response = failedBreezeResponse(1, 502);
      scope.reply(200, JSON.stringify(response));
      exporter["sender"]["disableOfflineStorage"] = true;

      const result = await exporter["sender"]["exportEnvelopes"]([envelope]);
      assert.strictEqual(result.code, ExportResultCode.SUCCESS);
    });

    describe("Resource provider function", () => {
      let statsbeat: NetworkStatsbeatMetrics;

      beforeEach(() => {
        statsbeat = NetworkStatsbeatMetrics.getInstance(options);
      });

      afterEach(async () => {
        await statsbeat.shutdown();
      });

      it("it should determine if the rp is unknown", async () => {
        await statsbeat["getResourceProvider"]();
        assert.strictEqual(statsbeat["resourceProvider"], "unknown");
      });

      it("it should determine if the rp is an app service", async () => {
        const newEnv = <{ [id: string]: string }>{};
        newEnv["WEBSITE_SITE_NAME"] = "Test Website";
        newEnv["WEBSITE_HOME_STAMPNAME"] = "testhome";
        const originalEnv = process.env;
        process.env = newEnv;
        await statsbeat["getResourceProvider"]();
        process.env = originalEnv;
        assert.strictEqual(statsbeat["resourceProvider"], "appsvc");
        assert.strictEqual(statsbeat["resourceIdentifier"], "Test Website/testhome");
      });

      it("should determine if the rp is an Azure Function", async () => {
        const newEnv = <{ [id: string]: string }>{};
        newEnv["FUNCTIONS_WORKER_RUNTIME"] = "test";
        newEnv["WEBSITE_HOSTNAME"] = "testhost";
        const originalEnv = process.env;
        process.env = newEnv;
        await statsbeat["getResourceProvider"]();
        process.env = originalEnv;
        assert.strictEqual(statsbeat["resourceProvider"], "functions");
        assert.strictEqual(statsbeat["resourceIdentifier"], "testhost");
      });

      it.each(["standalone", "distro"])(
        "shares one pending VM probe for %s Statsbeat",
        async (mode) => {
          const manager = StatsbeatManager.getInstance();
          await manager.shutdown();
          await statsbeat.shutdown();
          const detect = vi.spyOn(azureVmDetector, "detect").mockReturnValue({
            attributes: {
              "cloud.platform": Promise.resolve("azure.vm"),
              "host.id": Promise.resolve("vm-123"),
              "cloud.resource_id": Promise.resolve(
                "/subscriptions/sub-123/resourceGroups/rg/providers/Microsoft.Compute/virtualMachines/my-vm",
              ),
            },
          });
          const originalEnv = process.env;
          process.env = {};
          try {
            const exporterOptions = { ...disableOfflineStorageOptions };
            if (mode === "distro") {
              _setDetectedAzureResource(
                exporterOptions,
                detectResources({ detectors: [azureVmDetector] }),
              );
            }
            const exporter = new AzureMonitorTraceExporter(exporterOptions);
            try {
              await vi.waitFor(() => {
                expect(manager.networkStatsbeatMetrics?.["commonProperties"].rp).toBe("vm");
                expect(manager.longIntervalStatsbeatMetrics?.["attachProperties"].rpId).toBe(
                  "vm-123/sub-123",
                );
              });
              expect(detect).toHaveBeenCalledTimes(1);
            } finally {
              await exporter.shutdown();
            }
          } finally {
            process.env = originalEnv;
            detect.mockRestore();
            await manager.shutdown();
          }
        },
      );

      it("should determine if the rp is AKS with AKS_ARM_NAMESPACE_ID", async () => {
        const newEnv = <{ [id: string]: string }>{};
        newEnv["AKS_ARM_NAMESPACE_ID"] = "testaks";
        const originalEnv = process.env;
        process.env = newEnv;

        await statsbeat["getResourceProvider"]();
        process.env = originalEnv;
        assert.strictEqual(statsbeat["resourceProvider"], "aks");
        assert.strictEqual(statsbeat["resourceIdentifier"], "testaks");
      });

      it.each([
        {
          env: {
            CLUSTER_RESOURCE_ID:
              "/subscriptions/sub/resourceGroups/rg/providers/Microsoft.ContainerService/managedClusters/cluster",
          },
          rp: "aks",
          rpId: "/subscriptions/sub/resourceGroups/rg/providers/Microsoft.ContainerService/managedClusters/cluster",
        },
        {
          env: {
            WEBSITE_SITE_NAME: "flex",
            WEBSITE_SKU: "FlexConsumption",
            WEBSITE_HOSTNAME: "flex.azurewebsites.net",
          },
          rp: "functions",
          rpId: "flex.azurewebsites.net",
        },
      ])(
        "uses the upstream $rp detector without probing VM metadata",
        async ({ env, rp, rpId }) => {
          const originalEnv = process.env;
          const detect = vi.spyOn(azureVmDetector, "detect");
          try {
            process.env = { ...env };
            await statsbeat["getResourceProvider"]();
            expect(statsbeat["resourceProvider"]).toBe(rp);
            expect(statsbeat["resourceIdentifier"]).toBe(rpId);
            expect(detect).not.toHaveBeenCalled();
          } finally {
            process.env = originalEnv;
            detect.mockRestore();
          }
        },
      );

      it("should determine if the rp is AKS with KUBERNETES_SERVICE_HOST", async () => {
        const newEnv = <{ [id: string]: string }>{};
        newEnv["KUBERNETES_SERVICE_HOST"] = "10.0.0.1";
        const originalEnv = process.env;
        process.env = newEnv;

        await statsbeat["getResourceProvider"]();
        process.env = originalEnv;
        assert.strictEqual(statsbeat["resourceProvider"], "aks");
        assert.strictEqual(statsbeat["resourceIdentifier"], "10.0.0.1");
      });

      it("should prioritize AKS_ARM_NAMESPACE_ID over KUBERNETES_SERVICE_HOST when both are present", async () => {
        const newEnv = <{ [id: string]: string }>{};
        newEnv["AKS_ARM_NAMESPACE_ID"] = "testaks";
        newEnv["KUBERNETES_SERVICE_HOST"] = "10.0.0.1";
        const originalEnv = process.env;
        process.env = newEnv;

        await statsbeat["getResourceProvider"]();
        process.env = originalEnv;
        assert.strictEqual(statsbeat["resourceProvider"], "aks");
        assert.strictEqual(statsbeat["resourceIdentifier"], "testaks");
      });

      it("does not invent a VM identifier when the detector omits the subscription", async () => {
        await statsbeat["getResourceProvider"](
          resourceFromAttributes({ "cloud.platform": "azure.vm", "host.id": "vm-123" }),
        );
        assert.strictEqual(statsbeat["resourceProvider"], "vm");
        assert.strictEqual(statsbeat["resourceIdentifier"], "");
      });
    });

    describe("App Service and Azure Functions Detection", () => {
      let statsbeat: NetworkStatsbeatMetrics;

      beforeEach(() => {
        statsbeat = NetworkStatsbeatMetrics.getInstance(options);
      });

      afterEach(async () => {
        await statsbeat.shutdown();
      });

      describe("isAppService() detection", () => {
        it("should detect App Service with WEBSITE_SITE_NAME but no FUNCTIONS_WORKER_RUNTIME", async () => {
          const newEnv = <{ [id: string]: string }>{};
          newEnv["WEBSITE_SITE_NAME"] = "my-test-webapp";
          // Explicitly do not set FUNCTIONS_WORKER_RUNTIME
          const originalEnv = process.env;
          process.env = newEnv;

          await statsbeat["getResourceProvider"]();

          process.env = originalEnv;
          assert.strictEqual(statsbeat["resourceProvider"], "appsvc");
          assert.strictEqual(statsbeat["resourceIdentifier"], "my-test-webapp");
        });

        it("should include home stamp name in resource identifier when available", async () => {
          const newEnv = <{ [id: string]: string }>{};
          newEnv["WEBSITE_SITE_NAME"] = "my-test-webapp";
          newEnv["WEBSITE_HOME_STAMPNAME"] = "waws-prod-test-001";
          const originalEnv = process.env;
          process.env = newEnv;

          await statsbeat["getResourceProvider"]();

          process.env = originalEnv;
          assert.strictEqual(statsbeat["resourceProvider"], "appsvc");
          assert.strictEqual(statsbeat["resourceIdentifier"], "my-test-webapp/waws-prod-test-001");
        });

        it("should not detect App Service when WEBSITE_SITE_NAME is missing", async () => {
          const newEnv = <{ [id: string]: string }>{};
          newEnv["WEBSITE_HOME_STAMPNAME"] = "waws-prod-test-001";
          // No WEBSITE_SITE_NAME
          const originalEnv = process.env;
          process.env = newEnv;

          await statsbeat["getResourceProvider"]();

          process.env = originalEnv;
          assert.strictEqual(statsbeat["resourceProvider"], "unknown");
        });
      });

      describe("isFunctionApp() detection", () => {
        it("should detect Azure Functions with both required environment variables", async () => {
          const newEnv = <{ [id: string]: string }>{};
          newEnv["WEBSITE_SITE_NAME"] = "my-function-app";
          newEnv["FUNCTIONS_WORKER_RUNTIME"] = "node";
          newEnv["WEBSITE_HOSTNAME"] = "my-function-app.azurewebsites.net";
          const originalEnv = process.env;
          process.env = newEnv;

          await statsbeat["getResourceProvider"]();

          process.env = originalEnv;
          assert.strictEqual(statsbeat["resourceProvider"], "functions");
          assert.strictEqual(statsbeat["resourceIdentifier"], "my-function-app.azurewebsites.net");
        });

        it("should detect Azure Functions with different worker runtimes", async () => {
          const runtimes = ["node", "python", "dotnet", "java", "powershell"];

          for (const runtime of runtimes) {
            const newEnv = <{ [id: string]: string }>{};
            newEnv["WEBSITE_SITE_NAME"] = `my-${runtime}-function`;
            newEnv["FUNCTIONS_WORKER_RUNTIME"] = runtime;
            newEnv["WEBSITE_HOSTNAME"] = `my-${runtime}-function.azurewebsites.net`;
            const originalEnv = process.env;
            process.env = newEnv;

            // Create a new instance for each test to avoid state pollution
            const testStatsbeat = NetworkStatsbeatMetrics.getInstance(options);
            await testStatsbeat["getResourceProvider"]();

            process.env = originalEnv;
            assert.strictEqual(testStatsbeat["resourceProvider"], "functions");
            assert.strictEqual(
              testStatsbeat["resourceIdentifier"],
              `my-${runtime}-function.azurewebsites.net`,
            );

            await testStatsbeat.shutdown();
          }
        });

        it("should not detect Functions when FUNCTIONS_WORKER_RUNTIME is missing", async () => {
          const newEnv = <{ [id: string]: string }>{};
          newEnv["WEBSITE_SITE_NAME"] = "my-function-app";
          newEnv["WEBSITE_HOSTNAME"] = "my-function-app.azurewebsites.net";
          // No FUNCTIONS_WORKER_RUNTIME
          const originalEnv = process.env;
          process.env = newEnv;

          await statsbeat["getResourceProvider"]();

          process.env = originalEnv;
          // Should be detected as App Service instead
          assert.strictEqual(statsbeat["resourceProvider"], "appsvc");
        });

        it("should handle missing WEBSITE_HOSTNAME gracefully", async () => {
          const newEnv = <{ [id: string]: string }>{};
          newEnv["WEBSITE_SITE_NAME"] = "my-function-app";
          newEnv["FUNCTIONS_WORKER_RUNTIME"] = "node";
          // No WEBSITE_HOSTNAME
          const originalEnv = process.env;
          process.env = newEnv;
          // Explicitly delete WEBSITE_HOSTNAME to ensure it's not set
          delete process.env.WEBSITE_HOSTNAME;

          // Create a fresh instance to avoid any caching issues
          const testOptions = {
            instrumentationKey: "1bb22222-cccc-2ddd-9eee-ffffff4444",
            endpointUrl: "https://westeurope-5.in.applicationinsights.azure.com",
          };
          const testStatsbeat = NetworkStatsbeatMetrics.getInstance(testOptions);
          await testStatsbeat["getResourceProvider"]();

          process.env = originalEnv;
          assert.strictEqual(testStatsbeat["resourceProvider"], "functions");
          assert.strictEqual(testStatsbeat["resourceIdentifier"], "");

          await testStatsbeat.shutdown();
        });
      });

      describe("Priority and edge cases", () => {
        it("should prioritize AKS detection with AKS_ARM_NAMESPACE_ID over App Service", async () => {
          const newEnv = <{ [id: string]: string }>{};
          newEnv["AKS_ARM_NAMESPACE_ID"] =
            "/subscriptions/test/resourceGroups/test/providers/Microsoft.ContainerService/managedClusters/test-aks";
          newEnv["WEBSITE_SITE_NAME"] = "my-webapp";
          const originalEnv = process.env;
          process.env = newEnv;

          await statsbeat["getResourceProvider"]();

          process.env = originalEnv;
          assert.strictEqual(statsbeat["resourceProvider"], "aks");
          assert.strictEqual(
            statsbeat["resourceIdentifier"],
            "/subscriptions/test/resourceGroups/test/providers/Microsoft.ContainerService/managedClusters/test-aks",
          );
        });

        it("should prioritize AKS detection with KUBERNETES_SERVICE_HOST over App Service", async () => {
          const newEnv = <{ [id: string]: string }>{};
          newEnv["KUBERNETES_SERVICE_HOST"] = "10.0.0.1";
          newEnv["WEBSITE_SITE_NAME"] = "my-webapp";
          const originalEnv = process.env;
          process.env = newEnv;

          await statsbeat["getResourceProvider"]();

          process.env = originalEnv;
          assert.strictEqual(statsbeat["resourceProvider"], "aks");
          assert.strictEqual(statsbeat["resourceIdentifier"], "10.0.0.1");
        });

        it("should prioritize AKS detection with KUBERNETES_SERVICE_HOST over Functions", async () => {
          const newEnv = <{ [id: string]: string }>{};
          newEnv["KUBERNETES_SERVICE_HOST"] = "10.0.0.1";
          newEnv["WEBSITE_SITE_NAME"] = "my-function-app";
          newEnv["FUNCTIONS_WORKER_RUNTIME"] = "node";
          newEnv["WEBSITE_HOSTNAME"] = "my-function-app.azurewebsites.net";
          const originalEnv = process.env;
          process.env = newEnv;

          await statsbeat["getResourceProvider"]();

          process.env = originalEnv;
          assert.strictEqual(statsbeat["resourceProvider"], "aks");
          assert.strictEqual(statsbeat["resourceIdentifier"], "10.0.0.1");
        });

        it("should prioritize Functions detection over App Service when both conditions are met", async () => {
          const newEnv = <{ [id: string]: string }>{};
          newEnv["WEBSITE_SITE_NAME"] = "my-function-app";
          newEnv["FUNCTIONS_WORKER_RUNTIME"] = "node";
          newEnv["WEBSITE_HOSTNAME"] = "my-function-app.azurewebsites.net";
          newEnv["WEBSITE_HOME_STAMPNAME"] = "waws-prod-test-001";
          const originalEnv = process.env;
          process.env = newEnv;

          await statsbeat["getResourceProvider"]();

          process.env = originalEnv;
          // Should be detected as Functions, not App Service
          assert.strictEqual(statsbeat["resourceProvider"], "functions");
          assert.strictEqual(statsbeat["resourceIdentifier"], "my-function-app.azurewebsites.net");
        });

        it("should handle empty environment variables gracefully", async () => {
          const newEnv = <{ [id: string]: string }>{};
          newEnv["WEBSITE_SITE_NAME"] = "";
          newEnv["FUNCTIONS_WORKER_RUNTIME"] = "";
          const originalEnv = process.env;
          process.env = newEnv;

          await statsbeat["getResourceProvider"]();

          process.env = originalEnv;
          assert.strictEqual(statsbeat["resourceProvider"], "unknown");
        });
      });
    });

    describe("Track data from statsbeats", () => {
      let statsbeat: NetworkStatsbeatMetrics;

      beforeEach(() => {
        process.env.WEBSITE_SITE_NAME = "test";
        // Reset singleton before each test to ensure clean state
        (NetworkStatsbeatMetrics as any).instance = null;
        statsbeat = NetworkStatsbeatMetrics.getInstance({
          ...options,
          networkCollectionInterval: 100,
        });
      });

      afterEach(async () => {
        await statsbeat.shutdown();
        process.env.WEBSITE_SITE_NAME = undefined;
      });

      it("should track duration", async () => {
        const mockExport = vi.spyOn(statsbeat["networkAzureExporter"], "export");
        statsbeat.countSuccess(100);
        statsbeat.countRetry(206);
        statsbeat.countFailure(200, 500);
        statsbeat.countThrottle(402);
        statsbeat.countException({ name: "Statsbeat", message: "Statsbeat Exception" });

        await new Promise((resolve) => setTimeout(resolve, 200));
        expect(mockExport).toHaveBeenCalled();
        const resourceMetrics = mockExport.mock.calls[0][0];
        const scopeMetrics = resourceMetrics.scopeMetrics;
        assert.strictEqual(scopeMetrics.length, 1, "Scope Metrics count");
        const metrics = scopeMetrics[0].metrics;
        assert.strictEqual(metrics.length, 6, "Metrics count");
        assert.strictEqual(metrics[0].descriptor.name, StatsbeatCounter.SUCCESS_COUNT);
        assert.strictEqual(metrics[1].descriptor.name, StatsbeatCounter.FAILURE_COUNT);
        assert.strictEqual(metrics[2].descriptor.name, StatsbeatCounter.RETRY_COUNT);
        assert.strictEqual(metrics[3].descriptor.name, StatsbeatCounter.THROTTLE_COUNT);
        assert.strictEqual(metrics[4].descriptor.name, StatsbeatCounter.EXCEPTION_COUNT);
        assert.strictEqual(metrics[5].descriptor.name, StatsbeatCounter.AVERAGE_DURATION);

        // Test that average duration is exported.
        assert.strictEqual(metrics[5].dataPoints[0].value, 150);
      });

      it("should track statsbeat counts", async () => {
        const mockExport = vi.spyOn(statsbeat["networkAzureExporter"], "export");
        statsbeat.countSuccess(100);
        statsbeat.countSuccess(100);
        statsbeat.countSuccess(100);
        statsbeat.countSuccess(100);
        statsbeat.countFailure(200, 500);
        statsbeat.countFailure(100, 500);
        statsbeat.countFailure(200, 501);
        statsbeat.countFailure(200, 502);
        statsbeat.countRetry(206);
        statsbeat.countRetry(206);
        statsbeat.countRetry(204);
        statsbeat.countThrottle(402);
        statsbeat.countThrottle(439);
        statsbeat.countException({ name: "Statsbeat", message: "Statsbeat Exception" });
        statsbeat.countException({ name: "Statsbeat2", message: "Second Statsbeat Exception" });
        statsbeat.countReadFailure();
        statsbeat.countWriteFailure();
        statsbeat.countWriteFailure();

        await new Promise((resolve) => setTimeout(resolve, 500));
        expect(mockExport).toHaveBeenCalled();
        const resourceMetrics = mockExport.mock.calls[0][0];
        const scopeMetrics = resourceMetrics.scopeMetrics;
        const metrics = scopeMetrics[0].metrics;

        assert.isDefined(metrics, "Statsbeat metrics not properly initialized");
        assert.strictEqual(metrics.length, 8);
        // Represents the last observation called for each callback
        // Successful
        assert.strictEqual(metrics[0].dataPoints[0].value, 4);

        // Failed
        assert.strictEqual(metrics[1].dataPoints[0].value, 2);
        assert.strictEqual(metrics[1].dataPoints[0].attributes.statusCode, 500);

        assert.strictEqual(metrics[1].dataPoints[1].value, 1);
        assert.strictEqual(metrics[1].dataPoints[1].attributes.statusCode, 501);

        assert.strictEqual(metrics[1].dataPoints[2].value, 1);
        assert.strictEqual(metrics[1].dataPoints[2].attributes.statusCode, 502);

        // Retry
        assert.strictEqual(metrics[2].dataPoints[0].value, 2);
        assert.strictEqual(metrics[2].dataPoints[0].attributes.statusCode, 206);

        assert.strictEqual(metrics[2].dataPoints[1].value, 1);
        assert.strictEqual(metrics[2].dataPoints[1].attributes.statusCode, 204);

        // Throttle
        assert.strictEqual(metrics[3].dataPoints[0].value, 1);
        assert.strictEqual(metrics[3].dataPoints[0].attributes.statusCode, 402);

        assert.strictEqual(metrics[3].dataPoints[1].value, 1);
        assert.strictEqual(metrics[3].dataPoints[1].attributes.statusCode, 439);

        // Exception
        assert.strictEqual(metrics[4].dataPoints[0].value, 1);
        assert.strictEqual(metrics[4].dataPoints[0].attributes.exceptionType, "Statsbeat");

        assert.strictEqual(metrics[4].dataPoints[1].value, 1);
        assert.strictEqual(metrics[4].dataPoints[1].attributes.exceptionType, "Statsbeat2");

        // Average Duration
        assert.strictEqual(metrics[5].dataPoints[0].value, 137.5);

        // Disk Read Failure
        assert.strictEqual(metrics[6].dataPoints[0].value, 1);

        // Disk Write Failure
        assert.strictEqual(metrics[7].dataPoints[0].value, 2);
      });

      it("should track long interval statsbeats", async () => {
        const longIntervalStatsbeat = LongIntervalStatsbeatMetrics.getInstance(options);
        const mockExport = vi.spyOn(longIntervalStatsbeat["longIntervalAzureExporter"], "export");

        // The periodic reader exports on a ~100ms interval; poll rather than waiting a fixed
        // window so the assertion isn't racy under CI load.
        await vi.waitFor(() => expect(mockExport).toHaveBeenCalled(), {
          timeout: 5000,
          interval: 50,
        });
        const resourceMetrics = mockExport.mock.calls[0][0];
        const scopeMetrics = resourceMetrics.scopeMetrics;
        assert.strictEqual(scopeMetrics.length, 1, "Scope Metrics count");
        const metrics = scopeMetrics[0].metrics;
        assert.strictEqual(metrics.length, 2, "Metrics count");
        assert.strictEqual(metrics[0].descriptor.name, StatsbeatCounter.FEATURE);
        assert.strictEqual(metrics[1].descriptor.name, StatsbeatCounter.ATTACH);
        // Instrumentation statsbeat
        assert.strictEqual(metrics[0].dataPoints[0].attributes.type, 1);
        // Feature statsbeat
        assert.strictEqual(metrics[0].dataPoints[1].attributes.type, 0);

        // Clean up env variables
        delete process.env.STATSBEAT_INSTRUMENTATIONS;
        delete process.env.STATSBEAT_FEATURES;
        delete process.env.LONG_INTERVAL_EXPORT_MILLIS;
      });

      it("should not export zero value statsbeats", async () => {
        // Create a new statsbeat instance to avoid interference from other tests
        (NetworkStatsbeatMetrics as any).instance = null;
        const zeroStatsbeat = NetworkStatsbeatMetrics.getInstance({
          ...options,
          networkCollectionInterval: 100,
        });

        try {
          // Spy on the exporter's export method
          const mockExport = vi.spyOn(zeroStatsbeat["networkAzureExporter"], "export");

          zeroStatsbeat.countSuccess(0);

          // Wait for the export interval to trigger without adding any counts
          await new Promise((resolve) => setTimeout(resolve, 500));

          // Check that export was called
          expect(mockExport).toHaveBeenCalled();

          // Get the metrics that were exported
          const resourceMetrics = mockExport.mock.calls[0][0];
          const scopeMetrics = resourceMetrics.scopeMetrics;
          assert.strictEqual(scopeMetrics.length, 1, "Scope Metrics count");

          // Check the metrics - there should be 0 data points for most metrics
          // since we're now filtering zero values
          const metrics = scopeMetrics[0].metrics;

          // Check each metric to ensure zero values are filtered out
          for (const metric of metrics) {
            // We expect all metrics to have no data points as they all have zero values
            assert.strictEqual(
              metric.dataPoints.length,
              1,
              `${metric.descriptor.name} should have no data points apart from success since all other values are zero`,
            );
          }
        } finally {
          // Clean up
          await zeroStatsbeat.shutdown();
        }
      });
    });

    describe("Disable Non-Essential Statsbeat", () => {
      let originalEnv: NodeJS.ProcessEnv;

      beforeEach(() => {
        originalEnv = process.env;
        process.env = { ...originalEnv };
      });

      afterEach(async () => {
        try {
          await StatsbeatManager.getInstance().shutdown();
        } finally {
          process.env = originalEnv;
        }
      });

      it("should disable statsbeat when the environment variable is set", async () => {
        // Shutdown can recreate metrics when a pending OneSettings callback enables Statsbeat.
        process.env[ENV_DISABLE_STATSBEAT] = "true";
        await StatsbeatManager.getInstance().shutdown();
        const exporter = new AzureMonitorTraceExporter(exportOptions);
        try {
          const networkStatsbeat = exporter["sender"]["statsbeatManager"].networkStatsbeatMetrics;
          assert.isDefined(networkStatsbeat);
          assert.isUndefined(networkStatsbeat["readFailureGauge"]);
          assert.isUndefined(networkStatsbeat["writeFailureGauge"]);
        } finally {
          await exporter.shutdown();
        }
      });

      it("should disable all statsbeat when the legacy environment variable is set", async () => {
        process.env[LEGACY_ENV_DISABLE_STATSBEAT] = "true";
        await StatsbeatManager.getInstance().shutdown();
        const exporter = new AzureMonitorTraceExporter(exportOptions);
        try {
          assert.isUndefined(exporter["sender"]["statsbeatManager"].networkStatsbeatMetrics);
          assert.isUndefined(exporter["sender"]["statsbeatManager"].longIntervalStatsbeatMetrics);
        } finally {
          await exporter.shutdown();
        }
      });
    });

    describe("Long Interval Statsbeat Metrics", () => {
      it.each([0, 16384, 32768, 49152])(
        "exports experimental bitmap %s supplied by the distro without changing other bits",
        async (experimentalBits) => {
          vi.stubEnv("WEBSITE_SITE_NAME", "statsbeat-test");
          vi.stubEnv("LONG_INTERVAL_EXPORT_MILLIS", "86400000");
          vi.stubEnv(
            "AZURE_MONITOR_STATSBEAT_FEATURES",
            JSON.stringify({ feature: 16383 | experimentalBits, instrumentation: 10 }),
          );
          const statsbeat = new LongIntervalStatsbeatMetrics(options);

          try {
            await vi.waitFor(() => expect(statsbeat["initialExportTimer"]).toBeDefined());
            const { resourceMetrics } = await statsbeat["longIntervalMetricReader"].collect();
            const featureMetric = resourceMetrics.scopeMetrics
              .flatMap((scopeMetric) => scopeMetric.metrics)
              .find((entry) => entry.descriptor.name === StatsbeatCounter.FEATURE);

            expect(featureMetric?.dataPoints).toEqual([
              expect.objectContaining({
                value: 1,
                attributes: expect.objectContaining({ feature: 10, type: 1 }),
              }),
              expect.objectContaining({
                value: 1,
                attributes: expect.objectContaining({
                  feature: 16383 | experimentalBits,
                  type: 0,
                }),
              }),
            ]);
          } finally {
            await statsbeat.shutdown();
            vi.unstubAllEnvs();
          }
        },
      );

      it("unrefs and cancels the delayed initial export during shutdown", async () => {
        const originalWebsiteSiteName = process.env.WEBSITE_SITE_NAME;
        process.env.WEBSITE_SITE_NAME = "statsbeat-test";
        (LongIntervalStatsbeatMetrics as any).instance = null;
        const clearTimeoutSpy = vi.spyOn(globalThis, "clearTimeout");
        const longIntervalStatsbeat = LongIntervalStatsbeatMetrics.getInstance(options);
        let isShutdown = false;

        try {
          await vi.waitFor(() => expect(longIntervalStatsbeat["initialExportTimer"]).toBeDefined());
          const initialExportTimer = longIntervalStatsbeat["initialExportTimer"];
          expect(initialExportTimer?.hasRef()).toBe(false);

          await longIntervalStatsbeat.shutdown();
          isShutdown = true;

          expect(clearTimeoutSpy).toHaveBeenCalledWith(initialExportTimer);
          expect(longIntervalStatsbeat["initialExportTimer"]).toBeUndefined();
        } finally {
          clearTimeoutSpy.mockRestore();
          if (originalWebsiteSiteName === undefined) {
            delete process.env.WEBSITE_SITE_NAME;
          } else {
            process.env.WEBSITE_SITE_NAME = originalWebsiteSiteName;
          }
          if (!isShutdown) {
            await longIntervalStatsbeat.shutdown();
          }
        }
      });

      it("does not export an initial collection after shutdown begins", async () => {
        const originalWebsiteSiteName = process.env.WEBSITE_SITE_NAME;
        process.env.WEBSITE_SITE_NAME = "statsbeat-test";
        (LongIntervalStatsbeatMetrics as any).instance = null;
        const longIntervalStatsbeat = LongIntervalStatsbeatMetrics.getInstance(options);
        let resolveCollection!: (value: any) => void;
        const collectionPromise = new Promise<any>((resolve) => {
          resolveCollection = resolve;
        });

        try {
          await vi.waitFor(() => expect(longIntervalStatsbeat["initialExportTimer"]).toBeDefined());
          const collectSpy = vi
            .spyOn(longIntervalStatsbeat["longIntervalMetricReader"], "collect")
            .mockReturnValue(collectionPromise);
          const exportSpy = vi.spyOn(longIntervalStatsbeat["longIntervalAzureExporter"], "export");
          const initialExportPromise = longIntervalStatsbeat["exportInitialStatsbeat"]();
          longIntervalStatsbeat["initialExportPromise"] = initialExportPromise;
          await vi.waitFor(() => expect(collectSpy).toHaveBeenCalledOnce());

          const shutdownPromise = longIntervalStatsbeat.shutdown();
          resolveCollection({ resourceMetrics: {} });
          await shutdownPromise;

          expect(exportSpy).not.toHaveBeenCalled();
        } finally {
          if (originalWebsiteSiteName === undefined) {
            delete process.env.WEBSITE_SITE_NAME;
          } else {
            process.env.WEBSITE_SITE_NAME = originalWebsiteSiteName;
          }
          await longIntervalStatsbeat.shutdown();
        }
      });

      it("should properly bind the metric reader to a metric producer", async () => {
        // Get an instance of LongIntervalStatsbeatMetrics
        const longIntervalStatsbeat = LongIntervalStatsbeatMetrics.getInstance(options);

        // Create a spy on the collect method to ensure it doesn't throw an error
        const collectSpy = vi.spyOn(longIntervalStatsbeat["longIntervalMetricReader"], "collect");

        // Attempt to collect metrics - this would throw an error if the MetricReader is not bound
        // to a MetricProducer properly
        try {
          await longIntervalStatsbeat["longIntervalMetricReader"].collect();
          // If we get here without an error, the test passes
        } catch (error) {
          // If an error occurs, the test should fail
          assert.fail(
            `Metric reader collect method threw an error: ${error instanceof Error ? error.message : String(error)}`,
          );
        }

        // Verify the collect method was called
        expect(collectSpy).toHaveBeenCalled();

        // Restore the spy
        collectSpy.mockRestore();
      });
    });
  });
});
