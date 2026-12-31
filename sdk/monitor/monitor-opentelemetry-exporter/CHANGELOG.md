# Release History

## 1.0.0-beta.49 (Unreleased)

### Breaking Changes

- Stopped mapping deprecated OpenTelemetry HTTP, network, database, RPC, and end-user attributes and legacy Event Hubs destination keys to Application Insights fields. Update span and log producers to use the [current attribute names](https://github.com/Azure/azure-sdk-for-js/blob/main/sdk/monitor/monitor-opentelemetry-exporter/README.md#migrating-telemetry-attributes) before upgrading. [#41102](https://github.com/Azure/azure-sdk-for-js/pull/41102)

### Bugs Fixed

- Fixed truncation of log messages, span fields, and custom measurement keys so a length limit cannot split a Unicode surrogate pair. When measurement keys collide, exact keys keep their names and naturally truncated names take priority over generated suffixes. Reordering the same measurements no longer changes their names. [#41115](https://github.com/Azure/azure-sdk-for-js/pull/41115)
- Removed raw transport and storage errors, ingestion response bodies, and retry file paths from exporter diagnostics. Export failures still report a valid HTTP status when available. [#41117](https://github.com/Azure/azure-sdk-for-js/pull/41117)
- Fixed SDK Stats repeating the previous interval's counts and request duration when no new activity occurred. [#41065](https://github.com/Azure/azure-sdk-for-js/pull/41065)
- Fixed Statsbeat reporting Azure VMs as `unknown` when VM metadata is available. [#40992](https://github.com/Azure/azure-sdk-for-js/pull/40992)

### Other Changes

- Removed the direct `@azure/core-client` dependency while preserving the existing exporter client options. [#40664](https://github.com/Azure/azure-sdk-for-js/pull/40664)
- Network and attach Statsbeat now share one host lookup per startup. Customer SDK Stats no longer waits for host detection. This follows the VM detection fix in [#40992](https://github.com/Azure/azure-sdk-for-js/pull/40992).

## 1.0.0-beta.48 (2026-12-01)

### Features Added

- Added opt-in multi-endpoint routing for logs, traces, and metrics, with a 64-route cache and sequential temporary senders for overflow destinations. [#40586](https://github.com/Azure/azure-sdk-for-js/pull/40586)
- Added reason codes and affected-item counts to multi-endpoint routing diagnostics for invalid destinations, export and retry storage failures, expired batches, and capacity limits. Diagnostics omit destination values and telemetry contents. [#40897](https://github.com/Azure/azure-sdk-for-js/pull/40897)

### Breaking Changes

- Updated to OpenTelemetry SDK 3.x and the matching 0.300.x instrumentation packages. Tracing now uses `@opentelemetry/sdk-trace`, and the logs API comes from `@opentelemetry/api` 1.10.0 instead of `@opentelemetry/api-logs`. See the [OpenTelemetry migration guide](https://github.com/open-telemetry/opentelemetry-js/blob/main/doc/3.x/migration-guide.md). [#40536](https://github.com/Azure/azure-sdk-for-js/pull/40536)
- Raised the minimum supported Node.js version to 22.15.0 to match [OpenTelemetry SDK 3.x requirements](https://github.com/open-telemetry/opentelemetry-js/issues/6420). [#40536](https://github.com/Azure/azure-sdk-for-js/pull/40536)

### Bugs Fixed

- Fixed `ItemCount` on log envelopes to reflect the sampling percentage supplied by the trace-based log processor. [#40803](https://github.com/Azure/azure-sdk-for-js/issues/40803)
- Restricted offline retry directory permissions on Windows and POSIX before writing or replaying buffered telemetry. [#40875](https://github.com/Azure/azure-sdk-for-js/pull/40875)
- Isolated the Microsoft Entra audience for multi-endpoint exports from the host connection string. Set `APPLICATIONINSIGHTS_MULTI_ENDPOINT_AAD_AUDIENCE` to override the public cloud default for routed telemetry. [#40846](https://github.com/Azure/azure-sdk-for-js/pull/40846)
- Bounded routed requests and shutdown so a stalled destination cannot indefinitely block queued overflow destinations. Timed-out telemetry remains eligible for offline retry when storage is available. [#40831](https://github.com/Azure/azure-sdk-for-js/pull/40831)
- Closed exporter-owned connections after each temporary overflow routing request, while preserving connection reuse for cached routes and caller-owned transports. [#40586](https://github.com/Azure/azure-sdk-for-js/pull/40586)
- Preserved compatible sampler attribute value types for OpenTelemetry 2.x consumers while including the numeric sample-rate attribute in the return type. [#40536](https://github.com/Azure/azure-sdk-for-js/pull/40536)

## 1.0.0-beta.47 (2026-11-05)

### Features Added

- Added automatic gzip request compression for Azure Monitor ingestion, including internal Statsbeat and customer SDK Stats, while preserving uncompressed requests to custom ingestion domains and falling back to the original request if compression fails. [#40414](https://github.com/Azure/azure-sdk-for-js/pull/40414)
- Added an opt-in 4 MiB limit for `gen_ai.input.messages` and `gen_ai.output.messages` through `APPLICATIONINSIGHTS_EXPERIMENTAL_FEATURES=gen_ai_input_output_limit_increase`. Default GenAI limits remain at 256 KiB, and all other custom dimensions remain limited to 8 KiB. [#40609](https://github.com/Azure/azure-sdk-for-js/pull/40609)

### Bugs Fixed

- Fixed custom dimension truncation splitting UTF-8 characters and potentially exceeding the configured byte limit. [#40609](https://github.com/Azure/azure-sdk-for-js/pull/40609)

### Other Changes

- Added an internal `_configuration` subscription entry point so the Azure Monitor distro can reuse the existing OneSettings polling worker and boolean feature evaluation. [#40282](https://github.com/Azure/azure-sdk-for-js/pull/40282)

## 1.0.0-beta.46 (2026-10-05)

### Features Added

- Added OneSettings `FEATURE_LOCAL_STORAGE` control of offline telemetry storage and replay, preserving local opt-outs and queued files. [#40086](https://github.com/Azure/azure-sdk-for-js/pull/40086).

- Added independent OneSettings control of customer-facing SDK Stats through `FEATURE_CUSTOMER_SDK_STATS`, preserving local opt-outs and the current state when the setting is missing or invalid. [#40053](https://github.com/Azure/azure-sdk-for-js/pull/40053).
- Added support for mapping the `session.id` attribute on spans, span events, and logs to the Azure Monitor session context. [#40101](https://github.com/Azure/azure-sdk-for-js/pull/40101)

### Bugs Fixed

- Fixed database dependency mapping for the stable OpenTelemetry attributes `db.system.name`, `db.namespace`, `db.query.text`, and `db.operation.name` without duplicating mapped attributes in custom properties, while retaining legacy attribute support, existing database type classification, and database server address and port properties. [microsoft/ApplicationInsights-node.js#1533](https://github.com/microsoft/ApplicationInsights-node.js/pull/1533)
- Fixed OneSettings configuration profiles incorrectly identifying Azure Monitor and Microsoft OpenTelemetry distro processes as standalone exporters. [#39923](https://github.com/Azure/azure-sdk-for-js/pull/39923)
- Fixed persisted telemetry replay failing when stored envelope timestamps were deserialized as strings instead of `Date` objects. [#40103](https://github.com/Azure/azure-sdk-for-js/pull/40103)
- Modified logic for message body on Microsoft.ApplicationInsights.MessageData to include default message for messages with empty body. [#40162](https://github.com/Azure/azure-sdk-for-js/pull/40162)

## 1.0.0-beta.45 (2026-09-04)

### Features Added

- Added support for exporting finite numeric entries from the `microsoft.custom_measurements` span and log attribute as Breeze measurements. [Telemetry Collection Spec #887](https://github.com/aep-health-and-standards/Telemetry-Collection-Spec/pull/887)
- Added support for exporting availability telemetry from OpenTelemetry log records with `microsoft.availability.*` attributes. [#39734](https://github.com/Azure/azure-sdk-for-js/pull/39734)

### Bugs Fixed

- Removed `microsoft.availability.testTimestamp` support so availability telemetry uses the OpenTelemetry log record timestamp. [#39818](https://github.com/Azure/azure-sdk-for-js/pull/39818)
- Fixed global-to-regional ingestion redirects across trusted same-cloud Azure Monitor host suffixes and updated internal Statsbeat routing so EU SDK statistics use the EU Statsbeat destination. [#39622](https://github.com/Azure/azure-sdk-for-js/pull/39622)

### Other Changes

- Wired the OneSettings `FEATURE_SDK_STATS` setting to dynamically stop and restart process-wide internal Network and Long Interval Statsbeat. [#39807](https://github.com/Azure/azure-sdk-for-js/pull/39807)
- Enabled process-wide OneSettings polling from exporter initialization and populated the standalone exporter profile for future feature targeting. Feature callbacks remain disabled. [#39764](https://github.com/Azure/azure-sdk-for-js/pull/39764)
- Refactored internal Network and Long Interval Statsbeat lifecycle management behind a process-global manager. [#39693](https://github.com/Azure/azure-sdk-for-js/pull/39693)
- Updated OpenTelemetry stable dependencies to `^2.10.0`, experimental dependencies to `^0.221.0`, and semantic conventions to `^1.43.0`. [#39649](https://github.com/Azure/azure-sdk-for-js/pull/39649)
- Centralized native process execution and hardened Windows system executable
  resolution. [#39279](https://github.com/Azure/azure-sdk-for-js/pull/39279)
- Added an internal OneSettings HTTP request utility (`makeOneSettingsRequest`) that fetches dynamic configuration and parses the response, ETag, and refresh interval. Requests honor the standard proxy environment variables (`HTTPS_PROXY`/`HTTP_PROXY`/`ALL_PROXY`/`NO_PROXY`). This is groundwork with no user-facing behavior yet. [#39492](https://github.com/Azure/azure-sdk-for-js/pull/39492)
- Added internal OneSettings feature evaluation (`evaluateFeature`) and a write-once SDK profile (`ConfigurationProfile`) that resolve typed setting values from defaults and override rules, including JSON-encoded configurations and list-valued conditions. This is groundwork with no user-facing behavior yet. [#39617](https://github.com/Azure/azure-sdk-for-js/pull/39617)
- Implemented the internal OneSettings manager polling state machine, including ETag-based change detection, configuration caching, callback notification, and bounded retry backoff. Background scheduling and feature wiring remain disabled, so this has no user-facing behavior yet. [#39636](https://github.com/Azure/azure-sdk-for-js/pull/39636)
- Added an internal OneSettings polling worker with randomized startup staggering, sequential dynamic scheduling, bounded refresh intervals, and restartable shutdown that cancels active requests and releases callbacks. Exporter and feature wiring remain disabled, so this has no user-facing behavior yet. [#39685](https://github.com/Azure/azure-sdk-for-js/pull/39685)

## 1.0.0-beta.44 (2026-07-29)

### Bugs Fixed

- Persist telemetry for later retry when no HTTP response is received. [#39277](https://github.com/Azure/azure-sdk-for-js/pull/39277)

### Other Changes

- Updated OpenTelemetry experimental dependencies from `^0.219.0` to `^0.220.0` (`@opentelemetry/api-logs`, `@opentelemetry/sdk-logs`, `@opentelemetry/instrumentation`, `@opentelemetry/instrumentation-http`) and stable dependencies from `^2.8.0` to `^2.9.0` (`@opentelemetry/core`, `@opentelemetry/resources`, `@opentelemetry/sdk-metrics`, `@opentelemetry/sdk-trace-base`, `@opentelemetry/sdk-trace-node`). [#39389](https://github.com/Azure/azure-sdk-for-js/pull/39389)
- Added internal scaffolding for OneSettings-based dynamic configuration (`ConfigurationManager`). This is groundwork with no user-facing behavior yet. [#39295](https://github.com/Azure/azure-sdk-for-js/pull/39295)
- Raised the minimum `@opentelemetry/api` version from `^1.9.0` to `^1.9.1`. [#39400](https://github.com/Azure/azure-sdk-for-js/pull/39400)

## 1.0.0-beta.43 (2026-07-01)

### Breaking Changes

- Renamed customer SDK Stats attribute keys to camelCase: `drop.code` → `dropCode`, `drop.reason` → `dropReason`, `retry.code` → `retryCode`, `retry.reason` → `retryReason`, `telemetry_type` → `telemetryType`, `telemetry_success` → `telemetrySuccess`.

### Bugs Fixed

- Throttle startup replay of persisted telemetry with a randomized startup delay and jittered inter-batch spacing to avoid a fleet-wide thundering herd against the ingestion endpoint.
- Fixed customer SDK Stats not counting telemetry that was dropped while saving to disk.
- Clamp the server-controlled `Retry-After` header to a maximum of 24 hours, preventing a malformed value from overflowing `setTimeout` or stalling offline retries.
- Refuse to follow server-issued 307/308 redirects whose `Location` header points outside the configured ingestion host or the known Azure Monitor / Application Insights ingestion domain suffixes. Previously a single attacker-controlled redirect could permanently re-point the exporter at a foreign host, causing every subsequent telemetry call (and the AAD bearer token attached by the auth policy) to be sent to the attacker.

## 1.0.0-beta.42 (2026-05-29)

### Bugs Fixed

- Allow `microsoft.gen_ai.main_agent.*` span attributes (`name`, `id`, `version`, `conversation_id`) to flow through to `customDimensions`.

### Other Changes

- Updated OpenTelemetry experimental dependencies from `^0.217.0` to `^0.218.0` (`@opentelemetry/api-logs`, `@opentelemetry/sdk-logs`, `@opentelemetry/instrumentation`, `@opentelemetry/instrumentation-http`). The `otlp-transformer` in this release replaces its `protobufjs` dependency with a custom serializer, resolving related `npm audit` advisories.

## 1.0.0-beta.41 (2026-05-12)

### Bugs Fixed

- Fixed a `TypeError: Cannot use 'in' operator to search for 'measurements'` crash that occurred when a log record's `body` was a non-object value (such as a string) on the custom event / legacy Application Insights export path.

### Other Changes

- Updated OpenTelemetry dependencies to the `0.217.0` / `2.7.1` release line (`@opentelemetry/api-logs`, `@opentelemetry/sdk-logs`, `@opentelemetry/core`, `@opentelemetry/resources`, `@opentelemetry/sdk-metrics`, `@opentelemetry/sdk-trace-base`, `@opentelemetry/semantic-conventions`).
- Implemented `forceFlush` on `AzureMonitorLogExporter` to satisfy the updated `LogRecordExporter` interface in `@opentelemetry/sdk-logs@^0.217.0`.

## 1.0.0-beta.40 (2026-05-07)

### Breaking Changes

- The `AZURE_MONITOR_DISABLE_CUSTOM_DIMENSIONS_LIMIT` environment variable is no longer supported. All custom dimension values are truncated to 8KB by default.

### Features Added

- Persisted telemetry files from previous sessions are now sent immediately on startup instead of waiting for the first successful export plus a 60-second retry interval.
- All persisted files are now processed at startup, not just one file per retry cycle.
- Outdated persisted telemetry is cleaned from disk before sending on startup.
- The exporter now respects the `Retry-After` header from the backend when scheduling retries for retriable responses.
- Throttled telemetry (429 responses) is now persisted to disk for retry instead of being silently dropped.
- Specific GenAI properties are now truncated to 256KB instead of being exempt from truncation limits.
- The exporter now reads the `MICROSOFT_OPENTELEMETRY_VERSION` environment variable and includes it in the `ai.internal.sdkVersion` tag with the `mot` prefix.

### Other Changes

- Revert custom properties limit to 8KB.

### Bugs Fixed

- When multiple `Retry-After` headers are received, the exporter now compares absolute deadlines to ensure envelopes are sent at the latest required time.

## 1.0.0-beta.39 (2026-02-20)

### Features Added

- Add ownership checks for storage directories.
- Added a 64KB size limit on custom dimensions. Individual custom dimension values greater than 64KB are truncated to the upper limit of 64KB. Set the `AZURE_MONITOR_DISABLE_CUSTOM_DIMENSIONS_LIMIT` environment variable to `"true"` to disable this limit for scenarios requiring larger payloads.

### Bugs Fixed

- Fixed an issue where telemetry rejected by ingestion-side sampling was incorrectly persisted for retry, causing offline storage to fill up unnecessarily.

## 1.0.0-beta.38 (2026-01-16)

### Features Added

- Remove limit on custom properties field on both logs and spans.
- Updated customer SDK Stats metric names from preview format to stable format.

## 1.0.0-beta.37 (2026-01-15)

### Features Added

- Populate the `microsoft.applicationId` resource attribute from the Application Insights connection string when it is not already provided.

### Other Changes

- Detect AKS when the `KUBERNETES_SERVICE_HOST` environment variable is defined.
- Statsbeat exports now report success on failed sends to prevent PeriodicExportingMetricReader errors from surfacing to customers.

## 1.0.0-beta.36 (2025-11-10)

### Bugs Fixed

- Fixed dynamic import of the exporter package.

- Add support for multiuser permissions in unix.

- Add support for log message serialization for complex objects.

## 1.0.0-beta.35 (2025-09-16)

### Other Changes

- Update OpenTelemetry dependencies.

## 1.0.0-beta.34 (2025-09-05)

### Features Added

- Added support for configuring customer SDK Stats export interval using the `APPLICATIONINSIGHTS_SDKSTATS_EXPORT_INTERVAL` environment variable (specified in seconds).

- Added support for the `telemetry_success` field on customer SDK Stats to track if dropped request and dependency telemetry succeeded or failed.

### Other Changes

- Renamed Customer Statsbeat feature to customer SDK Stats.
- Update drop.reason values for customer SDK Stats.
- Update logic setting ai.location.ip to use the microsoft.client.ip value by default.
- Add further drop reason for disk persistence disablement.

## 1.0.0-beta.33 (2025-08-04)

### Features Added

- Track CLIENT_READONLY and CLIENT_TIMEOUT customer SDK Stats.

### Bugs Fixed

- Fix auto-detection of RP environment for azure functions.

### Other Changes

- Respect parent sampling result in ApplicationInsightsSampler.

## 1.0.0-beta.32 (2025-06-09)

### Features Added

- Added customer-facing SDK Stats preview.

### Features Added

- Add RateLimitedSampler.

### Other Changes

- Ensure that the longIntervalStatsbeat reader is properly bound to a MetricProducer.
- Removed error logging upon failure to initialize long interval statsbeat.
- No longer send statsbeat counters when values are zero.
- Fix statsbeat throttle recording logic.
- SEMATTRS_ENDUSER_ID is properly added to tags but not to properties in telemetry envelopes.
- Update network statsbeat to follow a singleton pattern.
- Stop sending client OS value.

## 1.0.0-beta.31 (2025-04-16)

### Features Added

- Support `syntheticSource` from `user_agent.synthetic.type` semantic convention.

### Bugs Fixed

- Fixed process time normalized calculation returning NaN.

## Other Changes

- Hide iKey in debug logs.
- Add to statsbeat success count when a batch of envelopes is partially accepted by breeze.

## 1.0.0-beta.30 (2025-04-09)

### Features Added

- Support setting the AiLocationIp on logs and events.
- Add support for performance counters.

### Other Changes

- Filter OpenTelemetry semantic attributes from being double recorded as custom dimensions.
- Add support for detecting the Application Insights shim on internal verison.
- Do not filter out `_MS.ProcessedByMetricExtractors` value on envelopes.

## 1.0.0-beta.29 (2025-03-04)

### Features Added

- Support the AMW de-duping flag in AKS auto-attach scenarios.
- Support sending custom events via specifying `microsoft.custom_event.name` on logs.
- Support the stable OpenTelemetry HTTP semantic conventions.

### Other Changes

- Removed faulty span exception exporting logic.
- Remove applying cloud.\* tags to statsbeat telemetry.
- Correctly capture attach type on statsbeat metrics.

## 1.0.0-beta.28 (2025-01-28)

### Features Added

- Added support for operation name on dependencies and logs.

### Bugs Fixed

- Fixed usage of environment variable to disable resource metric creation.

### Other Changes

- Fix setting statsbeat custom dimensions.
- EAI_AGAIN REST errors are considered retriable.
- Add 15 second warmup before export of long interval statsbeat.

## 1.0.0-beta.27 (2024-10-23)

### Other Changes

- Update Statsbeat shutdown logic to include more status codes for shutdown.
- Add non-essential statsbeat metrics.
- Update logic for when to emit exceptions.

## 1.0.0-beta.26 (2024-09-13)

### Other Changes

- Enforce property length limits on telemetry using truncation.
- Updated OTel dependencies.

## 1.0.0-beta.25 (2024-08-14)

### Other Changes

- Added APPLICATIONINSIGHTS_OPENTELEMETRY_RESOURCE_METRIC_DISABLED environment variable.
- Update value used to send sample rate to ingestion.
- Update to the latest OpenTelemetry dependencies.

## 1.0.0-beta.24 (2024-06-13)

### Bugs Fixed

- Fix issue with `disableOfflineStorage` being set sending error messages to customer apps.
- Fix issue with `disableOfflineStorage` not applying to Statsbeat senders.

### Other Changes

- Client generated Span event exceptions no longer generate trace telemetry.
- Sever spans with http status codes within 4xx range should count as request failures.
- Update to the latest OpenTelemetry dependencies.

## 1.0.0-beta.23 (2024-05-10)

### Features Added

- Capture and export measurements when creating log records from the Application Insights 3.X SDK.

### Other Changes

- Add live metrics activation tracking to statsbeat.
- Update OpenTelemetry dependencies.
- Convert OTel-valid performance counter names to appropriate breeze names.

## 1.0.0-beta.22 (2024-04-16)

### Features Added

- Add support for more Azure Monitor part A/tags.

### Other Changes

- Update README Code Snippets.

## 1.0.0-beta.21 (2024-03-08)

### Bugs Fixed

- Fix issue with duration calculation for Spans.

## 1.0.0-beta.20 (2024-02-13)

### Bugs Fixed

- Added exception handling for reading files to avoid concurrency errors.
- Fixed issues with formatting for the duration field.

### Other Changes

- Changed the environment variable used to pass the sdk prefix.
- Errors are no longer thrown upon failed statsbeat export.
- Added exception handling for file creation and lookup used for telemetry caching.
- Update OpenTelemetry depdendencies.
- Change time precision to nanoseconds.

## 1.0.0-beta.19 (2024-01-23)

### Features Added

- Capture WCF as an RPC dependency type.

### Other Changes

- Statsbeat will stop being exported when user iKey is invalid.
- Statsbeat attach type name updated to follow spec.
- Update OpenTelemetry dependencies.
- Update generated files.

## 1.0.0-beta.18 (2023-11-09)

### Bugs Fixed

- Fix Feature and Instrumentation Statsbeat type value.

### Other Changes

- Update OpenTelemetry dependencies.
- Add instructions to export Logs in readme.

## 1.0.0-beta.17 (2023-10-09)

### Features Added

- Update OpenTelemetry dependency packages.
- Add support for aadAudience configuration using connection string.

### Bugs Fixed

- Fix issue with credentialScopes setup not being passed to core-client.
- Fix Statsbeat metric names.

### Other Changes

- Add performance tests.
- Add metric and span util tests.

## 1.0.0-beta.16 (2023-08-30)

### Bugs Fixed

- Avoid dependency telemetry for ingestion endpoint calls.

## 1.0.0-beta.15 (2023-08-24)

### Breaking Changes

- `AzureMonitorExporterOptions.aadTokenCredential` is now `AzureMonitorExporterOptions.credential`.
- No longer expose the `MonitorBase`, `MonitorDomain`, or `TelemetryItem` interfaces.

### Bugs Fixed

- Fix issue with wrong name for _OTELRESOURCE_ metric.
- Fix an issue with serializing nested log messages.

## 1.0.0-beta.14 (2023-06-15)

### Features Added

- Update OpenTelemetry dependency packages.

### Bugs Fixed

- Fix issues with Breeze events format for new Resource attributes telemetry event
  and legacy Application Insights events.
- Metrics Exporter use delta aggregation temporality.

## 1.0.0-beta.13 (2023-06-06)

### Features Added

- Update opentelemetry/instrumentation packages.
- Add support for Application Insights log events.
- Add AiCloudRole and AiCloudRoleInstance to OTel Resource event.
- Add OTel resource metric envelope.
- Add OpenTelemetry Log Exporter
- Use Kubernetes resource attributes to populate cloud role and role instance.

## 1.0.0-beta.12 (2023-04-04)

### Features Added

- Use Prefix/Distro version if available.
- Remove standard metrics custom handling.
- Remove mapped Span attributes and remaining as properties.
- Updated OpenTelemetry dependencies to their latest available versions.

## 1.0.0-beta.11 (2023-02-02)

### Features Added

- Add attach and feature Statsbeat Metrics.

## 1.0.0-beta.10 (2022-11-09)

### Features Added

- Add network Statsbeat Metrics.

## 1.0.0-beta.9 (2022-10-20)

### Features Added

- Application Insights Sampler.
- Added retriable behavior for 502, 503 and 504 status codes.
- Export Metric attributes and Histogram Min/Max values.
- Added new config options disableOfflineStorage, storageDirectory and exposed ApplicationInsightsClientOptionalParams for HTTP client extra configuration.
- Added Network Statsbeat Metrics.

### Breaking Changes

- Azure Monitor OpenTelemetry Metrics Exporter Configuration updated.

### Bugs Fixed

- Suppress tracing while exporting metrics.
- Envelopes not populating sampleRate correctly.

## 1.0.0-beta.8 (2022-07-07)

### Features Added

- Added Azure Monitor OpenTelemetry Metrics Exporter.
- Export Span events as Exception and Message Telemetry.
- Updated OpenTelemetry dependencies to their latest available versions.

## 1.0.0-beta.7 (2022-04-05)

### Features Added

- Added authentication support using @azure/identity TokenCredential.
- Added file access control in Windows for retriable telemetry.

## 1.0.0-beta.6 (2022-02-08)

### Other Changes

- Updated OpenTelemtry dependencies to their latest available versions.

## 1.0.0-beta.5 (2021-10-05)

### Bugs Fixed

- Fixed issue with SDK version field not being populated correctly.

### Other Changes

- Updated mapping for Azure Monitor according to latest specs.

## 1.0.0-beta.4 (2021-07-07)

- Updating OpenTelemetry API to 1.0.0
- Adding support for temporary and permanent redirect
- Adding cleanup process for older temp files

## 1.0.0-beta.3 (2021-02-10)

- Rename package to `@azure/monitor-opentelemetry-exporter`
- Added serviceApiVersion config
- Open Telemetry dependency updates

## 1.0.0-beta.2 (2021-01-20)

- Ship the correct type declaration file

## 1.0.0-beta.1 (2021-01-13)

- OT Exporter retry when there are network issues
- OpenTelemetry Exporter using Resources API to get service properties
- Rename package to `@azure/opentelemetry-exporter-azure-monitor`
- [BREAKING] Deprecate all configuration options except for `connectionString`
- [BREAKING] Removed support for `TelemetryProcessor`
- (internal) Migrate to autorest generated HttpClient and Envelope Interfaces
- Migrate to Azure SDK for JS repository
- Adds support for Event Hubs Distributed Tracing [#10575](https://github.com/Azure/azure-sdk-for-js/pull/10575)
