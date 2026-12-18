// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { diag } from "@opentelemetry/api";
import type { PersistentStorage, SenderResult, StoragePartition } from "../../types.js";
import type { AzureMonitorExporterOptions } from "../../config.js";
import { FileSystemPersist } from "./persist/index.js";
import type { ExportResult } from "@opentelemetry/core";
import { ExportResultCode } from "@opentelemetry/core";
import { StatsbeatManager } from "../../export/statsbeat/statsbeatManager.js";
import { CustomerSDKStatsManager } from "../../export/statsbeat/customerSDKStatsManager.js";
import { ConfigurationManager } from "../../_configuration/configurationManager.js";
import type { ConfigurationChangeCallback } from "../../_configuration/configurationManager.js";
import { evaluateFeature } from "../../_configuration/featureEvaluation.js";
import { isRestError } from "@azure/core-rest-pipeline";
import { isError } from "@azure/core-util";
import type { HttpHeaders, RestError } from "@azure/core-rest-pipeline";
import {
  DropCode,
  ExceptionType,
  RetryCode,
  MAX_STATSBEAT_FAILURES,
  isStatsbeatShutdownStatus,
} from "../../export/statsbeat/types.js";
import type { BreezeResponse } from "../../utils/breezeUtils.js";
import {
  createExportError,
  failedRoutedExport,
  routingDiagnostic,
} from "../../utils/routingDiagnostics.js";
import {
  isHttpStatusCode,
  isRetriable,
  isSamplingRejection,
  parseRetryAfterHeader,
} from "../../utils/breezeUtils.js";
import type { TelemetryItem as Envelope } from "../../generated/index.js";
import {
  ABORT_ERROR_NAME,
  ENV_APPLICATIONINSIGHTS_SDKSTATS_EXPORT_INTERVAL,
  ENV_APPLICATIONINSIGHTS_SDK_STATS_LOGGING,
  ENV_DISABLE_SDKSTATS,
  ONE_SETTINGS_FEATURE_LOCAL_STORAGE,
  RetriableRestErrorTypes,
} from "../../Declarations/Constants.js";
import type { CustomerSDKStatsMetrics } from "../../export/statsbeat/customerSDKStats.js";

const DEFAULT_BATCH_SEND_RETRY_INTERVAL_MS = 60_000;
const ROUTED_EXPORT_TIMEOUT_MS = 10_000;

// Startup replay throttling. After a Breeze outage, every process restarting at once
// (autoscale, rolling deploy) would otherwise drain its full on-disk backlog the moment
// connectivity returns, creating a fleet-wide thundering herd against shared ingestion
// stamps. A randomized startup offset de-synchronizes replay across replicas, and an
// inter-batch delay (with jitter) spaces out the files each process drains.
const STARTUP_REPLAY_MAX_DELAY_MS = 60_000;
const REPLAY_BATCH_BASE_DELAY_MS = 200;
const REPLAY_BATCH_JITTER_MS = 200;
// Prevent re-persisted files from creating an unbounded startup replay loop.
const MAX_STARTUP_REPLAY_BATCHES = 10;
const SENDER_SHUTDOWN_ERROR = createExportError("Sender is shut down");
const REPLAY_PAUSED_ERROR = createExportError("Offline telemetry replay is paused");

/**
 * Base sender class
 * @internal
 */
export abstract class BaseSender {
  private static redirectRouteUpdate: Promise<void> = Promise.resolve();
  private readonly persister: PersistentStorage;
  private retryTimer: NodeJS.Timeout | null;
  private retryTimerDeadlineMs: number = 0;
  private startupReplayTimer: NodeJS.Timeout | null = null;
  private readonly statsbeatManager: StatsbeatManager;
  private isShutdown: boolean = false;
  private readonly replayOperations = new Set<Promise<void>>();
  private replayPending = false;
  private customerSDKStatsManager: CustomerSDKStatsManager | undefined;
  private statsbeatFailureCount: number = 0;
  private batchSendRetryIntervalMs: number = DEFAULT_BATCH_SEND_RETRY_INTERVAL_MS;
  private isStatsbeatSender: boolean;
  protected readonly isRouted: boolean;
  private routeBackoffUntil = 0;
  private disableOfflineStorage: boolean;
  private remoteStorageEnabled = true;
  private storageGeneration = 0;
  private unregisterStorageCallback: (() => void) | undefined;
  private readonly storageCallback: ConfigurationChangeCallback = (settings) => {
    if (this.isShutdown || !Object.hasOwn(settings, ONE_SETTINGS_FEATURE_LOCAL_STORAGE)) {
      return;
    }
    const enabled = evaluateFeature(ONE_SETTINGS_FEATURE_LOCAL_STORAGE, settings);
    if (typeof enabled !== "boolean") {
      return;
    }
    if (enabled === this.remoteStorageEnabled) {
      return;
    }
    this.remoteStorageEnabled = enabled;
    const generation = ++this.storageGeneration;
    this.cancelStorageTimers();
    if (this.storageEnabled) {
      return Promise.allSettled([...this.replayOperations]).then(() => {
        if (!this.isShutdown && generation === this.storageGeneration) {
          this.scheduleStartupReplay();
        }
        return;
      });
    }
    return;
  };

