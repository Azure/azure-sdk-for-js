// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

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

// A local stand-in for Azure/azure-rest-api-specs with a base and a target commit.
function setup(t) {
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
  write(specs, "specification/other/ignored.tsp", "// other v2\n");
  git(specs, "commit", "--quiet", "-am", "Add agents v2", "-m", "Explains the agents change.");
  const target = git(specs, "rev-parse", "HEAD");
  const sdk = join(root, "sdk-repo");
  write(sdk, "sdk/ai/ai-projects/tsp-location.saved.yaml", tspLocation(base));
  return { root, specs, sdk, base, target, output: join(root, "ai-projects-regen-input") };
}

// Runs stage-spec-input.ps1 with `gh` replaced by a function that answers from `stub`.
// With `failDiff`, `git diff` fails while every other git command runs normally.
function stage(ctx, stub, { failDiff = false } = {}) {
  const stubPath = join(ctx.root, "gh-stub.json");
  writeFileSync(stubPath, JSON.stringify(stub));
  const harness = join(ctx.root, "stage-harness.ps1");
  const gitStub = `
$realGit = (Get-Command git -CommandType Application | Select-Object -First 1).Source
function global:git {
  if ($args -contains 'diff') { $global:LASTEXITCODE = 128; return }
  & $realGit @args
}
`;
  writeFileSync(
    harness,
    `${failDiff ? gitStub : ""}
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
  const diff = readFileSync(join(ctx.output, "typespec.diff"), "utf8");
  assert.match(diff, new RegExp(`^diff --git a/${agents}/main\\.tsp b/${agents}/main\\.tsp$`, "m"));
  assert.match(diff, /^-\/\/ v1\n\+\/\/ v2$/m);
  assert.equal(diff.match(/^diff --git /gm).length, 1);
  const spec = join(ctx.output, "spec");
  assert.equal(readFileSync(join(spec, agents, "main.tsp"), "utf8"), "// v2\n");
  assert.ok(existsSync(join(spec, project, "tspconfig.yaml")));
  assert.ok(existsSync(join(spec, patterns)));
  assert.ok(!existsSync(join(spec, "specification/other")));
  assert.equal(git(spec, "remote"), "");
  assert.notEqual(spawnSync("git", ["rev-parse", "--verify", "HEAD"], { cwd: spec }).status, 0);
});

test("stages the input without a diff when the TypeSpec diff cannot be produced", (t) => {
  const ctx = setup(t);
  const result = stage(ctx, regenerationStub(ctx, ctx.target), { failDiff: true });

  assert.equal(result.status, 0, result.stderr);
  assert.match(`${result.stdout}${result.stderr}`, /Could not stage the TypeSpec diff/);
  assert.equal(JSON.parse(readFileSync(join(ctx.output, "input.json"), "utf8")).commit, ctx.target);
  assert.ok(existsSync(join(ctx.output, "spec", agents, "main.tsp")));
  assert.ok(!existsSync(join(ctx.output, "typespec.diff")));
  assert.ok(!existsSync(join(ctx.output, "error.txt")));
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
function global:npm { Invoke-Stub "npm $args" }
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
    },
  });
  const calls = existsSync(log) ? readFileSync(log, "utf8").trim().split(/\r?\n/) : [];
  return { ...result, sync: calls.find((call) => call.includes("tsp-client sync")) };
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
