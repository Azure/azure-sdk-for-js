// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const scriptPath = fileURLToPath(new URL("./generate-client.ps1", import.meta.url));

// Replaces npm, npx, and node with functions that log each call together with the
// CUSTOMIZE_RECOVER value it saw. Calls listed in STUB_FAIL exit with code 1.
const harness = `
function global:Invoke-Stub([string]$Command) {
  Add-Content -LiteralPath $env:STUB_LOG -Value "$Command [CUSTOMIZE_RECOVER=$env:CUSTOMIZE_RECOVER]"
  $global:LASTEXITCODE = if (($env:STUB_FAIL -split ';') -contains $Command) { 1 } else { 0 }
}
function global:npm { Invoke-Stub "npm $args" }
function global:npx { Invoke-Stub "npx $args" }
function global:node { Invoke-Stub "node $args" }
& $env:STUB_SCRIPT
`;

function runGenerateClient(t, failingCommands = []) {
  const root = mkdtempSync(join(tmpdir(), "ai-projects-generate-client-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const pkg = join(root, "sdk", "ai", "ai-projects");
  const cli = join(
    root,
    "eng/common/tsp-client/node_modules/@azure-tools/typespec-client-generator-cli",
  );
  mkdirSync(join(pkg, "src"), { recursive: true });
  mkdirSync(cli, { recursive: true });
  writeFileSync(join(cli, "package.json"), "{}\n");
  writeFileSync(join(pkg, "tsp-location.yaml"), "commit: main\n");
  writeFileSync(join(pkg, "src", "index.ts"), "export {};\n");
  const git = (...args) => execFileSync("git", args, { cwd: root, encoding: "utf8" });
  git("init", "--quiet");
  git("config", "user.name", "Test");
  git("config", "user.email", "test@example.com");
  git("config", "commit.gpgsign", "false");
  git("add", ".");
  git("commit", "--quiet", "-m", "baseline");

  const log = join(root, "calls.log");
  const harnessPath = join(root, "harness.ps1");
  writeFileSync(harnessPath, harness);
  const env = {
    ...process.env,
    STUB_FAIL: failingCommands.join(";"),
    STUB_LOG: log,
    STUB_SCRIPT: scriptPath,
  };
  delete env.CUSTOMIZE_RECOVER;
  const result = spawnSync("pwsh", ["-NoProfile", "-NonInteractive", "-File", harnessPath], {
    cwd: pkg,
    encoding: "utf8",
    env,
  });
  const calls = readFileSync(log, "utf8").trim().split(/\r?\n/);
  assert.match(calls[0], /^npm --prefix .* tsp-client sync -d /);
  assert.match(calls[1], /^npm --prefix .* tsp-client generate -d /);
  return { ...result, customization: calls.slice(2) };
}

const strictSteps = [
  "npx --no dev-tool customization apply -s ./generated -t ./src [CUSTOMIZE_RECOVER=0]",
  "node scripts/customize.mjs [CUSTOMIZE_RECOVER=0]",
  "npm run format [CUSTOMIZE_RECOVER=0]",
  "node scripts/customize.mjs --check [CUSTOMIZE_RECOVER=0]",
];

test("runs strict customization directly rather than through a package script", (t) => {
  const { status, stdout, stderr, customization } = runGenerateClient(t);

  assert.equal(status, 0, stderr);
  assert.deepEqual(customization, strictSteps);
  assert.doesNotMatch(stdout, /RECOVERY MODE/);
});

test("stops strict customization at the first failure and continues in recovery mode", (t) => {
  const { status, stdout, stderr, customization } = runGenerateClient(t, [
    "node scripts/customize.mjs",
  ]);

  assert.equal(status, 0, stderr);
  assert.deepEqual(customization, [
    ...strictSteps.slice(0, 2),
    "node scripts/customize.mjs --recover [CUSTOMIZE_RECOVER=]",
    "npm run format [CUSTOMIZE_RECOVER=]",
    "node scripts/customize.mjs --recover --check [CUSTOMIZE_RECOVER=]",
  ]);
  assert.match(stdout, /RECOVERY MODE/);
});