  private get storageEnabled(): boolean {
    return !this.disableOfflineStorage && this.remoteStorageEnabled;
  }

  public get isStorageEnabled(): boolean {
    return this.hasOfflineStorage && this.remoteStorageEnabled;
  }

  public get hasOfflineStorage(): boolean {
    return !this.disableOfflineStorage && this.persister.isEnabled;
  }

  private get collectStats(): boolean {
    return !this.isStatsbeatSender && !this.isRouted;
  }

  private get customerSDKStatsMetrics(): CustomerSDKStatsMetrics | undefined {
    return this.customerSDKStatsManager?.customerSDKStatsMetrics;
  }

  constructor(options: {
    endpointUrl: string;
    instrumentationKey: string;
    trackStatsbeat: boolean;
    exporterOptions: AzureMonitorExporterOptions;
    disableOfflineStorage?: boolean;
    aadAudience?: string;
    isStatsbeatSender?: boolean;
    isRouted?: boolean;
    storagePartition?: StoragePartition;
  }) {
    this.isRouted = options.isRouted ?? false;
    const disableOfflineStorage = options.exporterOptions.disableOfflineStorage || false;
    this.disableOfflineStorage = options.disableOfflineStorage || disableOfflineStorage;
    this.statsbeatManager = StatsbeatManager.getInstance();
    if (options.trackStatsbeat) {
      this.statsbeatManager.initialize({
        instrumentationKey: options.instrumentationKey,
        endpointUrl: options.endpointUrl,
        disableOfflineStorage,
      });
      if (!options.isStatsbeatSender && !process.env[ENV_DISABLE_SDKSTATS]) {
        let exportInterval: number | undefined;
        if (process.env[ENV_APPLICATIONINSIGHTS_SDKSTATS_EXPORT_INTERVAL]) {
          const envValue = process.env[ENV_APPLICATIONINSIGHTS_SDKSTATS_EXPORT_INTERVAL];
          const exportIntervalSeconds = parseInt(envValue, 10);
          if (!isNaN(exportIntervalSeconds) && exportIntervalSeconds > 0) {
            exportInterval = exportIntervalSeconds * 1000; // Convert seconds to milliseconds
          } else {
            diag.warn(
              "APPLICATIONINSIGHTS_SDKSTATS_EXPORT_INTERVAL must be a positive number of seconds. Using the default export interval.",
            );
          }
        }
        this.customerSDKStatsManager = CustomerSDKStatsManager.getInstance();
        void this.customerSDKStatsManager
          .initialize({
            instrumentationKey: options.instrumentationKey,
            endpointUrl: options.endpointUrl,
            disableOfflineStorage,
            networkCollectionInterval: exportInterval,
          })
          .catch(() => {
            diag.warn("Failed to initialize customer SDK stats metrics.");
          });
      }
    }
    this.persister = new FileSystemPersist(
      options.instrumentationKey,
      { ...options.exporterOptions, disableOfflineStorage: this.disableOfflineStorage },
      () => this.customerSDKStatsMetrics,
      () => this.remoteStorageEnabled,
      options.storagePartition,
    );
    this.retryTimer = null;
    this.isStatsbeatSender = options.isStatsbeatSender || false;

    if (!this.disableOfflineStorage) {
      this.unregisterStorageCallback = ConfigurationManager.getInstance().registerCallback(
        this.storageCallback,
      );
    }
    // Replay persisted files from previous sessions on startup. Schedule after a randomized
    // delay so a fleet restarting together doesn't stampede Breeze the moment connectivity returns.
    if (this.storageEnabled) {
      this.scheduleStartupReplay();
    }
  }

  abstract send(payload: unknown[], deadlineInMs?: number): Promise<SenderResult>;
  abstract handlePermanentRedirect(location: string | undefined): boolean;

  public async retryPersistedEnvelopes(): Promise<void> {
    if (
      this.isShutdown ||
      !this.isStorageEnabled ||
      this.replayOperations.size > 0 ||
      Date.now() < Math.max(this.retryTimerDeadlineMs, this.routeBackoffUntil)
    ) {
      return;
    }
    await this.sendAllPersistedFiles();
  }

