// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

// Reports the TypeSpec changes in an incoming spec update that have historically
// needed hand-maintained customization in @azure/ai-projects. It reads TypeSpec
// only: it never inspects or edits `src/` or `generated/`.
//
// Usage (from sdk/ai/ai-projects):
//   node .github/skills/author-customizations/scripts/detect-customization-signals.mjs \
//     --spec-repo <clone of Azure/azure-rest-api-specs> --from <sha> --to <sha>
//   node .github/skills/author-customizations/scripts/detect-customization-signals.mjs \
//     --diff <unified diff of .tsp files> [--spec-dir <TypeSpec sources at the target commit>]
//
// Options:
//   --out <file>            Write the Markdown worklist here (default: temp/customization-signals.md).
//   --json <file>           Also write the signals as JSON.
//   --stdout                Print the Markdown worklist instead of writing --out.
//   --tsp-location <file>   TypeSpec input list (default: the package's tsp-location.saved.yaml).
//   --root <path>           Spec directory to compare (default: the Foundry data-plane project).
//   --all-files             Do not limit signals to the directories named by --tsp-location.

import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { outlineTypeSpec } from "./typespec-outline.mjs";

const scriptPath = fileURLToPath(import.meta.url);
const packageRoot = path.resolve(path.dirname(scriptPath), "../../../..");
const defaultRoot = "specification/ai-foundry/data-plane/Foundry";

/** Customization families, in worklist order. Each has a recipe under references/. */
export const families = {
  "spec-input": "TypeSpec inputs",
  "client-wiring": "Operation groups and client wiring",
  "preview-header": "Preview opt-in headers",
  paging: "List operations and paging",
  "lro-poller": "Long-running operations",
  naming: "Names and positional parameters",
  "compat-alias": "Removed or renamed declarations",
  "model-shape": "Model shape",
  "stream-binary": "Streaming, binary, and multipart bodies",
  "realtime-live": "Realtime and Live WebSocket clients",
  "changed-contract": "Other changed operations",
};

const squash = (value) => value.replace(/\s+/g, " ").trim();
const unquote = (value) => value?.replace(/^"|"$/g, "");
const tail = (value) => value.split(".").at(-1);
const lowerFirst = (value) => value.charAt(0).toLowerCase() + value.slice(1);
/** The emitter's JavaScript spelling of a TypeSpec or client name. */
const camel = (value) =>
  lowerFirst(value.replace(/_+([A-Za-z0-9])/g, (_, next) => next.toUpperCase()));
const code = (value) => `\`${value}\``;
const list = (values, limit = 12) => {
  const unique = [...new Set(values)];
  return unique.length > limit
    ? `${unique.slice(0, limit).join(", ")}, and ${unique.length - limit} more`
    : unique.join(", ");
};

// ---------------------------------------------------------------------------
// Inputs
// ---------------------------------------------------------------------------

/** Read `directory` and `additionalDirectories` from a tsp-location file. */
export function readTspLocation(content) {
  const entries = [];
  let inList = false;
  for (const line of content.split(/\r?\n/)) {
    let match;
    if ((match = line.match(/^directory:\s*(\S+)\s*$/))) {
      entries.push(unquote(match[1]));
      inList = false;
    } else if (/^additionalDirectories:\s*$/.test(line)) {
      inList = true;
    } else if (inList && (match = line.match(/^\s+-\s*(\S+)\s*$/))) {
      entries.push(unquote(match[1]));
    } else if (/^\S/.test(line)) {
      inList = false;
    }
  }
  return entries.map((entry) => entry.replace(/\/+$/, ""));
}

/**
 * In a blobless partial clone, fetch the blobs that are not yet local in one request. Without
 * this, reading them costs one lazy fetch per file.
 */
function fetchMissingBlobs(repo, shas) {
  const run = (args, options) =>
    execFileSync("git", ["-C", repo, ...args], { maxBuffer: 1 << 30, ...options });
  try {
    const remote = run(["config", "--get-regexp", "^remote\\..*\\.promisor$"])
      .toString("utf8")
      .match(/^remote\.(.+)\.promisor true$/m)?.[1];
    if (!remote) return;
    const missing = run(["cat-file", "--batch-check"], {
      input: shas.join("\n") + "\n",
      env: { ...process.env, GIT_NO_LAZY_FETCH: "1" },
    })
      .toString("utf8")
      .split("\n")
      .filter((line) => line.endsWith(" missing"))
      .map((line) => line.split(" ")[0]);
    if (!missing.length) return;
    run(
      [
        "-c",
        "fetch.negotiationAlgorithm=noop",
        "fetch",
        remote,
        "--no-tags",
        "--no-write-fetch-head",
        "--recurse-submodules=no",
        "--filter=blob:none",
        "--stdin",
      ],
      { input: missing.join("\n") + "\n", stdio: ["pipe", "ignore", "ignore"] },
    );
  } catch {
    // Not a partial clone, or the batched fetch failed: reading the blobs fetches them lazily.
  }
}

/** Read every `.tsp` file under `root` at `ref` with one `cat-file` process. */
function readSpecTree(repo, ref, root) {
  const run = (args, options) =>
    execFileSync("git", ["-C", repo, ...args], { maxBuffer: 1 << 30, ...options });
  const entries = run(["ls-tree", "-r", ref, "--", root])
    .toString("utf8")
    .split("\n")
    .filter(Boolean)
    .map((line) => {
      const [meta, file] = line.split("\t");
      return { sha: meta.split(" ")[2], file };
    })
    .filter((entry) => entry.file.endsWith(".tsp"));
  const files = new Map();
  if (!entries.length) return files;
  fetchMissingBlobs(
    repo,
    entries.map((entry) => entry.sha),
  );
  const output = run(["cat-file", "--batch"], {
    input: entries.map((entry) => entry.sha).join("\n") + "\n",
  });
  let position = 0;
  for (const entry of entries) {
    const newline = output.indexOf(10, position);
    const size = Number(output.subarray(position, newline).toString().split(" ")[2]);
    files.set(entry.file, output.subarray(newline + 1, newline + 1 + size).toString("utf8"));
    position = newline + 1 + size + 1;
  }
  return files;
}

function readSpecDirectory(directory) {
  const files = new Map();
  const walk = (current) => {
    for (const entry of readdirSync(current, { withFileTypes: true })) {
      const full = path.join(current, entry.name);
      if (entry.isDirectory()) {
        if (entry.name !== ".git" && entry.name !== "node_modules") walk(full);
      } else if (entry.name.endsWith(".tsp")) {
        files.set(
          path.relative(directory, full).split(path.sep).join("/"),
          readFileSync(full, "utf8"),
        );
      }
    }
  };
  walk(directory);
  return files;
}

/**
 * Split a unified diff of `.tsp` files into per-file hunks, each with its old and new lines.
 * Renames are read as given; `git diff --no-renames` avoids them.
 */
