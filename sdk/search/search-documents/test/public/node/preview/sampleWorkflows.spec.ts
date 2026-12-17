// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { createRequire } from "node:module";
import type * as Identity from "@azure/identity";
import { afterEach, beforeEach, describe, it, vi } from "vitest";
import {
  assertEnvironmentVariable,
  env,
  isPlaybackMode,
  Recorder,
} from "@azure-tools/test-recorder";
import { createSampleRecorderStartOptions } from "../../utils/recordedClient.js";
import { runRecordedSample } from "../../utils/recordedSamples.js";

describe("November preview sample workflows", { timeout: 720_000 }, () => {
  let recorder: Recorder;

  beforeEach(async (ctx) => {
    recorder = new Recorder(ctx);
    await recorder.start(
      createSampleRecorderStartOptions(
        ctx.task.name.includes("GPT-6") ? "gpt-6-sol" : "gpt-5-mini",
        ctx.task.name.includes("identity authentication") && ctx.task.name.includes("compatible")
          ? "Authorization"
          : "api-key",
      ),
    );
  });

  afterEach(async () => {
    await recorder?.stop();
  });

  it("runs File upload and replacement with serialized LRO resume and operation diagnostics", async () => {
    await runRecordedSample("knowledgeSourceFileLro", recorder);
  });

  it("runs both persisted KB tools without leaking references across their scopes", async () => {
    await runRecordedSample("knowledgeBaseTools", recorder);
  });

  it("runs direct agentic search and persisted Microsoft Retriever 1 retrieval", async () => {
    await runRecordedSample("agenticSearch", recorder);
  });

  it("runs direct graph planning and provenance against seeded assertions", async () => {
    await runRecordedSample("knowledgeGraphRetrieval", recorder);
  });

  it("runs populated Topic Graph modes and stored/runtime KB retrieval", async () => {
    await runRecordedSample("topicGraphDiverseSearch", recorder);
  });

  it("runs seeded random scoring searches", async () => {
    const { DefaultAzureCredential } = createRequire(import.meta.url)(
      "@azure/identity",
    ) as typeof Identity;
    const playback = isPlaybackMode();
    const searchApiKey = env.AZURE_SEARCH_API_KEY;
    const credential = playback
      ? vi
          .spyOn(DefaultAzureCredential.prototype, "getToken")
          .mockRejectedValue(new Error("Playback must not request Azure credentials."))
      : undefined;
    try {
      if (playback) delete env.AZURE_SEARCH_API_KEY;
      await runRecordedSample("randomScoring", recorder);
    } finally {
      if (playback) {
        if (searchApiKey === undefined) delete env.AZURE_SEARCH_API_KEY;
        else env.AZURE_SEARCH_API_KEY = searchApiKey;
      }
      credential?.mockRestore();
    }
  });

  it("runs compatible embedding, query vectorization and grounded chat retrieval", async () => {
    await runRecordedSample("knowledgeBaseModelProviders", recorder, {
      KNOWLEDGE_MODEL_PROVIDER: "openAICompatible",
    });
  });

  it("runs native GPT-6 grounded knowledge-base retrieval", async () => {
    await runRecordedSample("knowledgeBaseModelProviders", recorder, {
      KNOWLEDGE_MODEL_PROVIDER: "azureOpenAI",
      AZURE_OPENAI_CHAT_DEPLOYMENT_NAME: assertEnvironmentVariable(
        "AZURE_OPENAI_GPT6_DEPLOYMENT_NAME",
      ),
      AZURE_OPENAI_CHAT_MODEL_NAME: assertEnvironmentVariable("AZURE_OPENAI_GPT6_MODEL_NAME"),
    });
  });

  it("runs automatic country hints and retrieves a newly indexed facet after its TTL", async () => {
    await runRecordedSample("queryHintsAutoConfiguration", recorder, {
      QUERY_HINT_REFRESH: "true",
      AZURE_OPENAI_API_KEY: "",
    });
  });

  it("runs inline graph extraction, filtered provenance and hydrated KB source text", async () => {
    await runRecordedSample("knowledgeSourceGraphExtraction", recorder);
  });

  it("runs managed Blob ingestion with compatible embeddings", async () => {
    await runRecordedSample("knowledgeSourceCompatibleBlob", recorder, {
      BLOB_SOURCE_APPROVED: "true",
    });
  });

  it("runs ChatCompletionSkill indexing and verifies generated hotel facts", async () => {
    await runRecordedSample("genAiPromptSkill", recorder, {
      BLOB_SOURCE_APPROVED: "true",
    });
  });

  it("runs compatible image verbalization during managed Blob ingestion", async () => {
    await runRecordedSample("knowledgeSourceCompatibleBlob", recorder, {
      BLOB_SOURCE_APPROVED: "true",
      COMPATIBLE_BLOB_IMAGE_VERBALIZATION: "true",
      BLOB_EXPECTED_CONTENT: "Alpine",
    });
  });

  it("runs deferred graph extraction and replaces ontology without obsolete relationships", async () => {
    await runRecordedSample("knowledgeSourceGraphLifecycle", recorder, {
      BLOB_SOURCE_APPROVED: "true",
    });
  });

  const identitySamples: {
    name: string;
    sample: string;
    environment?: Record<string, string>;
  }[] = [
    { name: "agentic search", sample: "agenticSearch" },
    { name: "scoped KB tools", sample: "knowledgeBaseTools" },
    { name: "direct graph", sample: "knowledgeGraphRetrieval" },
    { name: "File LRO", sample: "knowledgeSourceFileLro" },
    {
      name: "native GPT-6",
      sample: "knowledgeBaseModelProviders",
      environment: { KNOWLEDGE_MODEL_PROVIDER: "azureOpenAI" },
    },
    {
      name: "compatible chat",
      sample: "knowledgeBaseModelProviders",
      environment: {
        KNOWLEDGE_MODEL_PROVIDER: "openAICompatible",
        OPENAI_COMPATIBLE_AUTH_HEADER: "Authorization",
      },
    },
    { name: "Topic Graph", sample: "topicGraphDiverseSearch" },
    {
      name: "compatible Blob text",
      sample: "knowledgeSourceCompatibleBlob",
      environment: {
        BLOB_SOURCE_APPROVED: "true",
        OPENAI_COMPATIBLE_AUTH_HEADER: "Authorization",
      },
    },
    {
      name: "compatible Blob image",
      sample: "knowledgeSourceCompatibleBlob",
      environment: {
        BLOB_SOURCE_APPROVED: "true",
        COMPATIBLE_BLOB_IMAGE_VERBALIZATION: "true",
        BLOB_EXPECTED_CONTENT: "Alpine",
        OPENAI_COMPATIBLE_AUTH_HEADER: "Authorization",
      },
    },
    {
      name: "graph ontology lifecycle",
      sample: "knowledgeSourceGraphLifecycle",
      environment: { BLOB_SOURCE_APPROVED: "true" },
    },
  ];
  it.each(identitySamples)("runs $name with identity authentication", async (scenario) => {
    await runRecordedSample(scenario.sample, recorder, {
      AZURE_SEARCH_API_KEY: "",
      AZURE_OPENAI_API_KEY: "",
      ...(scenario.name === "native GPT-6"
        ? {
            AZURE_OPENAI_CHAT_DEPLOYMENT_NAME: assertEnvironmentVariable(
              "AZURE_OPENAI_GPT6_DEPLOYMENT_NAME",
            ),
            AZURE_OPENAI_CHAT_MODEL_NAME: assertEnvironmentVariable("AZURE_OPENAI_GPT6_MODEL_NAME"),
          }
        : {}),
      ...scenario.environment,
    });
  });
});
