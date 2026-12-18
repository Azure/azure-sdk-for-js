import { describe, expect, test } from "vitest";

import { join } from "node:path";
import { outputFile, remove } from "fs-extra";
import {
  createAstContext,
  detectBreakingChangesBetweenPackages,
} from "../azure/detect-breaking-changes.js";
import {
  InlineDeclarationNameSetMessage,
  RuleMessage,
  RuleMessageKind,
} from "../azure/common/types.js";
import { Changelog } from "../../changelog/changelogGenerator.js";
import { RestLevelClientChangelogPostProcessor } from "../../changelog/RestLevelClientChangelogPostProcessor.js";
import { createTempFolder, createTestAstContext, getFormattedDate } from "./utils.js";

function isInlineMessage(message: RuleMessage): message is InlineDeclarationNameSetMessage {
  return message.kind === RuleMessageKind.InlineDeclarationNameSetMessage;
}

describe("detect rest level client breaking changes", async () => {
  test("should ignore operation rename", async () => {
    const testCaseDir = "../misc/test-cases/rest-level-client-to-rest-level-client/";
    const currentPackageFolder = join(__dirname, testCaseDir, "current-package");
    const baselinePackageFolder = join(__dirname, testCaseDir, "baseline-package");
    const date = getFormattedDate();
    const tempFolder = await createTempFolder(`.tmp/temp-${date}`);
    const messagesMap = await detectBreakingChangesBetweenPackages(
      baselinePackageFolder,
      currentPackageFolder,
      tempFolder,
      true,
    );
    expect(messagesMap.size).toBe(1);
    const messages = messagesMap.get("arm-servicefabric.api.md");
    expect(messages).toHaveLength(1);
    expect(messages?.[0].kind).toBe(RuleMessageKind.InlineDeclarationNameSetMessage);
    const message = messages?.[0];
    if (!message || !isInlineMessage(message)) {
      throw new Error("Expected inline declaration information for the RLC API view");
    }
    expect(message.baseline.size).toBeGreaterThan(0);
    expect(message.current.size).toBeGreaterThan(0);
    expect(message.baseline.has("ClustersGet")).toBe(true);
    expect(message.current.has("ClustersGet_DDD")).toBe(true);

    const changelog = new Changelog();
    changelog.addedInterface.push({ line: "renamed", newName: "ClustersGet_DDD" });
    changelog.addedInterface.push({
      line: "incompatible",
      newName: "DiagnosticsStorageAccountConfigOutput_FFF",
      oldName: "DiagnosticsStorageAccountConfigOutput",
    });
    new RestLevelClientChangelogPostProcessor(changelog, message).run();
    expect(changelog.addedInterface[0].toDelete).toBe(true);
    expect(changelog.addedInterface[1].toDelete).not.toBe(true);
  });

  test("surfaces parser failures instead of returning an undefined result", async () => {
    const root = await createTempFolder(".tmp/invalid-rlc-api-view");
    const baseline = join(root, "baseline");
    const current = join(root, "current");
    const apiViewPath = join("review", "test.api.md");
    try {
      await outputFile(join(baseline, apiViewPath), "```ts\nexport interface Routes {}\n```");
      await outputFile(join(current, apiViewPath), "```ts\nexport interface Routes {\n```");
      await expect(
        detectBreakingChangesBetweenPackages(baseline, current, join(root, "analysis"), true),
      ).rejects.toThrow("Failed to parse current API view");
    } finally {
      await remove(root);
    }
  });
});

describe("detect rest level client breaking changes v2", async () => {
  test("should ignore operation rename", async () => {
    const testCaseDir = "../misc/test-cases/rest-level-client-to-rest-level-client/";
    const currentApiViewPath = join(
      __dirname,
      testCaseDir,
      "current-package/review/arm-servicefabric.api.md",
    );
    const baselineApiViewPath = join(
      __dirname,
      testCaseDir,
      "baseline-package/review/arm-servicefabric.api.md",
    );
    const date = getFormattedDate();
    const tempFolder = await createTempFolder(`.tmp/temp-${date}`);
    const context = await createAstContext(
      { path: baselineApiViewPath },
      { path: currentApiViewPath },
      tempFolder,
      true,
    );
    // TODO: add more checks
  });
});