  public async shutdown(): Promise<void> {
    if (this.isShutdown) {
      return;
    }
    this.isShutdown = true;
    this.unregisterStorageCallback?.();
    this.unregisterStorageCallback = undefined;
    this.cancelStorageTimers();
    this.retryTimerDeadlineMs = 0;
    this.persister.shutdown();
    await Promise.allSettled([...this.replayOperations]);
  }

  private cancelStorageTimers(): void {
    this.replayPending = false;
    if (this.retryTimer) {
      clearTimeout(this.retryTimer);
      this.retryTimer = null;
    }
    if (this.startupReplayTimer) {
      clearTimeout(this.startupReplayTimer);
      this.startupReplayTimer = null;
    }
  }

  /**
   * Export envelopes
   */
  public async exportEnvelopes(
    envelopes: Envelope[],
    redirectIsSerialized: boolean = false,
    redirectCount: number = 0,
    isReplay: boolean = false,
    deadlineInMs?: number,
  ): Promise<ExportResult> {
    if (this.isShutdown) {
      return { code: ExportResultCode.FAILED, error: SENDER_SHUTDOWN_ERROR };
    }
    if (isReplay && !this.storageEnabled) {
      return { code: ExportResultCode.FAILED, error: REPLAY_PAUSED_ERROR };
    }
    diag.info(`Exporting ${envelopes.length} envelope(s)`);

    if (envelopes.length < 1) {
      return { code: ExportResultCode.SUCCESS };
    }
    if (this.isRouted && this.isStorageEnabled && Date.now() < this.routeBackoffUntil) {
      return this.persist(envelopes, isReplay);
    }

    const deadline =
      deadlineInMs ?? (this.isRouted ? Date.now() + ROUTED_EXPORT_TIMEOUT_MS : undefined);
    try {
      const startTime = new Date().getTime();
      const { result, statusCode, retryAfterMs } = await (deadline === undefined
        ? this.send(envelopes)
        : this.send(envelopes, deadline));
      const endTime = new Date().getTime();
      const duration = endTime - startTime;
      if (statusCode === 200) {
        // Success -- start retry timer to send persisted files
        this.scheduleRetryTimer(retryAfterMs);
        // If we are not exporting statsbeat and statsbeat is not disabled -- count success
        if (this.collectStats) {
          this.statsbeatManager.countSuccess(duration);
          this.customerSDKStatsMetrics?.countSuccessfulItems(envelopes);
        }
        return { code: ExportResultCode.SUCCESS };
      } else if (statusCode && isRetriable(statusCode)) {
        // Failed -- persist failed data
        if (statusCode === 429) {
          if (this.isRouted) {
            diag.warn(routingDiagnostic("EXPORT_RETRY", envelopes.length, statusCode));
          }
          if (this.collectStats) {
            this.statsbeatManager.countThrottle(statusCode);
            this.customerSDKStatsMetrics?.countRetryItems(envelopes, statusCode);
          }
          this.scheduleRetryTimer(retryAfterMs, true);
          return await this.persist(envelopes, isReplay);
        }
        if (result) {
          if (!this.isRouted) {
            diag.info(`Ingestion returned HTTP ${statusCode} for ${envelopes.length} envelope(s).`);
          }
          const { breezeResponse, retriableEnvelopes: filteredEnvelopes } =
            this.parseRetriableEnvelopes(envelopes, result);
          // Create a list of successful envelopes by filtering out the failed ones for customer SDK Stats
          const successfulEnvelopes: Envelope[] = [...envelopes];

          // If we have a partial success, count the succeeded envelopes
          if (breezeResponse.itemsAccepted > 0 && statusCode === 206 && this.collectStats) {
            this.statsbeatManager.countSuccess(duration);
          }
          // Mark errored envelopes so they are excluded from successful counts
          if (breezeResponse.errors) {
            breezeResponse.errors.forEach((error) => {
              successfulEnvelopes[error.index] = undefined as unknown as Envelope;
            });
          }

          // If we have a partial success, count the succeeded envelopes
          if (breezeResponse.itemsAccepted > 0) {
            // Count only the successful envelopes (non-undefined)
            if (this.collectStats) {
              this.statsbeatManager.countSuccess(duration);
              this.customerSDKStatsMetrics?.countSuccessfulItems(envelopes);
            }
          }
          if (filteredEnvelopes.length > 0) {
            if (this.collectStats) {
              this.statsbeatManager.countRetry(statusCode);
              this.customerSDKStatsMetrics?.countRetryItems(envelopes, statusCode);
            }
            // calls resultCallback(ExportResult) based on result of persister.push
            this.scheduleRetryTimer(retryAfterMs, true);
            return await this.persist(filteredEnvelopes, isReplay, envelopes);
          }
          // Failed -- not retriable
          if (this.collectStats) {
            this.statsbeatManager.countFailure(duration, statusCode);
            // Count dropped items for customer SDK Stats for non-retriable status codes
            const filteredSuccessfulEnvelopes = successfulEnvelopes.filter(Boolean);
            this.customerSDKStatsMetrics?.countDroppedItems(
              filteredSuccessfulEnvelopes,
              statusCode,
            );
          }
          return this.buildExportResult({
            code: ExportResultCode.FAILED,
          });
        } else {
          // calls resultCallback(ExportResult) based on result of persister.push
          if (this.isRouted) {
            diag.warn(routingDiagnostic("EXPORT_RETRY", envelopes.length, statusCode));
          }
          if (this.collectStats) {
            this.statsbeatManager.countRetry(statusCode);
            this.customerSDKStatsMetrics?.countRetryItems(envelopes, statusCode);
          }
          this.scheduleRetryTimer(retryAfterMs, true);
          return await this.persist(envelopes, isReplay);
        }
      } else {
        // Failed -- not retriable
        if (this.isRouted) {
          return failedRoutedExport("EXPORT_FAILED", envelopes.length, statusCode);
        }
        if (this.collectStats) {
          if (statusCode) {
            this.statsbeatManager.countFailure(duration, statusCode);
            this.customerSDKStatsMetrics?.countDroppedItems(envelopes, statusCode);
          }
        } else if (this.isStatsbeatSender) {
          // Handles all other status codes or client exceptions for Statsbeat
          this.incrementStatsbeatFailure();
          this.customerSDKStatsMetrics?.countDroppedItems(envelopes, DropCode.CLIENT_EXCEPTION);
        }
        return this.buildExportResult({
          code: ExportResultCode.FAILED,
        });
      }
    } catch (error) {
      const restError: Partial<RestError> =
        typeof error === "object" && error !== null ? error : {};
      const exception = isError(error) ? error : new Error("Telemetry export failed.");
      if (
        this.isShutdown &&
        (!restError.statusCode || restError.statusCode === 307 || restError.statusCode === 308)
      ) {
        return { code: ExportResultCode.FAILED, error: SENDER_SHUTDOWN_ERROR };
      }
      if (
        restError.statusCode &&
        (restError.statusCode === 307 || // Temporary redirect
          restError.statusCode === 308)
      ) {
        // Permanent redirect
        const nextRedirectCount = redirectCount + 1;
        // To prevent circular redirects
        if (nextRedirectCount < 10) {
          const location = this.getLocationFromHeaders(restError.response?.headers);
          if (location) {
            // Update sender URL. handlePermanentRedirect returns false when the redirect target
            // is outside the configured ingestion host's trust boundary (e.g., attacker-controlled
            // Location header). In that case we MUST NOT retry, otherwise the bearer auth policy
            // would attach a freshly-signed AAD token (and the telemetry body) to the foreign host.
            return this.applyRedirectAndRetry(
              location,
              envelopes,
              redirectIsSerialized,
              nextRedirectCount,
              isReplay,
              deadline,
            ).catch(() => {
              if (this.isRouted) {
                return failedRoutedExport(
                  "REDIRECT_REFUSED",
                  envelopes.length,
                  restError.statusCode,
                );
              }
              const redirectError = createExportError("Failed to follow the ingestion redirect.");
              return this.buildExportResult({
                code: ExportResultCode.FAILED,
                error: redirectError,
              });
            });
          }
        } else {
          const redirectError = createExportError("Circular redirect");
          if (this.isRouted) {
            return failedRoutedExport("REDIRECT_REFUSED", envelopes.length, restError.statusCode);
          }
          if (this.collectStats) {
            this.statsbeatManager.countException(redirectError);
            this.customerSDKStatsMetrics?.countDroppedItems(
              envelopes,
              DropCode.CLIENT_EXCEPTION,
              redirectError.message,
              ExceptionType.CLIENT_EXCEPTION,
            );
          }
          return this.buildExportResult({ code: ExportResultCode.FAILED, error: redirectError });
        }
      } else if (
        restError.statusCode &&
        isRetriable(restError.statusCode) &&
        !this.isStatsbeatSender
      ) {
        if (this.isRouted) {
          diag.warn(routingDiagnostic("EXPORT_RETRY", envelopes.length, restError.statusCode));
        }
        if (this.collectStats) {
          this.statsbeatManager.countRetry(restError.statusCode);
        }
        this.customerSDKStatsMetrics?.countRetryItems(envelopes, restError.statusCode);
        // Honor a server-requested Retry-After so persisted telemetry isn't replayed too early.
        const retryAfterMs = parseRetryAfterHeader(restError.response?.headers.get("retry-after"));
        this.scheduleRetryTimer(retryAfterMs, true);
        return this.persist(envelopes, isReplay);
      } else if (
        !this.isRouted &&
        restError.statusCode === 400 &&
        typeof restError.message === "string" &&
        restError.message.includes("Invalid instrumentation key")
      ) {
        // Invalid instrumentation key, shutdown statsbeat, fail silently
        this.shutdownStatsbeat();
        return { code: ExportResultCode.SUCCESS };
      } else if (
        restError.statusCode &&
        this.isStatsbeatSender &&
        isStatsbeatShutdownStatus(restError.statusCode)
      ) {
        // If the status code is a shutdown status code for statsbeat, shutdown statsbeat and fail silently
        this.incrementStatsbeatFailure();
        return { code: ExportResultCode.SUCCESS };
      }

      // Persist transport failures where no HTTP response was received.
      if (this.isRetriableNoResponseError(error) && !this.isStatsbeatSender) {
        if (this.isRouted) {
          const code =
            restError.name === ABORT_ERROR_NAME
              ? RetryCode.CLIENT_TIMEOUT
              : RetryCode.CLIENT_EXCEPTION;
          diag.warn(routingDiagnostic(code, envelopes.length));
          this.scheduleRetryTimer(undefined, true);
          return this.persist(envelopes, isReplay);
        }
        if (this.collectStats) {
          this.statsbeatManager.countException(exception);
        }
        // A status-less AbortError is the transport's real timeout signal, but its message
        // ("The operation was aborted...") isn't recognized by isTimeoutError. Treat it as a
        // timeout explicitly so it's classified as CLIENT_TIMEOUT rather than CLIENT_EXCEPTION.
        const isTimeout =
          restError.name === ABORT_ERROR_NAME ||
          this.customerSDKStatsMetrics?.isTimeoutError(exception);
        if (isTimeout && !this.isStatsbeatSender) {
          this.customerSDKStatsMetrics?.countRetryItems(
            envelopes,
            RetryCode.CLIENT_TIMEOUT,
            "timeout_exception",
            ExceptionType.TIMEOUT_EXCEPTION,
          );
          diag.error("Telemetry request timed out. Queuing envelopes for retry.");
        } else {
          this.customerSDKStatsMetrics?.countRetryItems(
            envelopes,
            RetryCode.CLIENT_EXCEPTION,
            undefined,
            ExceptionType.NETWORK_EXCEPTION,
          );
          diag.error("Telemetry transport failed. Queuing envelopes for retry.");
        }
        this.scheduleRetryTimer(undefined, true);
        return this.persist(envelopes, isReplay);
      }
      // For non-retriable REST errors or client exceptions
      if (this.isRouted) {
        return failedRoutedExport("EXPORT_FAILED", envelopes.length, restError.statusCode);
      }
      const message = isHttpStatusCode(restError.statusCode)
        ? `Telemetry export failed with HTTP ${restError.statusCode}.`
        : "Telemetry export failed.";
      if (!this.isStatsbeatSender) {
        if (this.collectStats) {
          this.statsbeatManager.countException(exception);
        }
        this.customerSDKStatsMetrics?.countDroppedItems(
          envelopes,
          DropCode.CLIENT_EXCEPTION,
          exception.message,
        );
        diag.error(message);
      }
      return this.buildExportResult({
        code: ExportResultCode.FAILED,
        error: createExportError(message),
      });
    }
  }

