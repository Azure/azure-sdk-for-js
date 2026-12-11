// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { assert, describe, it } from "vitest";

describe("pagination customization regeneration", () => {
  it("isolates pinned blocklist defaults from paging options during a generated version update", () => {
    const source = readFileSync(
      new URL("../../src/blocklist/api/operations.ts", import.meta.url),
      "utf8",
    );
    const baseline = readFileSync(
      new URL("../../generated/blocklist/api/operations.ts", import.meta.url),
      "utf8",
    );
    const version = /context\.apiVersion \?\? "([^"]+)"/.exec(baseline);
    assert.isNotNull(version);
    const regenerated = baseline.replaceAll(version![1], "2099-01-01-preview");
    const directory = mkdtempSync(join(tmpdir(), "contentsafety-regeneration-"));
    try {
      const paths = ["customized.ts", "baseline.ts", "regenerated.ts"].map((name) =>
        join(directory, name),
      );
      for (const [index, text] of [source, baseline, regenerated].entries()) {
        writeFileSync(paths[index], text);
      }
      // Only the pinned GA defaults should require a choice on a generated version bump.
      const merge = (side: "--ours" | "--theirs"): string =>
        execFileSync("git", ["merge-file", "-p", side, ...paths], { encoding: "utf8" });
      const merged = merge("--ours");
      assert.equal(
        merge("--theirs"),
        merged.replaceAll("KnownVersions.V20240901", '"2099-01-01-preview"'),
      );

      assert.notMatch(merged, /^(<<<<<<<|=======|>>>>>>>)/m);
      assert.equal(merged.match(/requestOptions: options/g)?.length, 2);
      assert.include(merged, 'maxPageSizeParamName: "maxpagesize"');
      assert.notInclude(merged, version![1]);
      assert.include(merged, "context.apiVersion ?? KnownVersions.V20240901");
      assert.notInclude(merged, "2099-01-01-preview");
    } finally {
      rmSync(directory, { recursive: true, force: true });
    }
  });

  it("preserves open strings and native Agent Hooks JSON customizations", () => {
    const source = readFileSync(new URL("../../src/models/models.ts", import.meta.url), "utf8");
    const baseline = readFileSync(
      new URL("../../generated/models/models.ts", import.meta.url),
      "utf8",
    );
    const regenerated = baseline.replace(
      "Copyright (c) Microsoft Corporation.",
      "Copyright (c) Microsoft Corporation. Generated refresh.",
    );
    const directory = mkdtempSync(join(tmpdir(), "contentsafety-model-regeneration-"));
    try {
      const paths = ["customized.ts", "baseline.ts", "regenerated.ts"].map((name) =>
        join(directory, name),
      );
      for (const [index, text] of [source, baseline, regenerated].entries()) {
        writeFileSync(paths[index], text);
      }
      const merged = execFileSync("git", ["merge-file", "-p", ...paths], { encoding: "utf8" });

      assert.notMatch(merged, /^(<<<<<<<|=======|>>>>>>>)/m);
      assert.match(merged, /export type AacsSubjectRole =[^;]+\| \(string & \{\}\);/s);
      assert.match(merged, /export type AgentPolicyLayerKind =[^;]+\| \(string & \{\}\);/s);
      assert.match(merged, /export type AgentEvaluationErrorCode =[^;]+\| \(string & \{\}\);/s);
      assert.include(
        merged,
        "return serializeRecord(item, undefined, agentHarmResultDeserializer);",
      );
      assert.include(merged, "target: initialization,");
      assert.include(merged, "target: response,");
      assert.include(merged, "target: toolCall.args,");
      assert.include(merged, "target: toolResult.value,");
      assert.notMatch(merged, /\|\s*AgentContext;/);
      assert.notMatch(merged, /\|\s*AgentVerdict;/);
      assert.notMatch(merged, /\|\s*AgentPolicyEvaluationReceipt;/);
      assert.include(merged, 'throw new TypeError("Unknown Agent Hooks interception point.")');
      assert.include(merged, 'throw new TypeError("Unknown Agent Hooks decision.")');
      assert.include(merged, 'throw new TypeError("Unknown Agent Hooks receipt profile.")');
      assert.include(merged, "Generated refresh.");
    } finally {
      rmSync(directory, { recursive: true, force: true });
    }
  });
});
