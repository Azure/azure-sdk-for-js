// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { describe, it, expect } from "vitest";
import { mkdir, mkdtemp, writeFile, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import ts from "typescript";
import { parseSnippetDefinitions } from "../src/commands/run/update-snippets.ts";

describe("snippet comments", () => {
  it("preserves comments after the last argument and on the last statement's line", async () => {
    const dir = await mkdtemp(path.join(os.tmpdir(), "snippet-comments-"));
    try {
      await mkdir(path.join(dir, "test"));
      await writeFile(
        path.join(dir, "test", "snippets.spec.ts"),
        `it("send", () => {
  send(
    "sender", // Sender phone number
    ["recipient"], // Recipient phone numbers
  ); // Sends the message
  // Dropped
});`,
      );

      const snippets = await parseSnippetDefinitions({ name: "@azure/example", path: dir });
      const snippet = snippets.get("send")!;
      for (const lines of [await snippet.typescriptSourceText, await snippet.convert()]) {
        const text = lines.join("\n");
        expect(text).toMatch(
          /"sender", \/\/ Sender phone number\n\s+\["recipient"\], \/\/ Recipient phone numbers\n\s*\); \/\/ Sends the message/,
        );
        expect(text).not.toContain("Dropped");
      }
    } finally {
      await rm(dir, { recursive: true, force: true });
    }
  });

  it("drops blank lines, including in block comments, unless marked or inside template literals", async () => {
    const dir = await mkdtemp(path.join(os.tmpdir(), "snippet-blank-lines-"));
    try {
      await mkdir(path.join(dir, "test"));
      await writeFile(
        path.join(dir, "test", "snippets.spec.ts"),
        `it("lines", () => {
  const a = 1;

  const b = \`first

second\`;
  /* drop

  this */
  // @ts-preserve-whitespace
  console.log(a, b);
});`,
      );

      const snippets = await parseSnippetDefinitions({ name: "@azure/example", path: dir });
      const snippet = snippets.get("lines")!;
      expect((await snippet.typescriptSourceText).join("\n").trimEnd()).toBe(
        "const a = 1;\nconst b = `first\n\nsecond`;\n/* drop\n  this */\n\nconsole.log(a, b);",
      );
      expect((await snippet.convert()).join("\n")).toContain("const a = 1;\nconst b = `first");
    } finally {
      await rm(dir, { recursive: true, force: true });
    }
  });
});

describe("snippet imports", { timeout: 50000 }, () => {
  it.each([
    'import { Runner, type Options } from "../src";',
    'import { Runner } from "../src"; import type { Options } from "../src";',
    'import { Runner } from "../src"; import type Options from "../src";',
  ])("preserves type-only imports: %s", async (imports) => {
    const dir = await mkdtemp(path.join(os.tmpdir(), "snippet-imports-"));
    try {
      await mkdir(path.join(dir, "test"));
      await writeFile(
        path.join(dir, "test", "snippets.spec.ts"),
        `${imports}
it("configure", () => {
  const options: Options = {};
  new Runner(options);
});`,
      );
      const snippets = await parseSnippetDefinitions({ name: "@azure/example", path: dir });
      const source = (await snippets.get("configure")!.typescriptSourceText).join("\n");
      expect(source).toContain('from "@azure/example"');
      expect(source).toMatch(/(?:type Options|import type Options)/);
      const emitted = ts.transpileModule(source, {
        compilerOptions: { verbatimModuleSyntax: true, module: ts.ModuleKind.ESNext },
      }).outputText;
      expect(emitted).toContain('import { Runner } from "@azure/example"');
      expect(emitted).not.toContain("Options");
    } finally {
      await rm(dir, { recursive: true, force: true });
    }
  });
});