  /**
   * Persist envelopes to disk
   */
  private async persist(
    envelopes: unknown[],
    isReplay = false,
    originalEnvelopes = envelopes,
  ): Promise<ExportResult> {
    if (this.isRouted && !this.isStorageEnabled && !isReplay) {
      return failedRoutedExport(DropCode.CLIENT_STORAGE_DISABLED, envelopes.length);
    }
    try {
      const success = isReplay
        ? await this.persister.restore(envelopes, originalEnvelopes)
        : await this.persister.push(envelopes);
      return success
        ? { code: ExportResultCode.SUCCESS }
        : this.buildExportResult({
            code: ExportResultCode.FAILED,
            error: createExportError("Failed to persist telemetry to disk."),
          });
    } catch {
      if (this.isRouted) {
        return failedRoutedExport("STORAGE_WRITE_FAILED", envelopes.length);
      }
      if (this.collectStats) {
        this.statsbeatManager.countWriteFailure();
        if (this.disableOfflineStorage && envelopes) {
          this.customerSDKStatsMetrics?.countDroppedItems(
            envelopes as Envelope[],
            DropCode.CLIENT_STORAGE_DISABLED,
          );
        }
      }
      return this.buildExportResult({
        code: ExportResultCode.FAILED,
        error: createExportError("Failed to persist telemetry to disk."),
      });
    }
  }

