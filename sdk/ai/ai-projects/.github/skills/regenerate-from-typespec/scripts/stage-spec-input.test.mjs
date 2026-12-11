// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

// The error-message assertions strip whitespace, which joins words. cspell:ignore yamlpins yamldeclares

import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import test from "node:test";
import { fileURLToPath, pathToFileURL } from "node:url";

const stageScript = fileURLToPath(new URL("./stage-spec-input.ps1", import.meta.url));
const generateScript = fileURLToPath(new URL("./generate-client.ps1", import.meta.url));
const project = "specification/ai-foundry/data-plane/Foundry/src/sdk-python-js-azure-ai-projects";
const agents = "specification/ai-foundry/data-plane/Foundry/src/agents";
const patterns = "specification/ai-foundry/data-plane/Foundry/src/common/servicepatterns.tsp";
const modelRouter = "specification/ai-foundry/data-plane/Foundry/src/model-router";

function git(cwd, ...args) {
  return execFileSync(
    "git",
    ["-c", "user.name=Test", "-c", "user.email=test@example.com", ...args],
    {
      cwd,
      encoding: "utf8",
    },
  ).trim();
}

function write(root, file, content) {
  mkdirSync(dirname(join(root, file)), { recursive: true });
  writeFileSync(join(root, file), content);
}

function tspLocation(commit) {
  return `directory: ${project}\ncommit: ${commit}\nrepo: Azure/azure-rest-api-specs\nadditionalDirectories:\n  - ${agents}\n  - ${patterns}\n`;
}

// The tsp-client options block of a tspconfig.yaml, which `tsp-client init` copies into tsp-location.yaml.
function tspConfig(directories) {
  const list = directories.map((directory) => `      - ${directory}\n`).join("");
  return `options:\n  "@azure-tools/typespec-ts":\n    flavor: azure\n  "@azure-tools/typespec-client-generator-cli":\n    additionalDirectories:\n${list}imports:\n  - "@azure-tools/typespec-azure-core"\n`;
}

