# Release History

## 2.0.0 (2026-12-02)

### Features Added

- Track GenAI message-limit and multi-endpoint routing experimental opt-ins in SDKStats. [#40819](https://github.com/Azure/azure-sdk-for-js/pull/40819)

### Breaking Changes

- Updated to OpenTelemetry SDK 3.x, API 1.10.0, and instrumentation 0.300.x. Custom processors, metric readers, and resources must use compatible SDK versions. Tracing SDK imports now use `@opentelemetry/sdk-trace`, and log API imports now use `@opentelemetry/api`. [#40752](https://github.com/Azure/azure-sdk-for-js/pull/40752)
- Raised the minimum supported Node.js version to 22.15.0 to match OpenTelemetry SDK 3.x. [#40752](https://github.com/Azure/azure-sdk-for-js/pull/40752)

### Bugs Fixed

- File diagnostics now reject unsafe Unix paths and preserve console diagnostics if file output fails. [#41056](https://github.com/Azure/azure-sdk-for-js/pull/41056)
- Fixed under-counting of logs when `enableTraceBasedSamplingForLogs` is enabled. Retained logs use their span's sampling percentage, or the configured fixed percentage if the span doesn't supply one. With parent-based sampling, the root percentage only applies to traces sampled locally. Rate-limited sampling never falls back to a fixed percentage. Logs emitted outside a span still count as one item each. [#40803](https://github.com/Azure/azure-sdk-for-js/issues/40803)
- The ESM loader now uses synchronous OpenTelemetry hooks when supported, avoiding the `DEP0205` startup warning on Node.js 26. Older Node.js and hook versions retain the existing registration path. [#40631](https://github.com/Azure/azure-sdk-for-js/issues/40631)

### Other Changes

- Use `@azure/opentelemetry-instrumentation-azure-sdk` 2.0.0-beta.1 for OpenTelemetry SDK 3 tracing. [#40577](https://github.com/Azure/azure-sdk-for-js/pull/40577)
- Updated to exporter version 1.0.0-beta.48 and compatible bundled instrumentations, Azure resource detector, and Winston transport. [#40752](https://github.com/Azure/azure-sdk-for-js/pull/40752)
- Preserved `OTEL_BSP_*` and `OTEL_BLRP_*` batch processor configuration with the new SDK APIs. [#40752](https://github.com/Azure/azure-sdk-for-js/pull/40752)

## 1.21.0 (2026-11-05)

### Features Added

- Added OneSettings `FEATURE_LIVE_METRICS` control of QuickPulse polling, collection, and publishing, preserving local opt-outs and the last valid state when settings are missing or invalid. [#40282](https://github.com/Azure/azure-sdk-for-js/pull/40282)

### Bugs Fixed

- Live Metrics subscriptions and background metric collectors are now cleaned up on distro shutdown and reinitialization. [#40282](https://github.com/Azure/azure-sdk-for-js/pull/40282)

### Other Changes

- Updated to using exporter version 1.0.0-beta.47. [#40282](https://github.com/Azure/azure-sdk-for-js/pull/40282)

## 1.20.1 (2026-10-05)

### Bugs Fixed

- Disabled integrations no longer collect telemetry after shutdown and reinitialization. Instrumentation hooks are reused when re-enabled, and the Azure SDK bridge follows its instrumentation's lifecycle without replacing customer-installed instrumenters during cleanup. [#39936](https://github.com/Azure/azure-sdk-for-js/issues/39936)
- Fixed Live Metrics treating successful empty responses as failures and remaining on a 60-second collection interval after recovering from an outage. Recovery now restores one-second collection without losing filtering configuration, buffered telemetry, or pending metric data. [#39973](https://github.com/Azure/azure-sdk-for-js/issues/39973)

## 1.20.0 (2026-09-04)

### Features Added

- `instrumentationOptions.console` now accepts a `logSeverity` value, allowing the console log severity to be configured programmatically instead of only through the `APPLICATIONINSIGHTS_INSTRUMENTATION_LOGGING_LEVEL` environment variable. [#39483](https://github.com/Azure/azure-sdk-for-js/pull/39483)
- Added support for the Azure Container Apps resource detector from `@opentelemetry/resource-detector-azure`. [#39510](https://github.com/Azure/azure-sdk-for-js/issues/39510)

### Bugs Fixed

- Fixed incorrect performance-counter sampling by giving standard and normalized process CPU counters independent state and initializing the first request and exception rate intervals with the current time. [#39520](https://github.com/Azure/azure-sdk-for-js/pull/39520)
- Fixed a failed IMDS request being recorded as a dependency when running on App Service, Functions, and Container Apps. The Azure VM resource detector now runs only when no other detector has identified the platform. [#39510](https://github.com/Azure/azure-sdk-for-js/issues/39510)
- The built-in `BatchSpanProcessor` now respects the standard OpenTelemetry `OTEL_BSP_*` environment variables. [#39607](https://github.com/Azure/azure-sdk-for-js/issues/39607)

### Other Changes

- Updated OpenTelemetry stable dependencies to `^2.10.0`, experimental dependencies to `^0.221.0`, semantic conventions to `^1.43.0`, and bundled contrib instrumentations, resource detector, and Winston transport to their latest compatible versions. [#39649](https://github.com/Azure/azure-sdk-for-js/pull/39649)
- Updated to using exporter version 1.0.0-beta.45.

## 1.19.0 (2026-07-29)

### Features Added

- Live Metrics (QuickPulse) now honors the `APPLICATIONINSIGHTS_AUTHENTICATION_STRING` environment variable for Azure Active Directory (AAD) authentication as a fallback when no explicit credential is supplied. [#39445](https://github.com/Azure/azure-sdk-for-js/pull/39445)
- Added support for collecting `console` logs via the `@opentelemetry/instrumentation-console` package. Enable it with `instrumentationOptions: { console: { enabled: true } }` (disabled by default). [#39400](https://github.com/Azure/azure-sdk-for-js/pull/39400)

### Bugs Fixed

- Fixed `APPLICATIONINSIGHTS_INSTRUMENTATION_LOGGING_LEVEL=NONE` not disabling log collection. `NONE` now skips registering the log instrumentations entirely, so no logs are collected. [#39400](https://github.com/Azure/azure-sdk-for-js/pull/39400)

### Other Changes

- Fixed Statsbeat instrumentation encoding so adding an instrumentation no longer shifts the reported bits of others, and flags above `2 ** 32` (such as `pino`, `restify`, `router`, and `amqplib`) are no longer dropped. [#39400](https://github.com/Azure/azure-sdk-for-js/pull/39400)
- Updated OpenTelemetry experimental dependencies from `^0.219.0` to `^0.220.0` (`@opentelemetry/api-logs`, `@opentelemetry/instrumentation`, `@opentelemetry/instrumentation-http`, `@opentelemetry/sdk-logs`, `@opentelemetry/sdk-node`, `@opentelemetry/exporter-metrics-otlp-http`, `@opentelemetry/exporter-trace-otlp-http`) and stable dependencies from `^2.8.0` to `^2.9.0` (`@opentelemetry/core`, `@opentelemetry/resources`, `@opentelemetry/sdk-metrics`, `@opentelemetry/sdk-trace-base`, `@opentelemetry/sdk-trace-node`). Updated the bundled contrib instrumentations and resource detector to their latest versions. [#39389](https://github.com/Azure/azure-sdk-for-js/pull/39389)
- Updated to using exporter version 1.0.0-beta.44.

## 1.18.2 (2026-07-01)

### Bugs Fixed

- Fixed missing Azure SDK dependency spans (Service Bus, Event Grid, Storage, etc.) when running as an ESM application on Node.js 22+ — most notably in Azure Functions, where the `--import @azure/monitor-opentelemetry/loader` flag cannot be configured. The distro now wires the Azure SDK instrumenter into `@azure/core-tracing` directly, so Azure SDK tracing works in ESM even when the OpenTelemetry module hooks never fire.
- Fixed Azure SDK spans being silently dropped when any Azure SDK package is imported before `useAzureMonitor()`. The fix eagerly installs the `@azure/core-tracing` OpenTelemetry bridge after SDK initialization, handling the case where the RITM hook could not intercept an already-loaded `@azure/core-tracing`.
- Fixed a CPU-saturating deactivate/reactivate loop in Live Metrics that occurred when live-endpoint posts failed while subscribed.
- Hardened Live Metrics (QuickPulse) redirect handling so a `x-ms-qps-service-endpoint-redirect-v2` header is only followed when the target host matches the configured endpoint or a known Azure Monitor ingestion domain. This prevents an attacker-controlled redirect from causing the bearer auth token (and telemetry body) to be sent to an untrusted host.

### Other Changes

- Updated to using exporter version 1.0.0-beta.43.

## 1.18.1 (2026-05-29)

### Other Changes

- Updated OpenTelemetry experimental dependencies from `^0.217.0` to `^0.218.0` (`@opentelemetry/api-logs`, `@opentelemetry/instrumentation`, `@opentelemetry/instrumentation-http`, `@opentelemetry/sdk-logs`, `@opentelemetry/sdk-node`, `@opentelemetry/exporter-metrics-otlp-http`, `@opentelemetry/exporter-trace-otlp-http`). The `otlp-transformer` in this release replaces its `protobufjs` dependency with a custom serializer, resolving related `npm audit` advisories.
- Removed the redundant private `quickpulseClientOptions` field from `QuickpulseSender`; tests now read `credential` and `credentialScopes` directly via bracket notation.
- Updated to using exporter version 1.0.0-beta.42.

## 1.18.0 (2026-05-12)

### Other Changes

- Updated OpenTelemetry dependencies to the `0.217.0` / `2.7.1` release line, including `@opentelemetry/sdk-node`, `@opentelemetry/instrumentation`, `@opentelemetry/instrumentation-http`, `@opentelemetry/api-logs`, `@opentelemetry/sdk-logs`, the stable `@opentelemetry/core` / `@opentelemetry/resources` / `@opentelemetry/sdk-metrics` / `@opentelemetry/sdk-trace-base` / `@opentelemetry/sdk-trace-node` packages, `@opentelemetry/semantic-conventions`, and the contrib instrumentations (`bunyan`, `mongodb`, `mysql`, `pg`, `redis`, `winston`, `resource-detector-azure`, `winston-transport`).
- Updated to using exporter version 1.0.0-beta.41.

## 1.17.0 (2026-05-07)

### Features Added

- Added GenAI main agent attribution: `AzureMonitorSpanProcessor` and `AzureLogRecordProcessor` now propagate `microsoft.gen_ai.main_agent.*` attributes (with fallback to `gen_ai.agent.*` / `gen_ai.conversation.id`) from parent spans to child spans, derive them on `invoke_agent` spans, and copy them from the active span onto emitted log records.
- Added support for the AKS resource detector from `@opentelemetry/resource-detector-azure`.
- Added `AKS_RESOURCE_DETECTOR_POPULATION` statsbeat feature signal to track when the AKS resource detector successfully populates resource attributes.

### Bugs Fixed

- Fixed Available Memory performance counter on Linux to report `MemAvailable` from `/proc/meminfo` instead of `MemFree` (via `os.freemem()`). `MemAvailable` accounts for reclaimable memory (page cache, buffers), providing a more accurate measure of memory available to processes.
- Fixed standard metrics and performance counters recording 0ms duration for all sub-second requests. `span.duration` is an `HrTime` tuple `[seconds, nanoseconds]` but was incorrectly read as `span.duration[0]` (seconds only). Converted to milliseconds using `hrTimeToMilliseconds()` from `@opentelemetry/core`.

### Other Changes

- Restructured `samples-dev` to use the standard Azure SDK dev-tool format with `@summary` tags.
- Updated to using exporter version 1.0.0-beta.40.

## 1.16.0 (2026-02-20)

### Breaking Changes

- Default Sampler Changed: The default sampling behavior has been changed from `ApplicationInsightsSampler` with 100% sampling (all traces sampled) to `RateLimitedSampler` with 5.0 traces per second. This change significantly reduces telemetry volume for high-traffic applications and provides better cost optimization out of the box.
  - **Impact**: Applications with more than 5 requests per second will see fewer traces exported by default.
  - **Migration**: To maintain the previous behavior (100% sampling), explicitly configure the sampler by setting `tracesPerSecond: 0` which will fall back to using `samplingRatio: 1.0`.

### Other Changes

- Changed `CUSTOMER_SDKSTATS` SDK Stats feature to track when customers explicitly disable SDK stats by setting `APPLICATIONINSIGHTS_SDKSTATS_DISABLED=true`.
- In double-instrumentation scenarios, surface a warning in the log stream in addition to diagnostic logs to help customers identify when they have both autoinstrumentation and manual instrumentation enabled.

### Bugs Fixed

- Fixed OpenTelemetry API version mismatch causing Noop providers in VS Code extensions. When a different version of `@opentelemetry/api` was already loaded (e.g. by the VS Code extension host), `useAzureMonitor` would silently fall back to Noop providers, discarding all telemetry. The fix clears the stale global API state before initializing the SDK.

## 1.15.1 (2026-01-16)

### Other Changes

- Updated to using exporter version 1.0.0-beta.38.

## 1.15.0 (2026-01-15)

### Features Added

- Allow configuring additional metric views through `AzureMonitorOpenTelemetryOptions` and pass them to the NodeSDK.
- Honor `OTEL_EXPORTER_OTLP_METRICS_DEFAULT_HISTOGRAM_AGGREGATION` for selecting default histogram aggregation (explicit or exponential).
- Support `OTEL_TRACES_SAMPLER`/`OTEL_TRACES_SAMPLER_ARG` environment variables for sampler selection.

- Add support for automatic instrumentation in ESM environments.

## 1.14.2 (2025-11-13)

### Bugs Fixed

- Fix azure SDK dependency version imports.

## 1.14.1 (2025-11-10)

### Bugs Fixed

- Fix dynamically importing the monitor-opentelemetry packages in Next.js.

## 1.14.0 (2025-09-16)

### Other Changes

- Update exporter version.

## 1.13.1 (2025-09-10)

### Bugs Fixed

- Fix support for multiple metric exporters and OTLP metric exporter creation.

### Other Changes

- Update OpenTelemetry dependencies.

## 1.13.0 (2025-09-05)

### Features Added

- All instrumentations apart from bunyan and winston are now enabled by default.

### Bugs Fixed

- Fix declaration of the preview customer statsbeat enablement environment variable.
- Change customer statsbeat feature name to customer SDK Stats.

## 1.12.0 (2025-08-04)

### Features Added

- Add RateLimitedSampler.

### Other Changes

- Add customer statsbeat feature to feature statsbeat.
- Add multi-ikey feature to feature statsbeat.
- Silence noisy warnings about expected async attributes and the @azure/core-tracing load order not being populated.

## 1.11.1 (2025-06-09)

### Other Changes

- Update to using monitor-opentelemetry-exporter beta 32.

## 1.11.0 (2025-04-16)

### Features Added

- Added support for Process Time Normalized and Exception Rate performance counters.

### Bugs Fixed

- Fixed process time normalized calculation returning NaN.
- Fixed import issue with @azure/functions-core that was causing bundling errors in applications that don't use Azure Functions. [#34045](https://github.com/Azure/azure-sdk-for-js/issues/34045)

### Other Changes

- Hide iKey in debug logs.

## 1.10.0 (2025-04-09)

### Features Added

- Add support for performance counters.

## Other Changes

- Add support for detecting the Application Insights shim on internal verison.
- Native ESM support has been added, and this package will now emit both CommonJS and ESM. [#32819](https://github.com/Azure/azure-sdk-for-js/pull/32819)
- Add undefined checks for document filtering functions.

## 1.9.0 (2025-03-04)

### Features Added

- Add support for stable OpenTelemetry semantic conventions.

### Other Changes

- Added support for detecting AKS when `KUBERNETES_SERVICE_HOST` is set.

## 1.8.1 (2025-01-28)

### Bugs Fixed

- Should not use reserved 7th bit for statsbeat instrumentations.
- Fix incorrectly setting the cloud role name and role instance to undefined on standard metrics in AKS environments.
- Handle exceptions thrown when no http url is present on request telemetry quickpulse documents.

## 1.8.0 (2024-10-23)

### Features Added

- Changed live metrics CPU/Memory perf counter metrics to emit normalized process CPU and process physical memory bytes.
- Support for Live Metrics Filtering.
- Support parsing AAD Audience from the connection string for live metrics.

### Other Changes

- Update to using the logRecordProcessors property.

## 1.7.1 (2024-09-13)

### Bugs Fixed

- Live Metrics: Do not send documents from past time intervals.

### Other Changes

- Update the relative path used in the OTel instrumentation patcher to work with webpack.
- Update OTel dependencies.
- Update enableTraceBasedSamplingForLogs config default value to false.

## 1.7.0 (2024-08-14)

### Features Added

- Add support for Azure Functions v4 types.

### Bugs Fixed

- Live Metrics instrumentation key should be set when env var is used to set the connection string.
- Fix high cardinality issue with dependency stanadard metrics.
- Fix credential issue with Quickpulse sender.
- Fix default for Azure log level.

### Other Changes

- Update applicationinsights-web-snippet version to 1.2.1.
- Add statsbeat tracking for all OpenTelemetry instrumentations.
- Update value used to send sample rate to ingestion.
- Update to the latest OpenTelemetry dependencies.

## 1.6.0 (2024-06-13)

### Bugs Fixed

- Setting the sampling ratio to 0 now correctly applies the value instead of defaulting to 1.
- Fixed standard metrics reported success/failure status for dependencies/requests.
- 3xx level response codes on request telemetry is no longer counted as a request failure in standard metrics.

### Other Changes

- Add support for tracking Application Insights shim usage to statsbeat.
- Live Metrics is enabled by default.
- Update to the latest OpenTelemetry dependencies.

## 1.5.0 (2024-05-10)

### Features Added

- Allow setting log level for winston and bunyan via environment variable.
- Add Winston Log instrumentation.
- Add log level configuration for Bunyan and Winston loggers.

### Other Changes

- Updated OpenTelemetry dependencies.

## 1.4.0 (2024-04-16)

### Features Added

- Capture live metrics and live metrics activation in statsbeat.
- Add support for Trace based sampling for logs.
- Add support for Winston log instrumentation.

### Bugs Fixed

- Handle Parsing Nested Objects in Integration Tests.

### Other Changes

- When log sampling, check for spanId instead of traceId.
- Update OpenTelemetry depdendencies.

## 1.3.0 (2024-02-13)

### Features Added

- Allow spanProcessors and logRecordProcessors to be passed as options to useAzureMonitor.

### Bugs Fixed

- Fix detecting Azure Functions and Azure App Service RPs incorrectly in the browser SDK loader.
- Fix OpenTelemetry Resource type being used when resource is set on the AzureMonitorOpenTelemetryOptions by resource detector.
- Fix Resource typing on the Azure Monitor config.
- Fix document duration, dependency duration metric, and default quickpulse endpoint.
- Fix issue with miscalculation of Live Metrics request/depdendency duration.

### Other Changes

- Updated Quickpulse transmission time.
- Update OpenTelemetry depdendencies.
- Add SDK prefix including attach type in both manual and auto-attach scenarios.
- Updated the @microsoft/applicationinsights-web-snippet to version 1.1.2.
- Update swagger definition file for Quickpulse.
- Updated to use exporter version 1.0.0-beta.21.
- Update standard metric names.
- Update to use dev-tool to run tests.
- Add properties in Live Metrics Documents.

## 1.2.0 (2024-01-23)

### Features Added

- Implement browser SDK loader.
- Use OpenTelemetry resource detectors for App Service, Functions, and VM.
- Add Bunyan Log Instrumentation.
- Implement Live Metrics.

### Other Changes

- Add performance tests to pipeline.
- Update OpenTelemetry dependencies.
- Integrate with the Azure SDK internal logger.
- Set synthetic flags on Standard Metrics.

## 1.1.1 (2023-11-09)

### Bugs Fixed

- Add AKS resource provider in Statsbeat, add missing resource identifiers.
- Handle issue of custom MeterReaders not being able to collect metrics for instrumentations.

### Other Changes

- Update OpenTelemetry dependencies.
- Change JSON config values precedence.
- Fix broken link in README.

## 1.1.0 (2023-10-09)

### Bugs Fixed

- Fix precedence of JSON config value changes over defaults.
- Fix custom MeterReaders not being able to collect metrics for instrumentations.
- Fix values for Statsbeat Features and Instrumentations.

### Other Changes

- Fix lint issues.

## 1.0.0 (2023-09-20)

### Features Added

- Add support for Azure Functions programming model v4.

### Bugs Fixed

- Avoid dependency telemetry for ingestion endpoint calls.
- Add custom AI Sampler to maintain data reliability in Standard Metrics.
- Fix issues with SDK version not propagating correctly.

### Other Changes

- Update to latest OpenTelemetry dependencies.
- Rename azureMonitorExporterConfig.
- Remove singleton in handlers.
- Adding Functional Tests.

## 1.0.0-beta.3 (2023-08-30)

### Features Added

- Removed singleton in handlers to allow sending telemetry to multiple connection strings.

### Bugs Fixed

- Avoid dependency telemetry for ingestion endpoint calls.

## 1.0.0-beta.2 (2023-08-25)

### Breaking Changes

- API update, removed AzureMonitorOpenTelemetryClient in favor of useAzureMonitor method.
- OpenTelemetry API need to be used to retrieve TracerProvider, Tracer, MetricProvider, Meter, LogProvider and Logger.
- Removed properties in AzureMonitorOpenTelemetryOptions.
- Removed OTLP Exporters.
- Removed Perf Counter Metrics.

## 1.0.0-beta.1 (2023-07-14)

### Features Added

- Add OTLP Exporters
- Use BatchLogRecordProcessor
- Set MeterProvider in Instrumentations
- Add MeterProvider and LoggerProvider as global

### Bugs Fixed

- Fix issue with connection string provided through env variable

## 1.0.0-beta.0 (2023-07-06)

### Features Added

- Added Azure Monitor OpenTelemetry package.
- Set MeterProvider in Instrumentations.
- Add Standard Metrics support.
- Add Azure Functions Correlation Hook.
- Add Performance Counter metrics.
- Use AzureMonitorLogExporter to export logs.
- Fix issues with types.
- Add support for Application Insights log events.
- API updates.