  /**
   * Disable collection of statsbeat metrics after max failures
   */
  private incrementStatsbeatFailure(): void {
    this.statsbeatFailureCount++;
    if (this.statsbeatFailureCount > MAX_STATSBEAT_FAILURES) {
      this.shutdownInternalStatsbeat();
    }
  }

  private shutdownInternalStatsbeat(): void {
    void this.statsbeatManager.shutdown().catch(() => {
      diag.warn("Failed to shut down internal Statsbeat metrics.");
    });
    this.statsbeatFailureCount = 0;
  }

  /**
   * Shutdown statsbeat metrics
   */
  private shutdownStatsbeat(): void {
    this.shutdownInternalStatsbeat();
    void this.customerSDKStatsManager?.shutdown().catch(() => {
      diag.warn("Failed to shut down customer SDK stats metrics.");
    });
  }

  private sendFirstPersistedFile(): Promise<void> {
    return this.trackReplay(() => this.sendFirstPersistedFileCore());
  }

  private async sendFirstPersistedFileCore(): Promise<void> {
    if (this.isShutdown || !this.storageEnabled) {
      return;
    }
    const generation = this.storageGeneration;
    let envelopes: Envelope[] | null = null;
    try {
      envelopes = (await this.persister.shift()) as Envelope[] | null;
      if (!envelopes) {
        return;
      }
      if (this.isShutdown || !this.storageEnabled || generation !== this.storageGeneration) {
        await this.restoreShiftedEnvelopes(envelopes);
        return;
      }
      const result = await this.exportEnvelopes(envelopes, false, 0, true);
      if (result.error === SENDER_SHUTDOWN_ERROR || result.error === REPLAY_PAUSED_ERROR) {
        await this.restoreShiftedEnvelopes(envelopes);
      }
    } catch {
      if (envelopes && this.isShutdown) {
        await this.restoreShiftedEnvelopes(envelopes);
      }
      if (this.collectStats) {
        this.statsbeatManager.countReadFailure();
      }
      const message = this.isRouted
        ? routingDiagnostic("STORAGE_READ_FAILED")
        : "Failed to fetch persisted file. Check retry storage permissions.";
      diag.warn(message);
      if (!envelopes) {
        throw createExportError(message);
      }
    } finally {
      if (envelopes) {
        this.persister.release(envelopes);
      }
    }
  }