export function parseUnifiedDiff(diff) {
  const files = [];
  let file;
  let hunk;
  const lines = diff.replace(/^\uFEFF/, "").split(/\r?\n/);
  if (lines.at(-1) === "") lines.pop();
  for (const line of lines) {
    if (line.startsWith("diff --git ")) {
      const paths = line.match(/^diff --git a\/(.+) b\/(.+)$/);
      file = { oldPath: paths?.[1], newPath: paths?.[2], hunks: [] };
      files.push(file);
      hunk = undefined;
    } else if (!file) {
      continue;
    } else if (!hunk && line.startsWith("new file mode")) {
      file.oldPath = undefined;
    } else if (!hunk && line.startsWith("deleted file mode")) {
      file.newPath = undefined;
    } else if (!hunk && line.startsWith("--- ")) {
      file.oldPath = line === "--- /dev/null" ? undefined : line.slice(4).replace(/^a\//, "");
    } else if (!hunk && line.startsWith("+++ ")) {
      file.newPath = line === "+++ /dev/null" ? undefined : line.slice(4).replace(/^b\//, "");
    } else if (line.startsWith("@@")) {
      const match = line.match(/^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@ ?(.*)$/);
      if (!match) continue;
      hunk = {
        oldStart: Number(match[1]),
        oldCount: Number(match[2] ?? 1),
        newStart: Number(match[3]),
        newCount: Number(match[4] ?? 1),
        context: match[5],
        old: [],
        new: [],
      };
      file.hunks.push(hunk);
    } else if (hunk) {
      if (line.startsWith("+")) hunk.new.push(line.slice(1));
      else if (line.startsWith("-")) hunk.old.push(line.slice(1));
      else if (line.startsWith(" ") || line === "") {
        hunk.old.push(line.slice(1));
        hunk.new.push(line.slice(1));
      }
    }
  }
  return files.filter((entry) => (entry.newPath ?? entry.oldPath)?.endsWith(".tsp"));
}

/** Rebuild a file's previous text from its current text and the hunks that produced it. */
function reverseApply(current, file) {
  const lines = current.split(/\r?\n/);
  for (const hunk of [...file.hunks].reverse()) {
    const start = hunk.newCount === 0 ? hunk.newStart : hunk.newStart - 1;
    const present = lines.slice(start, start + hunk.newCount);
    if (
      present.length !== hunk.new.length ||
      present.some((line, index) => line !== hunk.new[index])
    ) {
      throw new Error(
        `${file.newPath} does not match the diff at line ${hunk.newStart}; --spec-dir must hold the diff's target commit.`,
      );
    }
    lines.splice(start, hunk.newCount, ...hunk.old);
  }
  return lines.join("\n");
}

/** The declaration a hunk starts inside, when its first line is indented and git named one. */
function hunkContainer(hunk) {
  const first = [...hunk.old, ...hunk.new].find((line) => line.trim());
  const match = hunk.context.match(
    /^(model|interface|union|enum|namespace)\s+([A-Za-z_$][\w$.]*)\s*(<)?.*\{\s*$/,
  );
  return first && /^\s/.test(first) && match
    ? { kind: match[1], name: match[2], generic: Boolean(match[3]) }
    : undefined;
}

// ---------------------------------------------------------------------------
// Worlds: everything outlined on one side of the comparison
// ---------------------------------------------------------------------------

const versionRemoved = (decorators) => decorators.some((decorator) => decorator.name === "removed");
const declarationKey = (declaration) =>
  declaration.kind === "interface"
    ? `interface ${declaration.namespace}.${declaration.name}`
    : `${declaration.kind} ${declaration.name}`;

function emptyWorld() {
  return {
    operations: new Map(),
    allOperations: new Map(),
    hidden: new Map(),
    templates: new Map(),
    versionRemoved: new Set(),
    declarations: new Map(),
    augments: [],
    imports: [],
    files: new Set(),
  };
}

const serviceNamespace = /^Azure\.AI\.Projects(\.|$)/;

/** Anything marked `@removed` is not part of the emitted `v1` client. */
function addOperation(world, operation, file) {
  const key = `${operation.container}.${operation.name}`;
  if (!world.allOperations.has(key)) world.allOperations.set(key, { ...operation, file });
  if (versionRemoved(operation.decorators) || versionRemoved(operation.containerDecorators)) {
    world.hidden.set(key, "marked `@removed`");
  } else if (!world.operations.has(key)) {
    world.operations.set(key, world.allOperations.get(key));
  }
}

/**
 * Add one outlined file. Operations outside the service namespace (the upstream OpenAI routes)
 * are never emitted, and operation templates are emitted only where they are used.
 */
function addOutline(world, file, outline) {
  world.files.add(file);
  for (const operation of outline.operations) {
    if (operation.namespace && !serviceNamespace.test(operation.namespace)) continue;
    if (operation.generic) {
      const key = `${operation.container}.${operation.name}`;
      if (!world.templates.has(key)) world.templates.set(key, { ...operation, file });
      continue;
    }
    addOperation(world, operation, file);
  }
  for (const declaration of outline.declarations) {
    if (versionRemoved(declaration.decorators)) {
      world.versionRemoved.add(declaration.name);
      continue;
    }
    for (const member of declaration.members) {
      if (versionRemoved(member.decorators))
        world.versionRemoved.add(`${declaration.name}.${member.name}`);
    }
    const members = declaration.members.filter((member) => !versionRemoved(member.decorators));
    const key = declarationKey(declaration);
    const existing = world.declarations.get(key);
    if (existing) existing.members.push(...members);
    else world.declarations.set(key, { ...declaration, members, file });
  }
  for (const augment of outline.augments) world.augments.push({ ...augment, file });
  for (const entry of outline.imports) world.imports.push({ ...entry, file });
}

/**
 * Resolve what operations take from templates, as the compiler does: an interface gets the
 * operations of the interface templates it extends, and an operation without an HTTP verb of its
 * own gets the verb of the template it instantiates.
 */
function resolveTemplates(world) {
  for (const declaration of world.declarations.values()) {
    if (declaration.kind !== "interface" || declaration.generic) continue;
    for (const base of declaration.extends ?? []) {
      for (const template of world.templates.values()) {
        if (!template.inInterface || template.container !== base) continue;
        if (world.allOperations.has(`${declaration.name}.${template.name}`)) continue;
        const inherited = {
          ...template,
          generic: false,
          container: declaration.name,
          namespace: declaration.namespace,
          containerDecorators: declaration.decorators,
          line: declaration.line,
        };
        addOperation(world, inherited, declaration.file);
      }
    }
  }
  const templates = new Map(
    [...world.templates.values()]
      .filter((template) => !template.inInterface)
      .map((template) => [template.name, template]),
  );
  const verbOf = (operation, depth = 0) =>
    operation?.verb ??
    (operation?.template && depth < 4
      ? verbOf(templates.get(tail(operation.template)), depth + 1)
      : undefined);
  for (const operation of world.allOperations.values()) operation.verb = verbOf(operation);
  return world;
}

function worldFromOutlines(outlines, include = () => true) {
  const world = emptyWorld();
  for (const [file, outline] of outlines) if (include(file)) addOutline(world, file, outline);
  return resolveTemplates(world);
}

const outlineAll = (files) =>
  new Map([...files].map(([file, text]) => [file, outlineTypeSpec(text)]));

/**
 * Files the entry point imports, directly or transitively. Only these reach the emitted client.
 * `missing` maps each imported file that is not among the sources to the file that imports it.
 */
function reachableFrom(outlines, entry) {
  const files = new Set();
  const missing = new Map();
  const pending = [[entry, entry]];
  while (pending.length) {
    const [file, importer] = pending.pop();
    if (files.has(file)) continue;
    if (!outlines.has(file)) {
      if (!missing.has(file)) missing.set(file, importer);
      continue;
    }
    files.add(file);
    for (const entry of outlines.get(file).imports) {
      if (!entry.path.startsWith(".")) continue;
      const target = path.posix.normalize(path.posix.join(path.posix.dirname(file), entry.path));
      pending.push([target.endsWith(".tsp") ? target : `${target}/main.tsp`, file]);
    }
  }
  return { files, missing };
}

function byName(world) {
  const names = new Map();
  for (const declaration of world.declarations.values()) {
    if (!names.has(declaration.name)) names.set(declaration.name, declaration);
  }
  return names;
}

/** Whether an optional language scope on an augment decorator includes JavaScript. */
export function appliesToJavaScript(scope) {
  if (scope === undefined) return true;
  const value = unquote(scope).trim();
  const languages = value
    .replace(/^!\s*\(?|\)$/g, "")
    .split(",")
    .map((language) => language.trim().replace(/^!/, ""));
  return value.startsWith("!")
    ? !languages.includes("javascript")
    : languages.includes("javascript");
}

const operationKey = (target) => target.split(".").slice(-2).join(".");
const clientPath = (qualified) =>
  qualified
    .replace(/^Azure\.AI\.Projects\.?/, "")
    .split(".")
    .filter(Boolean)
    .map(lowerFirst)
    .join(".");

/**
 * Where each operation lands in the JavaScript client: its group path (for example
 * `beta.voiceAgents.telephony`), its method name, and whether it is emitted at all.
 * `resolve` says whether an operation exists on this side and supplies its outline when known.
 * `@@access` does not hide an operation: the JavaScript emitter generates internal operations too.
 */
function clientView(world, keys, resolve) {
  const location = new Map();
  const method = new Map();
  const excluded = new Map();
  // A language-scoped augment outranks an unscoped one, whatever their order in the file.
  const outranks = (map, key, scope) => scope !== undefined || !map.get(key)?.scoped;
  for (const augment of world.augments) {
    const [target, value, scope] = augment.args;
    if (!target || !keys.has(operationKey(target))) continue;
    const key = operationKey(target);
    const scoped = scope !== undefined;
    if (augment.name === "clientLocation" && appliesToJavaScript(scope)) {
      if (outranks(location, key, scope)) {
        location.set(key, { path: clientPath(qualifiedDestination(augment)), augment, scoped });
      }
    } else if (augment.name === "clientName" && appliesToJavaScript(scope)) {
      if (outranks(method, key, scope)) method.set(key, { name: unquote(value), augment, scoped });
    } else if (augment.name === "scope" && !appliesToJavaScript(value)) {
      excluded.set(key, { reason: "excluded from JavaScript by `@@scope`", augment });
    }
  }
  const view = new Map();
  for (const key of keys) {
    const { operation, present } = resolve(key);
    const hidden = world.hidden.get(key) ?? excluded.get(key)?.reason;
    const named = method.get(key);
    view.set(key, {
      key,
      operation,
      present,
      emitted: present && !hidden,
      hidden,
      path:
        location.get(key)?.path ??
        (operation ? clientPath(`${operation.namespace}.${operation.container}`) : undefined),
      method: camel(named?.name ?? tail(key)),
      pinned: named ? `${named.name} ${named.augment.args[2] ?? ""}`.trim() : undefined,
      at: operation
        ? { file: operation.file, line: operation.line }
        : where(location.get(key)?.augment ?? named?.augment ?? excluded.get(key)?.augment),
    });
  }
  return view;
}

function qualifiedDestination(augment) {
  const destination = unquote(augment.args[1]);
  return /^Azure\./.test(destination) || !augment.namespace
    ? destination
    : `${augment.namespace}.${destination}`;
}

// ---------------------------------------------------------------------------
// Operation traits
// ---------------------------------------------------------------------------

const previewRank = { none: 0, unknown: 1, conditional: 2, required: 3 };

/** Text of the aliases and models an operation names, two levels deep. */
function referenced(operation, names) {
  const seen = new Set();
  const parts = [];
  let frontier = [operation.plain];
  for (let depth = 0; depth < 2; depth++) {
    const next = [];
    for (const current of frontier) {
      for (const [word] of current.matchAll(/\b[A-Z][A-Za-z0-9_]*\b/g)) {
        if (seen.has(word)) continue;
        seen.add(word);
        const declaration = names.get(word);
        if (!declaration || declaration.kind === "interface") continue;
        const text =
          declaration.value ??
          `${declaration.head} ${declaration.members
            .map(
              (member) =>
                `${member.decorators.map((item) => `@${item.name}(${item.args})`).join(" ")} ${member.name}: ${member.type}`,
            )
            .join("; ")}`;
        parts.push(text);
        next.push(text);
      }
    }
    frontier = next;
  }
  return parts.join(" ");
}

function previewOf(operation, context) {
  let mode = "none";
  const keys = new Set();
  const note = (candidate) => {
    if (previewRank[candidate] > previewRank[mode]) mode = candidate;
  };
  const text = operation.code;
  if (/RequiredPreviewOperation<|WithRequiredFoundryPreviewHeader</.test(text)) note("required");
  if (
    /(?<!Required)PreviewOperation<|OperationWithPreview<|WithConditionalFoundryPreviewHeader<|\b\w+JobPreview</.test(
      text,
    )
  ) {
    note("conditional");
  }
  for (const [, alias] of text.matchAll(/\b(\w+PreviewHeader)\b/g)) {
    if (/^With(Required|Conditional)Foundry/.test(alias)) continue;
    const value = context.names.get(alias)?.value ?? "";
    const match = value.match(/With(Required|Conditional)FoundryPreviewHeader<\s*([\w.|\s]+?)\s*>/);
    if (!match) {
      note("unknown");
      continue;
    }
    note(match[1].toLowerCase());
    for (const [, key] of match[2].matchAll(/OptInKeys\.(\w+)/g)) keys.add(key);
  }
  for (const decorator of operation.decorators) {
    if (decorator.name !== "extension" || !decorator.args.includes("x-ms-foundry-meta")) continue;
    const reference = decorator.args.split(",").at(-1).trim();
    const value = `${decorator.args} ${context.names.get(reference)?.value ?? ""}`;
    if (/required_previews/.test(value)) note("required");
    else if (/conditional_previews/.test(value)) note("conditional");
    for (const [, key] of value.matchAll(/OptInKeys\.(\w+)/g)) keys.add(key);
  }
  for (const [, key] of text.matchAll(/OptInKeys\.(\w+)/g)) keys.add(key);
  return { mode, features: [...keys].map((key) => context.optInKeys.get(key) ?? key).sort() };
}

/** Top-level generic arguments of the template an operation instantiates. */
function templateArguments(operation) {
  const start = operation.code.search(/\bis\s+[\w.]+</);
  if (start === -1) return [];
  const open = operation.code.indexOf("<", start);
  const parts = [];
  let depth = 0;
  let from = open + 1;
  for (let index = open; index < operation.code.length; index++) {
    const character = operation.code[index];
    if ("<({[".includes(character)) depth++;
    else if (">)}]".includes(character) && --depth === 0) {
      parts.push(operation.code.slice(from, index));
      break;
    } else if (character === "," && depth === 1) {
      parts.push(operation.code.slice(from, index));
      from = index + 1;
    }
  }
  return parts.map((part) => part.trim());
}

/** The parameters of an operation that declares its own signature. */
function signatureParameters(operation) {
  const name = operation.name.replace(/\$/g, "\\$");
  const start = operation.code.search(new RegExp(`(?<![\\w$])${name}\\s*\\(`));
  if (start === -1) return "";
  const open = operation.code.indexOf("(", start);
  let depth = 0;
  for (let index = open; index < operation.code.length; index++) {
    if (operation.code[index] === "(") depth++;
    else if (operation.code[index] === ")" && --depth === 0)
      return operation.code.slice(open + 1, index);
  }
  return operation.code.slice(open + 1);
}

/** Whether a template argument names a response rather than request parameters. */
function responseLike(argument, context) {
  return argument
    .split("|")
    .map((part) => part.trim())
    .filter(Boolean)
    .every((part) => {
      const name = part.match(/^[\w.]+/)?.[0] ?? "";
      if (
        /(Response|Result|Page)$/.test(tail(name)) ||
        /^(TypeSpec\.Http|Azure\.Core\.Foundations)\./.test(name)
      )
        return true;
      return /@statusCode|\bResponse</.test(context.names.get(tail(name))?.value ?? "");
    });
}

/**
 * A `@body` or `@bodyRoot` property. The decorator can carry a library qualifier
 * (`@Http.bodyRoot`), and other decorators can stand between it and the property name, which is
 * capture 1.
 */
const bodyProperty = String.raw`@(?:[\w.]+\.)?body(?:Root)?(?:\s+@[\w.]+(?:\((?:[^()]|\([^()]*\))*\))?)*\s+(\w+)\s*\??:\s*`;
const bodyNames = new RegExp(bodyProperty, "g");
const bodyModels = new RegExp(`${bodyProperty}([A-Z][\\w.]*)`, "g");
const bodyOfJob = new RegExp(`${bodyProperty}TJob\\b`);
const bodyOfBytes = new RegExp(`${bodyProperty}bytes\\b`);
const bodyUntyped = new RegExp(`${bodyProperty}(?:unknown|Record<unknown>)`);

/** The body a job template supplies when an operation does not pass its own parameters. */
function defaultJobRequest(template, model, context) {
  const sources = [
    [...context.templates.values()].find((item) => item.name === template)?.code ?? "",
    context.names.get("JobCreateParameters")?.value ?? "",
  ];
  const body = sources.join(" ").match(bodyOfJob)?.[1] ?? "job";
  return `@body ${body}: ${model}`;
}

/**
 * The request side of an operation: its signature parameters, or the template arguments that
 * come before the response, followed by the aliases they name. Foundry operation templates take
 * their parameters before their response.
 */
function requestText(operation, context) {
  let parts;
  if (!operation.template) {
    parts = [signatureParameters(operation)];
  } else {
    const template = tail(operation.template);
    const args = templateArguments(operation);
    const job = /^(post|put)Job(Preview)?$/.exec(template);
    if (job) {
      const model = job[2] ? 1 : 0;
      parts = args[model + 1]
        ? [args[model + 1]]
        : args[model]
          ? [defaultJobRequest(template, args[model], context)]
          : [];
    } else {
      const inline = args.findIndex((argument) => argument.startsWith("{"));
      parts =
        inline === -1
          ? args.filter((argument) => !responseLike(argument, context))
          : args.slice(0, inline + 1);
    }
  }
  const text = parts.join(" ");
  const expanded = [text];
  for (const [word] of text.matchAll(/\b[A-Z][A-Za-z0-9_]*\b/g)) {
    const declaration = context.names.get(word);
    if (declaration?.kind === "alias") expanded.push(declaration.value ?? "");
  }
  return expanded.join(" ");
}

/**
 * Request body models that require properties only the service can set. The emitter does not
 * split models by visibility, so callers could not construct such a body without a customization.
 */
function readOnlyBody(operation, context, request) {
  if (["get", "delete", "head"].includes(operation.verb)) return "";
  const models = new Set();
  for (const [, , name] of request.matchAll(bodyModels)) models.add(tail(name));
  const found = [];
  for (const name of models) {
    const declaration = context.names.get(name);
    if (declaration?.kind !== "model") continue;
    const required = declaration.members.filter(
      (member) =>
        !member.optional &&
        !member.spread &&
        member.decorators.some(
          (decorator) =>
            decorator.name === "visibility" && /^\s*Lifecycle\.Read\s*$/.test(decorator.args),
        ),
    );
    if (required.length)
      found.push(`${name} (${required.map((member) => member.name).join(", ")})`);
  }
  return found.sort().join("; ");
}

function traitsOf(operation, context) {
  const template = tail(operation.template ?? "");
  const has = (name) => operation.decorators.some((decorator) => decorator.name === name);
  const deep = `${operation.plain} ${referenced(operation, context.names)}`;
  const request = requestText(operation, context);
  const isList = has("list") || /^listJobs|PagedOperation$|ResourceList$/.test(template);
  const cursor =
    /AgentsPagedResult<|\bhas_more\b|\blast_id\b/.test(deep) ||
    /^listJobs|PagedOperation$/.test(template);
  const nextLink =
    /Azure\.Core\.Page<|PagedResultWithNextLink<|CustomPage<|@nextLink|\bnext_link\b|\bnextLink\b/.test(
      deep,
    ) || /ResourceList$/.test(template);
  const preview = previewOf(operation, context);
  return {
    preview:
      preview.mode === "none"
        ? "none"
        : `${preview.mode}${preview.features.length ? ` ${preview.features.join(", ")}` : ""}`,
    paging: !isList ? "none" : cursor ? "cursor" : nextLink ? "next-link" : "unknown",
    // Only `@pollingOperation` makes the emitter return a poller; a job template alone returns the job.
    poller: has("pollingOperation"),
    readOnlyBody: readOnlyBody(operation, context, request),
    sse: /text\/event-stream/.test(deep) || /StreamingOperation$/.test(template),
    binary:
      /application\/(octet-stream|zip)/.test(deep) ||
      bodyOfBytes.test(deep) ||
      // A response that is `bytes` itself, as a template argument or a declared return type.
      templateArguments(operation).some((argument) => /^bytes\b/.test(argument)) ||
      /\)\s*:\s*bytes\b/.test(operation.code),
    multipart: /multipart\/form-data|HttpPart</.test(deep),
    untyped: bodyUntyped.test(`${operation.code} ${request}`),
    bodyParameters: [...request.matchAll(bodyNames)].map((match) => camel(match[1])),
    pathParameters: [...(operation.route ?? "").matchAll(/\{(\w+)\}/g)].map((match) =>
      camel(match[1]),
    ),
  };
}

function contextOf(world) {
  const names = byName(world);
  const optInKeys = new Map();
  for (const declaration of world.declarations.values()) {
    if (declaration.kind !== "union" || !/OptInKeys$/.test(declaration.name)) continue;
    for (const member of declaration.members) optInKeys.set(member.name, unquote(member.type));
  }
  return { names, optInKeys, templates: world.templates };
}

// ---------------------------------------------------------------------------
// Signals
// ---------------------------------------------------------------------------

const realtimeNames =
  /VoiceAgent(Live)?(Client|Server)Event|VoiceAgent(Live)?WebSocket|Realtime(Server|Client)Event/;
const where = (item) => ({ file: item?.file ?? "", line: item?.line ?? 0 });
const routeShape = (route) => (route ?? "").replace(/\{\w+\}/g, "{}");
const routeText = (operation) =>
  operation?.route
    ? ` (${`${(operation.verb ?? "").toUpperCase()} ${operation.route}`.trim()})`
    : "";

/** Collects signals; entries that share a family, kind, and key are merged into one line. */
function createCollector() {
  const buckets = new Map();
  return {
    add({ family, kind, key = "", item, at, summary }) {
      const id = `${family}|${kind}|${key}`;
      if (!buckets.has(id)) buckets.set(id, { family, kind, items: [], at, summary });
      const bucket = buckets.get(id);
      if (item !== undefined && !bucket.items.includes(item)) bucket.items.push(item);
    },
    signals() {
      const order = Object.keys(families);
      return [...buckets.values()]
        .map(({ summary, ...bucket }) => ({ ...bucket, summary: summary(bucket.items) }))
        .sort((left, right) => order.indexOf(left.family) - order.indexOf(right.family));
    },
  };
}

function operationSignals(oldWorld, newWorld, { complete, oldContext, newContext }, collector) {
  const worlds = [oldWorld, newWorld];
  const keys = new Set(
    worlds.flatMap((world) => [...world.operations.keys(), ...world.hidden.keys()]),
  );
  for (const world of worlds) {
    for (const augment of world.augments) {
      if (augment.name === "clientLocation" && augment.args[0])
        keys.add(operationKey(augment.args[0]));
    }
  }
  // In a diff, an operation outside every hunk is unchanged; only its placement or name can differ.
  const outsideHunks = (key) =>
    !complete && !worlds.some((world) => world.operations.has(key) || world.hidden.has(key));
  const resolve = (world) => (key) => {
    if (world.operations.has(key)) return { operation: world.operations.get(key), present: true };
    if (world.hidden.has(key)) return { operation: world.allOperations.get(key), present: true };
    return { present: outsideHunks(key) };
  };
  const before = clientView(oldWorld, keys, resolve(oldWorld));
  const after = clientView(newWorld, keys, resolve(newWorld));
  const added = [];
  const removed = [];
  const kept = [];
  for (const key of keys) {
    const was = before.get(key);
    const now = after.get(key);
    if (now.emitted && !was.emitted) added.push(now);
    else if (was.emitted && !now.emitted) removed.push({ ...was, reason: now.hidden });
    else if (was.emitted && now.emitted) kept.push([was, now]);
    else if (was.present && now.present && was.hidden !== now.hidden) {
      collector.add({
        family: "client-wiring",
        kind: "visibility-changed",
        key: `${was.hidden}|${now.hidden}`,
        item: code(tail(key)),
        at: now.at,
        summary: (items) =>
          `Operations that stay out of the JavaScript client for a new reason (${was.hidden} → ${now.hidden}): ${list(items)}.`,
      });
    }
  }

  // A removed and an added operation with one verb and route shape are the same operation renamed.
  const identity = (entry) =>
    entry.operation?.route
      ? `${entry.operation.verb ?? tail(entry.operation.template ?? "")} ${routeShape(entry.operation.route)}`
      : undefined;
  const renames = new Map();
  for (const entry of removed) {
    const candidates = added.filter(
      (candidate) =>
        identity(candidate) && identity(candidate) === identity(entry) && !renames.has(candidate),
    );
    if (candidates.length === 1) renames.set(candidates[0], entry);
  }
  const renamedFrom = new Set(renames.values());
  for (const [now, was] of renames) kept.push([was, now]);

  const groupsOf = (view) =>
    new Set([...view.values()].filter((entry) => entry.emitted).map((entry) => entry.path));
  const groupsBefore = groupsOf(before);
  const groupsAfter = groupsOf(after);
  const describeTraits = (entry, traits) => {
    const base = { item: code(entry.method), at: entry.at };
    const group = code(entry.path);
    if (traits.preview !== "none") {
      const [mode, ...features] = traits.preview.split(" ");
      const flags = features.length
        ? ` (${features.join(" ").split(", ").map(code).join(", ")})`
        : "";
      collector.add({
        ...base,
        family: "preview-header",
        kind: `preview-${mode}`,
        key: `${entry.path}|${traits.preview}`,
        summary: (items) =>
          `New operations in ${group} with ${mode === "unknown" ? "a preview header of unknown strength" : `a ${mode} preview opt-in`}${flags}: ${list(items)}.`,
      });
    }
    if (traits.paging !== "none") {
      collector.add({
        ...base,
        family: "paging",
        kind: `list-${traits.paging}`,
        key: entry.path,
        summary: (items) =>
          `New ${traits.paging === "unknown" ? "list operations with an unrecognized page shape" : `${traits.paging} list operations`} in ${group}: ${list(items)}.`,
      });
    }
    if (traits.poller) {
      collector.add({
        ...base,
        family: "lro-poller",
        kind: "long-running",
        key: entry.path,
        summary: (items) => `New long-running operations in ${group}: ${list(items)}.`,
      });
    }
    if (traits.readOnlyBody) {
      collector.add({
        family: "model-shape",
        kind: "read-only-required-in-request",
        key: entry.path,
        item: `${code(entry.method)} takes ${traits.readOnlyBody}`,
        at: entry.at,
        summary: (items) =>
          `New operations in ${group} whose request body requires read-only properties: ${list(items, 6)}.`,
      });
    }
    for (const [flag, label] of [
      ["sse", "that stream server-sent events"],
      ["binary", "with a binary body"],
      ["multipart", "with a multipart body"],
      ["untyped", "with an untyped JSON body"],
    ]) {
      if (!traits[flag]) continue;
      collector.add({
        ...base,
        family: "stream-binary",
        kind: flag,
        key: entry.path,
        summary: (items) => `New operations in ${group} ${label}: ${list(items)}.`,
      });
    }
  };

  for (const entry of added) {
    if (renames.has(entry)) continue;
    const fresh = complete && !groupsBefore.has(entry.path);
    const restored = before.get(entry.key).hidden;
    collector.add({
      family: "client-wiring",
      kind: fresh ? "client-group-added" : "operations-added",
      key: entry.path,
      item: `${code(entry.method)}${routeText(entry.operation)}`,
      at: entry.at,
      summary: (items) =>
        `${fresh ? `New client group ${code(entry.path)} with operations` : `New operations in ${code(entry.path)}`}${restored ? ` (previously ${restored})` : ""}: ${list(items)}.`,
    });
    if (entry.operation) describeTraits(entry, traitsOf(entry.operation, newContext));
  }
  for (const entry of removed) {
    if (renamedFrom.has(entry)) continue;
    const emptied = complete && !groupsAfter.has(entry.path);
    collector.add({
      family: "client-wiring",
      kind: emptied
        ? "client-group-removed"
        : entry.reason
          ? "operations-hidden"
          : "operations-removed",
      key: `${entry.path}|${entry.reason ?? ""}`,
      item: `${code(entry.method)}${routeText(entry.operation)}`,
      at: entry.at,
      summary: (items) =>
        `${emptied ? `Client group ${code(entry.path)} no longer has operations` : `Operations no longer in ${code(entry.path)}`}${entry.reason ? ` (${entry.reason})` : ""}: ${list(items)}.`,
    });
  }

  const isBeta = (group) => /^beta(\.|$)/.test(group ?? "");
  // The emitter does not keep a TypeSpec operation named `delete` unless the spec names it for
  // JavaScript: it derives a method name from the group instead.
  const reservedName = (entry) => {
    if (entry.operation?.name !== "delete" || entry.pinned) return;
    collector.add({
      family: "naming",
      kind: "reserved-method-name",
      item: `${code("delete")} in ${code(entry.path)}`,
      at: entry.at,
      summary: (items) =>
        `Operations named ${code("delete")} with no JavaScript ${code("@@clientName")}; the emitter renames these after their group (for example ${code("deleteTelephony")}), so check the emitted name: ${list(items)}.`,
    });
  };
  for (const entry of added) if (!renames.has(entry)) reservedName(entry);
  for (const [was, now] of kept) {
    const base = { item: code(now.method), at: now.at };
    const group = code(now.path ?? was.path ?? now.key.split(".")[0]);
    if (was.path !== now.path || (was.pinned && !now.pinned)) reservedName(now);
    if (was.path !== now.path) {
      const promoted = isBeta(was.path) && now.path && !isBeta(now.path);
      collector.add({
        ...base,
        family: "client-wiring",
        kind: promoted
          ? "operations-promoted"
          : isBeta(now.path) && !isBeta(was.path)
            ? "operations-moved-to-beta"
            : "operations-relocated",
        key: `${was.path}|${now.path}`,
        summary: (items) =>
          !was.path || !now.path
            ? `Operations ${now.path ? `now placed in ${code(now.path)}` : `no longer placed in ${code(was.path)}`}: ${list(items)}.`
            : `Operations ${promoted ? "promoted" : "moved"} from ${code(was.path)} to ${code(now.path)}: ${list(items)}.`,
      });
    }
    if (was.method !== now.method) {
      collector.add({
        family: "naming",
        kind: "operation-renamed",
        key: now.path,
        item: `${code(was.method)} → ${code(now.method)}`,
        at: now.at,
        summary: (items) => `JavaScript method names changed in ${group}: ${list(items)}.`,
      });
    } else if (was.pinned !== now.pinned) {
      collector.add({
        ...base,
        family: "naming",
        kind: now.pinned ? "client-name-declared" : "client-name-removed",
        key: now.path,
        summary: (items) =>
          `${code("@@clientName")} ${now.pinned ? "now declares" : "no longer declares"} these method names in ${group}; the emitted name may differ from the customized one: ${list(items)}.`,
      });
    }
    if (!was.operation || !now.operation) continue;
    const old = traitsOf(was.operation, oldContext);
    const current = traitsOf(now.operation, newContext);
    let explained = was.path !== now.path || was.method !== now.method;
    const change = (signal) => {
      explained = true;
      collector.add({ ...base, ...signal });
    };
    if (old.preview !== current.preview) {
      change({
        family: "preview-header",
        kind:
          current.preview === "none"
            ? "preview-retired"
            : old.preview === "none"
              ? "preview-introduced"
              : "preview-changed",
        key: `${now.path}|${old.preview}|${current.preview}`,
        summary: (items) =>
          `Preview opt-in changed in ${group} (${old.preview === "none" ? "none" : code(old.preview)} → ${current.preview === "none" ? "none" : code(current.preview)}): ${list(items)}.`,
      });
    }
    if (old.paging !== current.paging) {
      change({
        family: "paging",
        kind: "paging-changed",
        key: `${now.path}|${old.paging}|${current.paging}`,
        summary: (items) =>
          `Paging changed in ${group} (${old.paging} → ${current.paging}): ${list(items)}.`,
      });
    }
    if (old.poller !== current.poller) {
      change({
        family: "lro-poller",
        kind: current.poller ? "long-running-introduced" : "long-running-retired",
        key: now.path,
        summary: (items) =>
          `Operations in ${group} ${current.poller ? "now declare a polling operation, so the emitter returns a poller" : "no longer declare a polling operation"}: ${list(items)}.`,
      });
    }
    if (old.readOnlyBody !== current.readOnlyBody && current.readOnlyBody) {
      change({
        family: "model-shape",
        kind: "read-only-required-in-request",
        key: now.path,
        item: `${code(now.method)} takes ${current.readOnlyBody}`,
        summary: (items) =>
          `Operations in ${group} whose request body now requires read-only properties: ${list(items, 6)}.`,
      });
    }
    for (const [flag, label] of [
      ["sse", "server-sent event"],
      ["binary", "binary"],
      ["multipart", "multipart"],
      ["untyped", "untyped JSON"],
    ]) {
      if (old[flag] === current[flag]) continue;
      change({
        family: "stream-binary",
        kind: `${flag}-changed`,
        key: `${now.path}|${current[flag]}`,
        summary: (items) =>
          `Operations in ${group} ${current[flag] ? "gained" : "lost"} a ${label} body: ${list(items)}.`,
      });
    }
    const [oldRoute, newRoute] = [was.operation, now.operation].map((operation) =>
      `${(operation.verb ?? "").toUpperCase()} ${operation.route ?? ""}`.trim(),
    );
    if (oldRoute !== newRoute) {
      const sameShape = routeShape(oldRoute) === routeShape(newRoute);
      change({
        family: sameShape ? "naming" : "client-wiring",
        kind: sameShape ? "path-parameter-renamed" : "route-changed",
        key: now.path,
        item: sameShape
          ? `${code(now.method)} (${list(old.pathParameters.map(code))} → ${list(current.pathParameters.map(code))})`
          : `${code(now.method)} (${oldRoute} → ${newRoute})`,
        summary: (items) =>
          `${sameShape ? "Path parameters renamed" : "Routes changed"} in ${group}: ${list(items, 8)}.`,
      });
    }
    if (
      old.bodyParameters.join() !== current.bodyParameters.join() &&
      old.bodyParameters.length &&
      current.bodyParameters.length
    ) {
      change({
        family: "naming",
        kind: "body-parameter-renamed",
        key: now.path,
        item: `${code(now.method)} (${list(old.bodyParameters.map(code))} → ${list(current.bodyParameters.map(code))})`,
        summary: (items) => `Body parameters renamed in ${group}: ${list(items, 8)}.`,
      });
    }
    if (!explained && was.operation.code !== now.operation.code) {
      collector.add({
        ...base,
        family: "changed-contract",
        kind: "operations-changed",
        key: now.path,
        summary: (items) =>
          `Parameters, responses, or decorators changed in ${group}: ${list(items)}.`,
      });
    }
  }
}

/**
 * Operation templates are never emitted themselves, but a change to one reaches every operation
 * that instantiates it. Interface templates are compared through the interfaces that extend them.
 */
function templateSignals(oldWorld, newWorld, collector) {
  for (const [key, now] of newWorld.templates) {
    const was = oldWorld.templates.get(key);
    if (!was || now.inInterface || was.code === now.code) continue;
    collector.add({
      family: "changed-contract",
      kind: "operation-templates-changed",
      item: code(now.name),
      at: where(now),
      summary: (items) =>
        `Operation templates changed; every operation built on them inherits the change: ${list(items)}.`,
    });
  }
}

/**
 * The WebSocket connect operations are excluded from the emitted client and reimplemented by hand,
 * so any change to them matters even though it never reaches `generated/`.
 */
function realtimeOperationSignals(oldWorld, newWorld, collector) {
  const sockets = (world) =>
    [...world.allOperations].filter(([, operation]) =>
      /^VoiceAgent(Live)?WebSocket$/.test(operation.container),
    );
  const contractOf = (operation) =>
    operation?.plain.replace(/@(doc|summary)\("(?:[^"\\]|\\.)*"\)/g, "");
  const before = new Map(sockets(oldWorld));
  const after = new Map(sockets(newWorld));
  const visibility = (world, key) =>
    world.augments
      .filter(
        (augment) =>
          ["scope", "access", "clientLocation"].includes(augment.name) &&
          operationKey(augment.args[0] ?? "") === key,
      )
      .map((augment) => `${augment.name}(${augment.args.slice(1).join(", ")})`)
      .sort()
      .join(" ");
  for (const key of new Set([...before.keys(), ...after.keys()])) {
    const was = before.get(key);
    const now = after.get(key);
    const contract = contractOf(was) !== contractOf(now);
    if (!contract && visibility(oldWorld, key) === visibility(newWorld, key)) continue;
    collector.add({
      family: "realtime-live",
      kind: contract ? "websocket-contract-changed" : "websocket-visibility-changed",
      key: contract ? "contract" : "visibility",
      item: code(key),
      at: where(now ?? was),
      summary: (items) =>
        contract
          ? `WebSocket connect operations changed (query, headers, or subprotocol): ${list(items)}.`
          : `WebSocket connect operations changed how they are excluded from the emitted client: ${list(items)}.`,
    });
  }
}

/** Client-shaping decorators on models and properties. Operations are handled through `clientView`. */
function augmentSignals(oldWorld, newWorld, collector) {
  const operations = new Set([
    ...oldWorld.operations.keys(),
    ...newWorld.operations.keys(),
    ...oldWorld.hidden.keys(),
    ...newWorld.hidden.keys(),
  ]);
  const interfaces = new Set(
    [...oldWorld.declarations.values(), ...newWorld.declarations.values()]
      .filter((declaration) => declaration.kind === "interface")
      .map((declaration) => declaration.name),
  );
  const isOperation = (target) => {
    const parts = target.split(".");
    return (
      operations.has(operationKey(target)) || (parts.length > 1 && interfaces.has(parts.at(-2)))
    );
  };
  const index = (world, name) => {
    const map = new Map();
    for (const augment of world.augments) {
      const [target, , scope] = augment.args;
      if (augment.name !== name || !target || !appliesToJavaScript(scope) || isOperation(target))
        continue;
      // A language-scoped augment outranks an unscoped one, whatever their order in the file.
      if (scope !== undefined || map.get(target)?.args[2] === undefined) map.set(target, augment);
    }
    return map;
  };
  const declared = (world) => byName(world);
  const oldNames = declared(oldWorld);

  const namesBefore = index(oldWorld, "clientName");
  const namesAfter = index(newWorld, "clientName");
  for (const target of new Set([...namesBefore.keys(), ...namesAfter.keys()])) {
    const was = unquote(namesBefore.get(target)?.args[1]);
    const now = unquote(namesAfter.get(target)?.args[1]);
    if (was === now) continue;
    const parts = target.split(".");
    const property = parts.length > 1 && /^_?[a-z]/.test(parts.at(-1));
    // A declaration that arrives with its client name is new, not renamed.
    const owner = property ? parts.at(-2) : parts.at(-1);
    if (!was && newWorld.files.size && !oldNames.has(owner) && byName(newWorld).has(owner))
      continue;
    collector.add({
      family: property ? "naming" : "compat-alias",
      kind: property ? "property-client-name-changed" : "model-client-name-changed",
      item: `${code(tail(target))} (${code(was ?? tail(target))} → ${code(now ?? tail(target))})`,
      at: where(namesAfter.get(target) ?? namesBefore.get(target)),
      summary: (items) =>
        `JavaScript ${property ? "property" : "model"} names changed: ${list(items, 10)}.`,
    });
  }

  for (const [name, family, label] of [
    ["access", "compat-alias", "access"],
    ["usage", "compat-alias", "usage"],
    ["alternateType", "model-shape", "alternate type"],
  ]) {
    const was = index(oldWorld, name);
    const now = index(newWorld, name);
    for (const target of new Set([...was.keys(), ...now.keys()])) {
      if (was.get(target)?.args[1] === now.get(target)?.args[1]) continue;
      collector.add({
        family,
        kind: `${name}-changed`,
        item: code(tail(target)),
        at: where(now.get(target) ?? was.get(target)),
        summary: (items) => `JavaScript ${label} changed for: ${list(items)}.`,
      });
    }
  }
}

/** The share of distinct items that two lists have in common. */
function overlap(left, right) {
  const a = new Set(left);
  const b = new Set(right);
  const shared = [...a].filter((item) => b.has(item)).length;
  return shared / (a.size + b.size - shared || 1);
}

function declarationSignals(oldWorld, newWorld, collector) {
  // Aliases are inlined by the emitter, so only their uses matter.
  const comparable = (declaration) =>
    ["model", "union", "enum", "scalar"].includes(declaration.kind);
  const tracked = (declaration) => comparable(declaration) || declaration.kind === "alias";
  const newNames = byName(newWorld);
  const oldNames = byName(oldWorld);
  const removed = [...oldWorld.declarations.values()].filter(
    (declaration) => comparable(declaration) && !newNames.has(declaration.name),
  );
  const added = [...newWorld.declarations.values()].filter(
    (declaration) => comparable(declaration) && !oldNames.has(declaration.name),
  );
  const taken = new Set();
  for (const declaration of removed) {
    const names = declaration.members.map((member) => member.name);
    const match = added
      .filter(
        (candidate) =>
          candidate.kind === declaration.kind && !taken.has(candidate) && names.length >= 2,
      )
      .map((candidate) => ({
        candidate,
        score: overlap(
          names,
          candidate.members.map((member) => member.name),
        ),
      }))
      .sort((left, right) => right.score - left.score)[0];
    const renamed = match && match.score >= 0.7;
    if (renamed) taken.add(match.candidate);
    collector.add({
      family: realtimeNames.test(declaration.name) ? "realtime-live" : "compat-alias",
      kind: renamed ? "declarations-renamed" : "declarations-removed",
      item: renamed
        ? `${code(declaration.name)} → ${code(match.candidate.name)}`
        : code(declaration.name),
      at: where(renamed ? match.candidate : declaration),
      summary: (items) =>
        `${renamed ? "Declarations that appear renamed" : "Removed declarations"}: ${list(items)}.`,
    });
  }
  for (const declaration of added) {
    if (taken.has(declaration)) continue;
    if (oldWorld.versionRemoved.has(declaration.name)) {
      collector.add({
        family: "compat-alias",
        kind: "restored",
        item: code(declaration.name),
        at: where(declaration),
        summary: (items) =>
          `Restored after ${code("@removed")}; a retained customized copy may now duplicate the emitted one: ${list(items)}.`,
      });
    }
    if (declaration.kind !== "model") continue;
    if (realtimeNames.test(declaration.name)) {
      collector.add({
        family: "realtime-live",
        kind: "event-models-added",
        item: code(declaration.name),
        at: where(declaration),
        summary: (items) => `New realtime event models: ${list(items)}.`,
      });
    }
    if (!declaration.members.length && /^model\s+\w+$/.test(declaration.head)) {
      collector.add({
        family: "model-shape",
        kind: "empty-models",
        item: code(declaration.name),
        at: where(declaration),
        summary: (items) =>
          `New models with no declared properties (the emitter serializes them as empty objects): ${list(items)}.`,
      });
    }
  }

  const untyped = /^(unknown|Record<unknown>)(\[\])?(\s*\|\s*null)?$/;
  const noteUntyped = (declaration, members) => {
    for (const member of members.filter(
      (candidate) => !candidate.spread && untyped.test(candidate.type ?? ""),
    )) {
      collector.add({
        family: "model-shape",
        kind: "untyped-properties",
        item: code(`${declaration.name}.${member.name}`),
        at: where({ file: declaration.file, line: member.line }),
        summary: (items) => `New untyped properties (emitted as ${code("any")}): ${list(items)}.`,
      });
    }
  };
  for (const declaration of added)
    if (declaration.kind === "model") noteUntyped(declaration, declaration.members);

  const gated = (item) =>
    item.decorators.some(
      (decorator) => decorator.name === "extension" && decorator.args.includes("x-ms-foundry-meta"),
    );
  for (const [key, after] of newWorld.declarations) {
    const before = oldWorld.declarations.get(key);
    if (!before || !tracked(after)) continue;
    const at = where(after);
    const name = code(after.name);
    const oldMembers = new Map(before.members.map((member) => [member.name, member]));
    const newMembers = new Map(after.members.map((member) => [member.name, member]));
    const gone = [...oldMembers.values()].filter(
      (member) => !newMembers.has(member.name) && !member.spread,
    );
    const fresh = [...newMembers.values()].filter(
      (member) => !oldMembers.has(member.name) && !member.spread,
    );
    const realtime = realtimeNames.test(after.name);

    if (gated(after) !== gated(before)) {
      collector.add({
        family: "preview-header",
        kind: gated(after) ? "preview-gating-added" : "preview-gating-removed",
        item: name,
        at,
        summary: (items) =>
          `Declarations ${gated(after) ? "now" : "no longer"} preview-gated (${code("x-ms-foundry-meta")}): ${list(items)}.`,
      });
    }
    if (after.kind === "alias") {
      if (before.value !== after.value && /PreviewHeader$/.test(after.name)) {
        collector.add({
          family: "preview-header",
          kind: "preview-alias-changed",
          item: `${name} (${code(before.value)} → ${code(after.value)})`,
          at,
          summary: (items) => `Preview header aliases changed: ${list(items, 6)}.`,
        });
      }
      continue;
    }
    if (after.kind === "union" || after.kind === "enum") {
      const optIn = /OptInKeys$/.test(after.name);
      const value = (member) => code(optIn ? unquote(member.type) : member.name);
      const open = (members) => members.some((member) => member.name === "string");
      if (optIn && (gone.length || fresh.length)) {
        const feature = (member) => unquote(member.type).split("=")[0];
        for (const member of fresh) {
          const replaced = gone.find((old) => feature(old) === feature(member));
          collector.add({
            family: "preview-header",
            kind: replaced ? "feature-flag-version-increment" : "feature-flag-added",
            item: replaced ? `${value(replaced)} → ${value(member)}` : value(member),
            at: where({ file: after.file, line: member.line }),
            summary: (items) =>
              replaced
                ? `Feature flag version increments: ${list(items)}.`
                : `New preview opt-in keys: ${list(items)}.`,
          });
        }
        for (const member of gone.filter(
          (old) => !fresh.some((item) => feature(item) === feature(old)),
        )) {
          collector.add({
            family: "preview-header",
            kind: "feature-flag-removed",
            item: value(member),
            at,
            summary: (items) => `Preview opt-in keys removed: ${list(items)}.`,
          });
        }
      } else if (realtime && (gone.length || fresh.length)) {
        collector.add({
          family: "realtime-live",
          kind: "event-union-changed",
          key: after.name,
          at,
          summary: () =>
            `Realtime event union ${name} changed:${fresh.length ? ` added ${list(fresh.map(value))}` : ""}${fresh.length && gone.length ? ";" : ""}${gone.length ? ` removed ${list(gone.map(value))}` : ""}.`,
        });
      } else if (open(before.members) !== open(after.members)) {
        collector.add({
          family: "model-shape",
          kind: "union-openness-changed",
          item: `${name} (${open(after.members) ? "now extensible" : "now closed"})`,
          at,
          summary: (items) => `Unions whose extensibility changed: ${list(items)}.`,
        });
      } else if (gone.length) {
        collector.add({
          family: "compat-alias",
          kind: "union-values-removed",
          item: `${name} (${list(gone.map(value), 6)})`,
          at,
          summary: (items) => `Unions or enums that lost values: ${list(items, 8)}.`,
        });
      }
      continue;
    }
    if (after.kind !== "model") continue;
    noteUntyped(after, fresh);
    const restored = fresh.filter((member) =>
      oldWorld.versionRemoved.has(`${after.name}.${member.name}`),
    );
    if (restored.length) {
      collector.add({
        family: "compat-alias",
        kind: "restored",
        item: `${name} (${list(
          restored.map((member) => code(member.name)),
          6,
        )})`,
        at,
        summary: (items) =>
          `Restored after ${code("@removed")}; a retained customized copy may now duplicate the emitted one: ${list(items)}.`,
      });
    }
    const family = realtime ? "realtime-live" : undefined;
    if (gone.length) {
      collector.add({
        family: family ?? "compat-alias",
        kind: "properties-removed",
        item: `${name} (${list(
          gone.map((member) => code(member.name)),
          6,
        )})`,
        at,
        summary: (items) => `Models that lost properties: ${list(items, 8)}.`,
      });
    }
    const common = [...newMembers.values()].filter(
      (member) => oldMembers.has(member.name) && !member.spread,
    );
    const requiredness = common.filter(
      (member) => oldMembers.get(member.name).optional !== member.optional,
    );
    if (requiredness.length) {
      collector.add({
        family: family ?? "model-shape",
        kind: "requiredness-changed",
        item: `${name} (${list(
          requiredness.map(
            (member) => `${code(member.name)} now ${member.optional ? "optional" : "required"}`,
          ),
          6,
        )})`,
        at,
        summary: (items) => `Models whose property requiredness changed: ${list(items, 8)}.`,
      });
    }
    const retyped = common.filter(
      (member) => squash(oldMembers.get(member.name).type) !== squash(member.type),
    );
    if (retyped.length) {
      collector.add({
        family: family ?? "model-shape",
        kind: "property-types-changed",
        item: `${name} (${list(
          retyped.map((member) => code(member.name)),
          6,
        )})`,
        at,
        summary: (items) => `Models whose property types changed: ${list(items, 8)}.`,
      });
    }
    const discriminator = (item) =>
      item.decorators.find((decorator) => decorator.name === "discriminator")?.args;
    if (discriminator(before) !== discriminator(after)) {
      collector.add({
        family: "model-shape",
        kind: "discriminator-changed",
        item: `${name} (${code(discriminator(before) ?? "none")} → ${code(discriminator(after) ?? "none")})`,
        at,
        summary: (items) => `Models whose discriminator changed: ${list(items)}.`,
      });
    }
    if (realtime && fresh.length) {
      collector.add({
        family: "realtime-live",
        kind: "event-properties-added",
        item: `${name} (${list(
          fresh.map((member) => `${code(member.name)}${member.optional ? "" : ", required"}`),
          6,
        )})`,
        at,
        summary: (items) => `Realtime event models that gained properties: ${list(items, 8)}.`,
      });
    }
  }
}

/** Every file the client compiles must be staged, so it must be covered by tsp-location. */
function specInputSignals(scope, { root, location }, collector) {
  if (!scope) return;
  const note = (file, kind, text) => {
    if (!file.startsWith(`${root}/`)) return;
    const directory = path.posix.dirname(file);
    collector.add({
      family: "spec-input",
      kind,
      key: directory,
      item: code(path.posix.basename(file)),
      at: { file, line: 1 },
      summary: (items) => `${code(directory.slice(root.length + 1))} (${list(items, 4)}) ${text}`,
    });
  };
  const listed = (file) =>
    !location || location.some((entry) => file === entry || file.startsWith(`${entry}/`));
  for (const file of scope.files) {
    if (!listed(file))
      note(
        file,
        "directory-not-listed",
        `is imported by the client but is not listed in ${code("tsp-location.saved.yaml")}.`,
      );
  }
  for (const [file, importer] of scope.missing) {
    note(
      file,
      "import-not-available",
      `is imported by ${code(path.posix.basename(importer))} but is not among the TypeSpec sources${listed(file) ? "" : `, and is not listed in ${code("tsp-location.saved.yaml")}`}.`,
    );
  }
}

/**
 * Compare two outlined worlds and return the customization signals.
 * @param options - `complete` is true when both worlds hold whole spec trees rather than diff
 *   fragments; `scope` is the set of files the new client imports; `location` holds the
 *   tsp-location entries, when known.
 */
export function detectSignals(oldWorld, newWorld, options = {}) {
  const collector = createCollector();
  const settings = {
    root: options.root ?? defaultRoot,
    location: options.location,
    complete: options.complete ?? false,
    oldContext: contextOf(options.oldContextWorld ?? oldWorld),
    newContext: contextOf(options.newContextWorld ?? newWorld),
  };
  specInputSignals(options.scope, settings, collector);
  operationSignals(oldWorld, newWorld, settings, collector);
  templateSignals(oldWorld, newWorld, collector);
  realtimeOperationSignals(oldWorld, newWorld, collector);
  augmentSignals(oldWorld, newWorld, collector);
  declarationSignals(oldWorld, newWorld, collector);
  return collector.signals();
}

const otherLanguage = /\/src\/sdk-(?!common\/|python-js-azure-ai-projects\/)[^/]+\//;

/** Without an entry point to follow, fall back to the directories tsp-location lists. */
function listedFilter(location) {
  return (file) =>
    !otherLanguage.test(file) &&
    (!location || location.some((entry) => file === entry || file.startsWith(`${entry}/`)));
}

function entryPoint(outlines, root, location) {
  const candidates = [location?.[0], `${root}/src/sdk-python-js-azure-ai-projects`, root]
    .filter(Boolean)
    .flatMap((directory) => [`${directory}/client.tsp`, `${directory}/main.tsp`]);
  return candidates.find((file) => outlines.has(file));
}

/** Detect signals between two commits of a local spec clone. */
export function detectFromRepository({ repo, from, to, root = defaultRoot, location }) {
  return detectFromFiles({
    oldFiles: readSpecTree(repo, from, root),
    newFiles: readSpecTree(repo, to, root),
    root,
    location,
  });
}

/**
 * Detect signals between two complete sets of TypeSpec sources.
 * @param options - `oldFiles` and `newFiles` map repository-relative paths to file text.
 */
export function detectFromFiles({ oldFiles, newFiles, root = defaultRoot, location }) {
  const oldOutlines = outlineAll(oldFiles);
  const newOutlines = outlineAll(newFiles);
  const scopeOf = (outlines) => {
    const entry = entryPoint(outlines, root, location);
    return entry ? reachableFrom(outlines, entry) : undefined;
  };
  const oldScope = scopeOf(oldOutlines);
  const newScope = scopeOf(newOutlines);
  const includes = (scope) => (scope ? (file) => scope.files.has(file) : listedFilter(location));
  const inScope = (file) => includes(oldScope)(file) || includes(newScope)(file);
  const changed = [...new Set([...oldFiles.keys(), ...newFiles.keys()])].filter(
    (file) => oldFiles.get(file) !== newFiles.get(file),
  );
  const signals = detectSignals(
    worldFromOutlines(oldOutlines, includes(oldScope)),
    worldFromOutlines(newOutlines, includes(newScope)),
    {
      root,
      location,
      complete: true,
      scope: newScope,
      oldContextWorld: worldFromOutlines(oldOutlines),
      newContextWorld: worldFromOutlines(newOutlines),
    },
  );
  return {
    signals,
    changedFiles: changed.filter(inScope),
    ignoredFiles: changed.filter((file) => !inScope(file)),
  };
}

/**
 * Detect signals from a unified diff of `.tsp` files.
 *
 * With `specFiles` (the TypeSpec sources at the diff's target commit) the previous sources are
 * rebuilt by reversing the diff, and the comparison is exact. Without them only the hunks are
 * compared: operations outside every hunk are assumed unchanged, namespaces may be unknown, and
 * the files the client imports cannot be followed, so prefer a `git diff -W` and expect noise.
 */
export function detectFromDiff({ diff, specFiles, root = defaultRoot, location }) {
  const files = parseUnifiedDiff(diff);
  if (specFiles) {
    const oldFiles = new Map(specFiles);
    const unstaged = [];
    for (const file of files) {
      if (!file.newPath) {
        oldFiles.set(file.oldPath, file.hunks.flatMap((hunk) => hunk.old).join("\n"));
        continue;
      }
      const current = specFiles.get(file.newPath);
      if (current === undefined) {
        // Staged sources hold only the directories tsp-location lists; the rest cannot be compared.
        unstaged.push(file.newPath);
        continue;
      }
      oldFiles.delete(file.newPath);
      if (file.oldPath) oldFiles.set(file.oldPath, reverseApply(current, file));
    }
    if (unstaged.length && unstaged.length === files.filter((file) => file.newPath).length) {
      throw new Error(
        "None of the files in the diff exist under --spec-dir; it must hold the diff's target commit.",
      );
    }
    const result = detectFromFiles({ oldFiles, newFiles: specFiles, root, location });
    return { ...result, ignoredFiles: [...result.ignoredFiles, ...unstaged] };
  }

  const inScope = listedFilter(location);
  const names = [...new Set(files.map((file) => file.newPath ?? file.oldPath))];
  const oldWorld = emptyWorld();
  const newWorld = emptyWorld();
  for (const file of files.filter((candidate) => inScope(candidate.newPath ?? candidate.oldPath))) {
    for (const hunk of file.hunks) {
      const container = hunkContainer(hunk);
      if (file.oldPath) {
        addOutline(
          oldWorld,
          file.oldPath,
          outlineTypeSpec(hunk.old.join("\n"), { container, lineOffset: hunk.oldStart - 1 }),
        );
      }
      if (file.newPath) {
        addOutline(
          newWorld,
          file.newPath,
          outlineTypeSpec(hunk.new.join("\n"), { container, lineOffset: hunk.newStart - 1 }),
        );
      }
    }
  }
  const signals = detectSignals(resolveTemplates(oldWorld), resolveTemplates(newWorld), {
    root,
    location,
    complete: false,
  });
  return {
    signals,
    changedFiles: names.filter(inScope),
    ignoredFiles: names.filter((name) => !inScope(name)),
  };
}

// ---------------------------------------------------------------------------
// Output
// ---------------------------------------------------------------------------

export function renderMarkdown(
  { signals, changedFiles, ignoredFiles },
  { title, root = defaultRoot } = {},
) {
  const short = (file) => (file.startsWith(`${root}/`) ? file.slice(root.length + 1) : file);
  const lines = [
    `# Customization signals${title ? `: ${title}` : ""}`,
    "",
    `${signals.length} signal(s) from ${changedFiles.length} changed TypeSpec file(s).`,
    "Each signal is a prompt to check the emitted and customized code, not proof that an edit is needed.",
    "Follow `.github/skills/author-customizations/SKILL.md` and give every signal a disposition.",
    "",
  ];
  for (const [family, heading] of Object.entries(families)) {
    const group = signals.filter((signal) => signal.family === family);
    if (!group.length) continue;
    lines.push(
      `## ${heading} (${group.length})`,
      "",
      `Recipe: \`.github/skills/author-customizations/references/${family}.md\``,
      "",
    );
    for (const signal of group) {
      const at = signal.at?.file ? ` _${short(signal.at.file)}:${signal.at.line}_` : "";
      lines.push(`- [ ] ${signal.summary}${at} \`${signal.kind}\``);
    }
    lines.push("");
  }
  if (!signals.length)
    lines.push("No customization signals. Run the post-emitter guards as usual.", "");
  if (ignoredFiles.length) {
    const ignored = [...new Set(ignoredFiles)];
    lines.push(
      "## Changed files the JavaScript client does not import",
      "",
      "These files are outside the client's TypeSpec inputs and were not analyzed:",
      "",
      ...ignored.slice(0, 10).map((file) => `- \`${short(file)}\``),
      ...(ignored.length > 10 ? [`- and ${ignored.length - 10} more`] : []),
      "",
    );
  }
  return lines.join("\n");
}

function parseArguments(argv) {
  const options = {};
  for (let index = 0; index < argv.length; index++) {
    const argument = argv[index];
    if (!argument.startsWith("--")) throw new Error(`Unexpected argument '${argument}'.`);
    const name = argument.slice(2);
    if (name === "stdout" || name === "all-files") options[name] = true;
    else if (index + 1 >= argv.length) throw new Error(`--${name} needs a value.`);
    else options[name] = argv[++index];
  }
  return options;
}

function main() {
  const options = parseArguments(process.argv.slice(2));
  const root = options.root ?? defaultRoot;
  let location;
  if (!options["all-files"]) {
    const candidates = options["tsp-location"]
      ? [options["tsp-location"]]
      : ["tsp-location.saved.yaml", "tsp-location.yaml"].map((name) =>
          path.join(packageRoot, name),
        );
    const file = candidates.find((candidate) => existsSync(candidate));
    if (options["tsp-location"] && !file)
      throw new Error(`${options["tsp-location"]} does not exist.`);
    if (file) location = readTspLocation(readFileSync(file, "utf8"));
  }
  let result;
  let title;
  if (options["spec-repo"]) {
    if (!options.from || !options.to) throw new Error("--spec-repo needs --from and --to.");
    result = detectFromRepository({
      repo: options["spec-repo"],
      from: options.from,
      to: options.to,
      root,
      location,
    });
    title = `${options.from.slice(0, 10)}..${options.to.slice(0, 10)}`;
  } else if (options.diff) {
    result = detectFromDiff({
      diff: readFileSync(options.diff, "utf8"),
      specFiles: options["spec-dir"] ? readSpecDirectory(options["spec-dir"]) : undefined,
      root,
      location,
    });
    title = path.basename(options.diff);
  } else {
    throw new Error("Provide --spec-repo with --from and --to, or --diff.");
  }
  const markdown = renderMarkdown(result, { title, root });
  if (options.json) {
    mkdirSync(path.dirname(path.resolve(options.json)), { recursive: true });
    writeFileSync(options.json, `${JSON.stringify(result, null, 2)}\n`);
  }
  if (options.stdout) {
    process.stdout.write(`${markdown}\n`);
    return;
  }
  const out = path.resolve(
    options.out ?? path.join(packageRoot, "temp", "customization-signals.md"),
  );
  mkdirSync(path.dirname(out), { recursive: true });
  writeFileSync(out, `${markdown}\n`);
  const counts = Object.keys(families)
    .map((family) => [family, result.signals.filter((signal) => signal.family === family).length])
    .filter(([, count]) => count)
    .map(([family, count]) => `${family}=${count}`)
    .join(" ");
  console.log(
    `${result.signals.length} signal(s) written to ${path.relative(process.cwd(), out)}${counts ? ` (${counts})` : ""}`,
  );
}

if (process.argv[1] && path.resolve(process.argv[1]) === scriptPath) {
  try {
    main();
  } catch (error) {
    console.error(`detect-customization-signals: ${error.message}`);
    process.exitCode = 1;
  }
}