// A local stand-in for Azure/azure-rest-api-specs with a base and a target commit. With
// `addModelRouter`, the target commit adds a directory that only its tspconfig.yaml declares.
function setup(t, { addModelRouter = false } = {}) {
  const root = mkdtempSync(join(tmpdir(), "ai-projects-stage-spec-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const specs = join(root, "specs");
  mkdirSync(specs);
  git(specs, "init", "--quiet", "--initial-branch=main");
  git(specs, "config", "uploadpack.allowFilter", "true");
  git(specs, "config", "uploadpack.allowAnySHA1InWant", "true");
  write(specs, `${project}/tspconfig.yaml`, "options: {}\n");
  write(specs, `${agents}/main.tsp`, "// v1\n");
  write(specs, patterns, "// patterns\n");
  write(specs, "specification/other/ignored.tsp", "// other\n");
  git(specs, "add", ".");
  git(specs, "commit", "--quiet", "-m", "Base spec");
  const base = git(specs, "rev-parse", "HEAD");
  write(specs, `${agents}/main.tsp`, "// v2\n");
  if (addModelRouter) {
    write(specs, `${modelRouter}/routes.tsp`, "// model router\n");
    write(specs, `${project}/tspconfig.yaml`, tspConfig([agents, modelRouter]));
  }
  git(specs, "add", ".");
  git(specs, "commit", "--quiet", "-m", "Add agents v2", "-m", "Explains the agents change.");
  const target = git(specs, "rev-parse", "HEAD");
  const sdk = join(root, "sdk-repo");
  write(sdk, "sdk/ai/ai-projects/tsp-location.saved.yaml", tspLocation(base));
  return { root, specs, sdk, base, target, output: join(root, "ai-projects-regen-input") };
}

// Runs stage-spec-input.ps1 with `gh` replaced by a function that answers from `stub`.
function stage(ctx, stub) {
  const stubPath = join(ctx.root, "gh-stub.json");
  writeFileSync(stubPath, JSON.stringify(stub));
  const harness = join(ctx.root, "stage-harness.ps1");
  writeFileSync(
    harness,
    `
function global:gh {
  $stub = Get-Content $env:GH_STUB -Raw | ConvertFrom-Json
  $global:LASTEXITCODE = 0
  switch ($args[0]) {
    'pr' { if ($stub.pr) { $stub.pr | ConvertTo-Json -Depth 5 } else { $global:LASTEXITCODE = 1 } }
    'issue' { $stub.issues."$($args[2])" }
    'api' { $stub.baseContent }
  }
}
& $env:STAGE_SCRIPT -Repository Azure/azure-sdk-for-js -Branch copilot/regen -RepositoryRoot $env:SDK_ROOT \`
  -OutputDirectory $env:STAGE_OUTPUT -SpecRepositoryUrl $env:SPEC_URL -Attempts 1
exit $LASTEXITCODE
`,
  );
  return spawnSync("pwsh", ["-NoProfile", "-NonInteractive", "-File", harness], {
    encoding: "utf8",
    env: {
      ...process.env,
      GH_STUB: stubPath,
      STAGE_SCRIPT: stageScript,
      SDK_ROOT: ctx.sdk,
      STAGE_OUTPUT: ctx.output,
      SPEC_URL: pathToFileURL(ctx.specs).href,
    },
  });
}

function regenerationStub(ctx, commit) {
  return {
    pr: {
      number: 12,
      body: "Thanks for assigning this issue to me.",
      baseRefName: "feature/ai-projects/vnext",
      createdAt: new Date().toISOString(),
      closingIssuesReferences: [
        { number: 11, url: "https://github.com/Azure/azure-sdk-for-js/issues/11" },
      ],
    },
    issues: {
      11: `### TypeSpec commit\n\n${commit}\n\n### Base branch\n\nfeature/ai-projects/vnext\n`,
    },
    baseContent: Buffer.from(tspLocation(ctx.base)).toString("base64"),
  };
}

test("stages the issue's TypeSpec commit without upstream history", (t) => {
  const ctx = setup(t);
  const result = stage(ctx, regenerationStub(ctx, ctx.target));

  assert.equal(result.status, 0, result.stderr);
  const input = JSON.parse(readFileSync(join(ctx.output, "input.json"), "utf8"));
  assert.equal(input.commit, ctx.target);
  assert.equal(input.baseCommit, ctx.base);
  assert.equal(input.directory, project);
  assert.deepEqual(input.additionalDirectories, [agents, patterns]);
  assert.deepEqual(input.issues, [11]);
  const descriptions = readFileSync(join(ctx.output, "typespec-commit-descriptions.md"), "utf8");
  assert.match(descriptions, new RegExp(`commit ${ctx.target}\\nsubject: Add agents v2`));
  assert.doesNotMatch(descriptions, new RegExp(ctx.base));
  const spec = join(ctx.output, "spec");
  assert.equal(readFileSync(join(spec, agents, "main.tsp"), "utf8"), "// v2\n");
  assert.ok(existsSync(join(spec, project, "tspconfig.yaml")));
  assert.ok(existsSync(join(spec, patterns)));
  assert.ok(!existsSync(join(spec, "specification/other")));
  assert.equal(git(spec, "remote"), "");
  assert.notEqual(spawnSync("git", ["rev-parse", "--verify", "HEAD"], { cwd: spec }).status, 0);
});

test("ignores sessions that do not name a TypeSpec commit", (t) => {
  const ctx = setup(t);
  const stub = regenerationStub(ctx, ctx.target);
  stub.issues[11] = "Please fix the README typo.";
  const result = stage(ctx, stub);

  assert.equal(result.status, 0, result.stderr);
  assert.ok(!existsSync(ctx.output));
});

test("reports a TypeSpec directory missing at the commit in error.txt", (t) => {
  const ctx = setup(t);
  write(
    ctx.sdk,
    "sdk/ai/ai-projects/tsp-location.saved.yaml",
    tspLocation(ctx.base).replace(agents, `${agents}-missing`),
  );
  const result = stage(ctx, regenerationStub(ctx, ctx.target));

  assert.equal(result.status, 1);
  assert.match(
    readFileSync(join(ctx.output, "error.txt"), "utf8"),
    /agents-missing' does not exist/,
  );
  assert.ok(!existsSync(join(ctx.output, "input.json")));
});

test("stages directories that only the target tspconfig.yaml declares", (t) => {
  const ctx = setup(t, { addModelRouter: true });
  const result = stage(ctx, regenerationStub(ctx, ctx.target));

  assert.equal(result.status, 0, result.stderr);
  const input = JSON.parse(readFileSync(join(ctx.output, "input.json"), "utf8"));
  assert.deepEqual(input.additionalDirectories, [agents, patterns, modelRouter]);
  assert.equal(
    readFileSync(join(ctx.output, "spec", modelRouter, "routes.tsp"), "utf8"),
    "// model router\n",
  );
});

// Runs generate-client.ps1 -SpecInput in a scratch package with npm, npx, and node stubbed.
function generate(ctx, pinnedCommit) {
  const pkg = join(ctx.root, "work", "sdk", "ai", "ai-projects");
  write(
    join(ctx.root, "work"),
    "eng/common/tsp-client/node_modules/@azure-tools/typespec-client-generator-cli/package.json",
    "{}\n",
  );
  write(pkg, "tsp-location.yaml", tspLocation(pinnedCommit));
  git(join(ctx.root, "work"), "init", "--quiet");
  const log = join(ctx.root, "calls.log");
  const harness = join(ctx.root, "generate-harness.ps1");
  writeFileSync(
    harness,
    `
$PSStyle.OutputRendering = 'PlainText'
function global:Invoke-Stub([string]$Command) {
  Add-Content -LiteralPath $env:STUB_LOG -Value $Command
  $global:LASTEXITCODE = 0
}
function global:npm {
  Invoke-Stub "npm $args"
  # Like tsp-client sync, copy the staged project, which holds the target tspconfig.yaml.
  if ("$args" -match 'tsp-client sync') {
    $project = Join-Path 'TempTypeSpecFiles' (Split-Path $env:SPEC_PROJECT -Leaf)
    New-Item -ItemType Directory -Force $project | Out-Null
    Copy-Item -LiteralPath (Join-Path $env:STAGE_OUTPUT "spec/$env:SPEC_PROJECT/tspconfig.yaml") -Destination $project
  }
}
function global:npx { Invoke-Stub "npx $args" }
function global:node { Invoke-Stub "node $args" }
& $env:GENERATE_SCRIPT -SpecInput $env:STAGE_OUTPUT
`,
  );
  const result = spawnSync("pwsh", ["-NoProfile", "-NonInteractive", "-File", harness], {
    cwd: pkg,
    encoding: "utf8",
    env: {
      ...process.env,
      STUB_LOG: log,
      GENERATE_SCRIPT: generateScript,
      STAGE_OUTPUT: ctx.output,
      SPEC_PROJECT: project,
    },
  });
  const calls = existsSync(log) ? readFileSync(log, "utf8").trim().split(/\r?\n/) : [];
  return {
    ...result,
    calls,
    sync: calls.find((call) => call.includes("tsp-client sync")),
    location: readFileSync(join(pkg, "tsp-location.yaml"), "utf8"),
  };
}

test("generate-client syncs from the staged input instead of cloning", (t) => {
  const ctx = setup(t);
  assert.equal(stage(ctx, regenerationStub(ctx, ctx.target)).status, 0);
  const result = generate(ctx, ctx.target);

  assert.equal(result.status, 0, result.stderr);
  const expected = join(ctx.output, "spec", project).replaceAll("\\", "/");
  assert.match(result.sync.replaceAll("\\", "/"), new RegExp(`--local-spec-repo ${expected}$`));
});

test("generate-client rejects staged input for a different commit", (t) => {
  const ctx = setup(t);
  assert.equal(stage(ctx, regenerationStub(ctx, ctx.target)).status, 0);
  const result = generate(ctx, ctx.base);

  assert.notEqual(result.status, 0);
  // Compare without the error view's colors, line wrapping, and gutters.
  const message = (result.stderr + result.stdout).replace(/\x1b\[[0-9;]*m|[\s|]/g, "");
  assert.ok(message.includes(`at${ctx.target},buttsp-location.yamlpins${project}at${ctx.base}`));
  assert.equal(result.sync, undefined);
});

test("generate-client adds directories that the target tspconfig.yaml declares, then syncs again", (t) => {
  const ctx = setup(t, { addModelRouter: true });
  assert.equal(stage(ctx, regenerationStub(ctx, ctx.target)).status, 0);
  const result = generate(ctx, ctx.target);

  assert.equal(result.status, 0, result.stderr);
  assert.ok(result.location.endsWith(`  - ${patterns}\n  - ${modelRouter}\n`), result.location);
  const tspClient = result.calls
    .map((call) => call.match(/tsp-client (sync|generate)\b/)?.[1])
    .filter(Boolean);
  assert.deepEqual(tspClient, ["sync", "sync", "generate"]);
});

test("generate-client stops when the staged input lacks a directory the target tspconfig.yaml declares", (t) => {
  const ctx = setup(t, { addModelRouter: true });
  assert.equal(stage(ctx, regenerationStub(ctx, ctx.target)).status, 0);
  // A snapshot from a staging script that copied only the tsp-location directories.
  rmSync(join(ctx.output, "spec", modelRouter), { recursive: true });
  const result = generate(ctx, ctx.target);

  assert.notEqual(result.status, 0);
  const message = (result.stderr + result.stdout).replace(/\x1b\[[0-9;]*m|[\s|]/g, "");
  assert.ok(message.includes(`lacks${modelRouter},whichthetargettspconfig.yamldeclares`), message);
  assert.equal(result.calls.filter((call) => call.includes("tsp-client")).length, 1);
  assert.doesNotMatch(result.location, /model-router/);
});