  private sendAllPersistedFiles(): Promise<void> {
    return this.trackReplay(() => this.sendAllPersistedFilesCore());
  }

  private async sendAllPersistedFilesCore(): Promise<void> {
    if (this.isShutdown || !this.storageEnabled) {
      return;
    }
    const generation = this.storageGeneration;
    let envelopes: Envelope[] | null = null;
    try {
      // Clean outdated telemetry from disk before attempting to send
      await this.persister.cleanExpiredFiles();
      if (this.isShutdown || !this.storageEnabled || generation !== this.storageGeneration) {
        return;
      }

      envelopes = (await this.persister.shift()) as Envelope[] | null;
      let isFirstBatch = true;
      let replayedBatchCount = 0;
      while (envelopes && replayedBatchCount < MAX_STARTUP_REPLAY_BATCHES) {
        if (this.isShutdown || !this.storageEnabled || generation !== this.storageGeneration) {
          await this.restoreShiftedEnvelopes(envelopes);
          return;
        }
        // Space out batches (with jitter) so a single process doesn't fire its whole
        // backlog at Breeze back-to-back. No delay before the first batch.
        if (!isFirstBatch) {
          const batchDelay = this.getReplayBatchDelayMs();
          if (batchDelay > 0) {
            await new Promise((resolve) => setTimeout(resolve, batchDelay));
            if (this.isShutdown || !this.storageEnabled || generation !== this.storageGeneration) {
              await this.restoreShiftedEnvelopes(envelopes);
              return;
            }
          }
        }
        isFirstBatch = false;
        replayedBatchCount++;

        const result = await this.exportEnvelopes(envelopes, false, 0, true);
        if (result.error === SENDER_SHUTDOWN_ERROR || result.error === REPLAY_PAUSED_ERROR) {
          await this.restoreShiftedEnvelopes(envelopes);
          return;
        }
        this.persister.release(envelopes);
        if (this.isShutdown || !this.storageEnabled || generation !== this.storageGeneration) {
          return;
        }
        if (result.code === ExportResultCode.FAILED) {
          // Stop processing — remaining files stay on disk for later retry
          diag.warn(`Failed to send persisted file during startup, will retry later`);
          break;
        }
        if (
          this.isRouted &&
          Date.now() < Math.max(this.retryTimerDeadlineMs, this.routeBackoffUntil)
        ) {
          break;
        }

        if (replayedBatchCount >= MAX_STARTUP_REPLAY_BATCHES) {
          break;
        }
        envelopes = (await this.persister.shift()) as Envelope[] | null;
      }
    } catch {
      if (this.isRouted) {
        diag.warn(routingDiagnostic("STORAGE_READ_FAILED"));
      } else {
        diag.warn(
          "Failed to read persisted files during startup. Check retry storage permissions.",
        );
      }
    } finally {
      if (envelopes) {
        this.persister.release(envelopes);
      }
    }
  }

  private trackReplay(operation: () => Promise<void>): Promise<void> {
    if (this.replayOperations.size > 0) {
      this.replayPending = true;
      return Promise.resolve();
    }
    const replay = operation();
    this.replayOperations.add(replay);
    const onSettled = (): void => {
      this.replayOperations.delete(replay);
      if (this.replayPending) {
        this.replayPending = false;
        this.scheduleRetryTimer(0);
      }
    };
    void replay.then(onSettled, onSettled);
    return replay;
  }

  private async restoreShiftedEnvelopes(envelopes: Envelope[]): Promise<void> {
    if (!(await this.persister.restore(envelopes))) {
      diag.warn("Failed to restore persisted telemetry while replay was stopping");
    }
  }

  /**
   * Schedule startup replay of persisted files behind a randomized delay. The random
   * offset breaks fleet-wide synchronization so co-located replicas don't all replay
   * their backlog at the same instant after a shared outage or coordinated restart.
   */
  private scheduleStartupReplay(): void {
    if (this.isShutdown || !this.storageEnabled || this.startupReplayTimer) {
      return;
    }
    const delay = Math.max(this.getStartupReplayDelayMs(), this.retryTimerDeadlineMs - Date.now());
    if (this.isRouted) {
      this.retryTimerDeadlineMs = Date.now() + delay;
      return;
    }
    this.startupReplayTimer = setTimeout(() => {
      this.startupReplayTimer = null;
      if (!this.isShutdown) {
        if (this.retryTimerDeadlineMs > Date.now()) {
          this.scheduleStartupReplay();
        } else {
          void this.sendAllPersistedFiles();
        }
      }
    }, delay);
    // Don't keep the event loop alive solely for startup replay
    this.startupReplayTimer.unref();
  }

  // Randomized 0..max startup offset so fleet restarts don't replay in lockstep
  protected getStartupReplayDelayMs(): number {
    return Math.floor(Math.random() * STARTUP_REPLAY_MAX_DELAY_MS);
  }

  // Base spacing plus random jitter applied between persisted files during replay
  protected getReplayBatchDelayMs(): number {
    return REPLAY_BATCH_BASE_DELAY_MS + Math.floor(Math.random() * REPLAY_BATCH_JITTER_MS);
  }

  /**
   * Parse a Breeze response and extract envelopes whose errors have retriable status codes.
   */
  private parseRetriableEnvelopes(
    envelopes: Envelope[],
    responseBody: string,
  ): {
    breezeResponse: BreezeResponse;
    retriableEnvelopes: Envelope[];
  } {
    const breezeResponse = JSON.parse(responseBody) as BreezeResponse;
    const retriableEnvelopes: Envelope[] = [];
    if (breezeResponse.errors) {
      for (const error of breezeResponse.errors) {
        const sampled = typeof error.message === "string" && isSamplingRejection(error);
        const retry = error.statusCode && isRetriable(error.statusCode) && !sampled;
        if (this.isRouted) {
          if (retry) {
            diag.warn(routingDiagnostic("EXPORT_RETRY", 1, error.statusCode));
          } else if (sampled) {
            diag.info(routingDiagnostic("INGESTION_SAMPLED", 1, error.statusCode));
          } else {
            diag.error(routingDiagnostic("EXPORT_FAILED", 1, error.statusCode));
          }
        }
        if (retry) {
          retriableEnvelopes.push(envelopes[error.index]);
        }
      }
    }
    return { breezeResponse, retriableEnvelopes };
  }

  protected scheduleRetryTimer(retryAfterMs?: number, failed = false): void {
    if (this.isShutdown || this.disableOfflineStorage) {
      return;
    }
    const delay = retryAfterMs ?? this.batchSendRetryIntervalMs;
    const newDeadline = Math.max(Date.now() + delay, this.retryTimerDeadlineMs);
    if (this.isRouted) {
      if (failed || retryAfterMs !== undefined) {
        this.retryTimerDeadlineMs = newDeadline;
      }
      if (failed) {
        this.routeBackoffUntil = Math.max(this.routeBackoffUntil, Date.now() + delay);
      }
      return;
    }
    if (!this.remoteStorageEnabled) {
      this.retryTimerDeadlineMs = Math.max(this.retryTimerDeadlineMs, newDeadline);
      return;
    }
    // Reschedule if a new Retry-After results in a later absolute deadline
    if (this.retryTimer && retryAfterMs !== undefined && newDeadline > this.retryTimerDeadlineMs) {
      clearTimeout(this.retryTimer);
      this.retryTimer = null;
    }
    if (!this.retryTimer) {
      const adjustedDelay = Math.max(newDeadline - Date.now(), 0);
      this.retryTimerDeadlineMs = newDeadline;
      this.retryTimer = setTimeout(() => {
        this.retryTimer = null;
        if (!this.isShutdown) {
          void this.sendFirstPersistedFile();
        }
      }, adjustedDelay);
      this.retryTimer.unref();
    }
  }

  private isRetriableNoResponseError(error: unknown): boolean {
    if (!error || typeof error !== "object") {
      return false;
    }
    const transportError = error as {
      code?: string;
      name?: string;
      response?: { status?: number };
      statusCode?: number;
    };
    if (transportError.statusCode || transportError.response?.status) {
      return false;
    }
    if (isRestError(error)) {
      const restErrorTypes: string[] = Object.values(RetriableRestErrorTypes);
      return !!error.code && restErrorTypes.includes(error.code);
    }
    // The transport uses the same AbortError for timeouts and cancellation.
    // Preserve the telemetry because those cases cannot be distinguished here.
    if (transportError.name === ABORT_ERROR_NAME) {
      return true;
    }
    return false;
  }

  // Normalize location extraction for redirects; mirrors core HttpHeaders behavior
  private getLocationFromHeaders(headers?: HttpHeaders): string | undefined {
    return headers?.get("location") ?? headers?.toJSON?.().location;
  }

  private applyRedirectAndRetry(
    location: string,
    envelopes: Envelope[],
    redirectIsSerialized: boolean,
    redirectCount: number,
    isReplay: boolean,
    deadlineInMs?: number,
  ): Promise<ExportResult> {
    const operation = async (): Promise<ExportResult> => {
      if (this.isShutdown) {
        return { code: ExportResultCode.FAILED, error: SENDER_SHUTDOWN_ERROR };
      }
      if (isReplay && !this.storageEnabled) {
        return { code: ExportResultCode.FAILED, error: REPLAY_PAUSED_ERROR };
      }
      if (!this.handlePermanentRedirect(location)) {
        if (this.isRouted) {
          return failedRoutedExport("REDIRECT_REFUSED", envelopes.length);
        }
        const refusalError = createExportError("Refused cross-origin redirect");
        if (this.collectStats) {
          this.statsbeatManager.countException(refusalError);
          this.customerSDKStatsMetrics?.countDroppedItems(
            envelopes,
            DropCode.CLIENT_EXCEPTION,
            refusalError.message,
            ExceptionType.CLIENT_EXCEPTION,
          );
        }
        return this.buildExportResult({ code: ExportResultCode.FAILED, error: refusalError });
      }
      if (this.collectStats) {
        await this.statsbeatManager.updateEndpoint(location);
      }
      return this.exportEnvelopes(envelopes, true, redirectCount, isReplay, deadlineInMs);
    };

    if (redirectIsSerialized || this.isStatsbeatSender || this.isRouted) {
      return operation();
    }
    const update = BaseSender.redirectRouteUpdate.then(operation);
    BaseSender.redirectRouteUpdate = update.then(
      () => undefined,
      () => undefined,
    );
    return update;
  }

  // Silence noisy failures from statsbeat OTel metric readers unless logging is explicitly enabled
  private buildExportResult(result: ExportResult): ExportResult {
    const shouldSurfaceStatsbeatFailures = !!process.env[ENV_APPLICATIONINSIGHTS_SDK_STATS_LOGGING];
    if (this.isStatsbeatSender && result.code === ExportResultCode.FAILED) {
      return shouldSurfaceStatsbeatFailures ? result : { code: ExportResultCode.SUCCESS };
    }
    return result;
  }
}
