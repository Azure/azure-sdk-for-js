// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import test from "node:test";
import { pathToFileURL } from "node:url";
import {
  appliesToJavaScript,
  detectFromDiff,
  detectFromFiles,
  detectFromRepository,
  parseUnifiedDiff,
  readTspLocation,
  renderMarkdown,
} from "./detect-customization-signals.mjs";
import { outlineTypeSpec } from "./typespec-outline.mjs";

const root = "spec";
const location = ["spec/src/client", "spec/src/common", "spec/src/widgets"];

const client = `import "../widgets/routes.tsp";
import "../common/relocate.tsp";

using Azure.ClientGenerator.Core;

@@clientName(Widgets.getWidget, "get");
@@clientName(Widgets.getWidget, "fetch_widget", "python");
`;

const patterns = `namespace Azure.AI.Projects;

union FoundryFeaturesOptInKeys {
  widgets_v1_preview: "Widgets=V1Preview",
}

model AgentsPagedResult<T> {
  data: T[];
  last_id?: string;
  has_more: boolean;
}
`;

const relocate = `namespace Azure.AI.Projects.Beta;

interface Widgets {}
@@clientLocation(Azure.AI.Projects.Widgets.getWidget, Widgets);
@@clientLocation(
  Azure.AI.Projects.Widgets.listWidgets,
  Widgets
);
`;

const routes = `import "../common/patterns.tsp";

namespace Azure.AI.Projects;

alias WidgetsPreviewHeader = WithRequiredFoundryPreviewHeader<FoundryFeaturesOptInKeys.widgets_v1_preview>;

/** A widget. Mentions @list and text/event-stream only in documentation. */
model Widget {
  @visibility(Lifecycle.Read)
  id: string;

  name: string;
  size?: int32;
}

union WidgetKind {
  string,
  small: "small",
  large: "large",
}

interface Widgets {
  // A comment with a brace { and a semicolon ; that must not end the operation.
  @get
  @route("/widgets/{widget_name}")
  getWidget is FoundryDataPlaneOperation<
    {
      @path widget_name: string;
    } & WidgetsPreviewHeader,
    Widget
  >;

  @get
  @list
  @route("/widgets")
  listWidgets is FoundryDataPlaneOperation<WidgetsPreviewHeader, AgentsPagedResult<Widget>>;
}
`;

function tree(overrides = {}) {
  const files = {
    "spec/src/client/client.tsp": client,
    "spec/src/common/patterns.tsp": patterns,
    "spec/src/common/relocate.tsp": relocate,
    "spec/src/widgets/routes.tsp": routes,
    ...overrides,
  };
  return new Map(Object.entries(files).filter(([, text]) => text !== undefined));
}

function detect(overrides, options = {}) {
  return detectFromFiles({
    oldFiles: tree(options.before),
    newFiles: tree(overrides),
    root,
    location,
  });
}

const kinds = (result) => result.signals.map((signal) => `${signal.family}/${signal.kind}`).sort();
const summaryOf = (result, kind) => result.signals.find((signal) => signal.kind === kind)?.summary;

test("outlines operations, members, and augments without being misled by comments", () => {
  const outline = outlineTypeSpec(routes);
  assert.deepEqual(
    outline.operations.map((operation) => [
      operation.container,
      operation.name,
      operation.verb,
      operation.route,
      operation.template,
    ]),
    [
      ["Widgets", "getWidget", "get", "/widgets/{widget_name}", "FoundryDataPlaneOperation"],
      ["Widgets", "listWidgets", "get", "/widgets", "FoundryDataPlaneOperation"],
    ],
  );
  const widget = outline.declarations.find((declaration) => declaration.name === "Widget");
  assert.deepEqual(
    widget.members.map((member) => [member.name, member.optional, member.type]),
    [
      ["id", false, "string"],
      ["name", false, "string"],
      ["size", true, "int32"],
    ],
  );
  assert.equal(
    outline.operations[1].decorators.some((decorator) => decorator.name === "list"),
    true,
  );
  assert.equal(
    outline.operations[0].decorators.some((decorator) => decorator.name === "list"),
    false,
  );

  const augments = outlineTypeSpec(relocate).augments;
  assert.deepEqual(
    augments.map((augment) => [augment.name, augment.namespace, augment.args]),
    [
      [
        "clientLocation",
        "Azure.AI.Projects.Beta",
        ["Azure.AI.Projects.Widgets.getWidget", "Widgets"],
      ],
      [
        "clientLocation",
        "Azure.AI.Projects.Beta",
        ["Azure.AI.Projects.Widgets.listWidgets", "Widgets"],
      ],
    ],
  );
});

test("reads qualified decorators, augments after directives, and joined routes", () => {
  const outline = outlineTypeSpec(`namespace Azure.AI.Projects;

alias Paged<T, TOrder = "asc"> = { data: T[]; order: TOrder };

@Http.route("gadgets")
interface Gadgets {
  @Http.post
  @route("items")
  createGadget is FoundryDataPlaneOperation<{}, Widget>;

  @TypeSpec.Http.delete
  @route(":purge")
  purgeGadgets is FoundryDataPlaneOperation<{}, Widget>;
}

#suppress "some-rule" "A directive before an augment."
@@scope(Gadgets.purgeGadgets, "!(python, javascript)");
`);
  assert.deepEqual(
    outline.operations.map((operation) => [operation.name, operation.verb, operation.route]),
    [
      ["createGadget", "post", "/gadgets/items"],
      ["purgeGadgets", "delete", "/gadgets:purge"],
    ],
  );
  assert.deepEqual(
    outline.augments.map((augment) => [augment.name, augment.args]),
    [["scope", ["Gadgets.purgeGadgets", '"!(python, javascript)"']]],
  );
  assert.equal(
    outline.declarations.find((declaration) => declaration.name === "Paged").value,
    "{ data: T[]; order: TOrder }",
  );
});

test("an unchanged spec produces no signals", () => {
  assert.deepEqual(detect({}).signals, []);
});

test("describes a new operation by where it lands in the client and what it needs", () => {
  const result = detect({
    "spec/src/widgets/routes.tsp": routes.replace(
      /\n}\n$/,
      `
  @post
  @route("/widgets/{widget_name}/jobs")
  @pollingOperation(Widgets.getWidget)
  createWidgetJob is FoundryDataPlaneRequiredPreviewOperation<
    FoundryFeaturesOptInKeys.widgets_v1_preview,
    {
      @path widget_name: string;
      @body job: Widget;
    },
    Widget
  >;
}
`,
    ),
    "spec/src/common/relocate.tsp": `${relocate}@@clientLocation(Azure.AI.Projects.Widgets.createWidgetJob, Widgets);\n`,
    "spec/src/client/client.tsp": `${client}@@clientName(Widgets.createWidgetJob, "create_job");\n`,
  });
  assert.deepEqual(kinds(result), [
    "client-wiring/operations-added",
    "lro-poller/long-running",
    "model-shape/read-only-required-in-request",
    "preview-header/preview-required",
  ]);
  assert.equal(
    summaryOf(result, "operations-added"),
    "New operations in `beta.widgets`: `createJob` (POST /widgets/{widget_name}/jobs).",
  );
  assert.match(
    summaryOf(result, "preview-required"),
    /required preview opt-in \(`Widgets=V1Preview`\): `createJob`/,
  );
  assert.match(
    summaryOf(result, "read-only-required-in-request"),
    /`createJob` takes Widget \(id\)/,
  );
});

test("reports a beta-to-root promotion and the retired preview opt-in", () => {
  const result = detect({
    "spec/src/common/relocate.tsp": "namespace Azure.AI.Projects.Beta;\n",
    "spec/src/widgets/routes.tsp": routes
      .replace(/alias WidgetsPreviewHeader[^\n]*\n/, "")
      .replace(" & WidgetsPreviewHeader", "")
      .replace(
        "FoundryDataPlaneOperation<WidgetsPreviewHeader, ",
        "FoundryDataPlaneOperation<{}, ",
      ),
  });
  assert.deepEqual(kinds(result), [
    "client-wiring/operations-promoted",
    "preview-header/preview-retired",
  ]);
  assert.equal(
    summaryOf(result, "operations-promoted"),
    "Operations promoted from `beta.widgets` to `widgets`: `get`, `listWidgets`.",
  );
  assert.equal(
    summaryOf(result, "preview-retired"),
    "Preview opt-in changed in `widgets` (`required Widgets=V1Preview` → none): `get`, `listWidgets`.",
  );
});

test("ignores operations the JavaScript client never emits", () => {
  const hidden = `namespace Azure.AI.Projects;

@removed(Versions.v1)
interface Hidden {
  @get
  @route("/hidden")
  peek is FoundryDataPlaneOperation<{}, Widget>;
}
`;
  const upstream = `namespace OpenAI;

interface Assistants {
  @get
  @route("/assistants")
  listAssistants is OpenAIOperation<{}, Widget>;
}
`;
  const imported = `${client}import "../hidden/routes.tsp";\nimport "../openai/routes.tsp";\n`;
  const result = detectFromFiles({
    oldFiles: tree(),
    newFiles: tree({
      "spec/src/client/client.tsp": imported,
      "spec/src/hidden/routes.tsp": hidden,
      "spec/src/openai/routes.tsp": upstream,
      "spec/src/unused/routes.tsp": hidden
        .replace("Hidden", "Unused")
        .replace("@removed(Versions.v1)\n", ""),
    }),
    root,
    location: [...location, "spec/src/hidden", "spec/src/openai"],
  });
  assert.deepEqual(result.signals, []);
  assert.deepEqual(result.ignoredFiles, ["spec/src/unused/routes.tsp"]);

  const excluded = detect({
    "spec/src/client/client.tsp": `${client}@@scope(Widgets.listWidgets, "!(python, javascript)");\n`,
  });
  assert.deepEqual(kinds(excluded), ["client-wiring/operations-hidden"]);
  assert.match(
    summaryOf(excluded, "operations-hidden"),
    /excluded from JavaScript by `@@scope`\): `listWidgets`/,
  );

  // The JavaScript emitter still generates an operation that is internal.
  const internal = detect({
    "spec/src/client/client.tsp": `${client}@@access(Widgets.listWidgets, Access.internal);\n`,
  });
  assert.deepEqual(internal.signals, []);
});

test("a body is found behind a qualified decorator and other decorators", () => {
  const result = detect({
    "spec/src/widgets/routes.tsp": routes.replace(
      /\n}\n$/,
      `
  @Http.put
  @route("/widgets/{widget_name}")
  replaceWidget is FoundryDataPlaneOperation<
    {
      @path widget_name: string;
      @Http.bodyRoot
      @TypeSpec.OpenAPI.extension("x-example", #{ nested: (true) })
      widget: Widget;
    },
    Widget
  >;
}
`,
    ),
  });
  assert.deepEqual(kinds(result), [
    "client-wiring/client-group-added",
    "model-shape/read-only-required-in-request",
  ]);
  assert.match(summaryOf(result, "client-group-added"), /`replaceWidget` \(PUT \/widgets\//);
  assert.match(
    summaryOf(result, "read-only-required-in-request"),
    /`replaceWidget` takes Widget \(id\)/,
  );
});

test("names an operation called delete only when the spec names it for JavaScript", () => {
  const withDelete = {
    "spec/src/widgets/routes.tsp": routes.replace(
      /\n}\n$/,
      `
  @delete
  @route("/widgets/{widget_name}")
  delete is FoundryDataPlaneOperation<{ @path widget_name: string }, void>;
}
`,
    ),
  };
  const unnamed = detect(withDelete);
  assert.deepEqual(kinds(unnamed), [
    "client-wiring/client-group-added",
    "naming/reserved-method-name",
  ]);
  assert.match(summaryOf(unnamed, "reserved-method-name"), /`delete` in `widgets`\.$/);

  const named = detect({
    ...withDelete,
    "spec/src/client/client.tsp": `${client}@@clientName(Widgets.delete, "delete", "javascript");\n`,
  });
  assert.deepEqual(kinds(named), ["client-wiring/client-group-added"]);
});

test("flags an imported directory that tsp-location does not list", () => {
  const gadgets = `namespace Azure.AI.Projects;

interface Gadgets {
  @get
  @route("/gadgets")
  listGadgets is FoundryDataPlaneOperation<{}, Widget>;
}
`;
  const result = detect({
    "spec/src/client/client.tsp": `${client}import "../gadgets/routes.tsp";\n`,
    "spec/src/gadgets/routes.tsp": gadgets,
  });
  assert.deepEqual(kinds(result), [
    "client-wiring/client-group-added",
    "spec-input/directory-not-listed",
  ]);
  assert.match(
    summaryOf(result, "directory-not-listed"),
    /`src\/gadgets` \(`routes\.tsp`\) is imported by the client/,
  );
  assert.equal(
    summaryOf(result, "client-group-added"),
    "New client group `gadgets` with operations: `listGadgets` (GET /gadgets).",
  );

  // Staged sources hold only listed directories, so an unlisted import is simply absent.
  const unstaged = detect({
    "spec/src/client/client.tsp": `${client}import "../gadgets/routes.tsp";\n`,
  });
  assert.deepEqual(kinds(unstaged), ["spec-input/import-not-available"]);
  assert.match(
    summaryOf(unstaged, "import-not-available"),
    /`src\/gadgets` \(`routes\.tsp`\) is imported by `client\.tsp` but is not among the TypeSpec sources, and is not listed/,
  );
});

test("compares two commits of a blobless spec clone", (t) => {
  const directory = mkdtempSync(join(tmpdir(), "ai-projects-signals-"));
  t.after(() => rmSync(directory, { recursive: true, force: true }));
  const git = (cwd, ...args) =>
    execFileSync("git", ["-c", "user.name=Test", "-c", "user.email=test@example.com", ...args], {
      cwd,
      encoding: "utf8",
    }).trim();
  const origin = join(directory, "origin");
  mkdirSync(origin);
  git(origin, "init", "--quiet", "--initial-branch=main");
  git(origin, "config", "uploadpack.allowFilter", "true");
  git(origin, "config", "uploadpack.allowAnySHA1InWant", "true");
  const commit = (files, message) => {
    for (const [file, text] of files) {
      mkdirSync(dirname(join(origin, file)), { recursive: true });
      writeFileSync(join(origin, file), text);
    }
    git(origin, "add", ".");
    git(origin, "commit", "--quiet", "-m", message);
    return git(origin, "rev-parse", "HEAD");
  };
  const from = commit(tree(), "Base spec");
  const to = commit(
    tree({ "spec/src/common/relocate.tsp": "namespace Azure.AI.Projects.Beta;\n" }),
    "Promote widgets",
  );
  const clone = join(directory, "clone");
  git(
    directory,
    "clone",
    "--quiet",
    "--no-checkout",
    "--filter=blob:none",
    pathToFileURL(origin).href,
    clone,
  );

  // With lazy fetching off, the comparison succeeds only if the missing blobs were fetched up front.
  const lazy = process.env.GIT_NO_LAZY_FETCH;
  process.env.GIT_NO_LAZY_FETCH = "1";
  t.after(() => {
    if (lazy === undefined) delete process.env.GIT_NO_LAZY_FETCH;
    else process.env.GIT_NO_LAZY_FETCH = lazy;
  });
  const result = detectFromRepository({ repo: clone, from, to, root, location });
  assert.deepEqual(kinds(result), ["client-wiring/operations-promoted"]);
  assert.deepEqual(result.changedFiles, ["spec/src/common/relocate.tsp"]);
});

test("operation templates reach the client only through the operations built on them", () => {
  const templates = `
op FoundryDataPlaneOperation<Params, Response>(...Params): Response;

alias JobCreateParameters<TJob> = {
  @body job: TJob;
};

@post
op postJob<TJob, TParams = JobCreateParameters<TJob>, TResponse = TJob> is FoundryDataPlaneOperation<TParams, TResponse>;

interface VersionedOperations<TEntity extends {}> {
  @get
  @list
  listVersions is FoundryDataPlaneOperation<{}, Azure.Core.Page<TEntity>>;

  @get
  getVersion is FoundryDataPlaneOperation<{ @path version: string }, TEntity>;
}
`;
  const withTemplates = { "spec/src/common/patterns.tsp": `${patterns}${templates}` };
  assert.deepEqual(detect(withTemplates).signals, []);

  const gadgets = `
interface Gadgets extends VersionedOperations<Widget> {
  @route("/gadgets/jobs")
  createGadgetJob is postJob<Widget>;
}
`;
  const withGadgets = { ...withTemplates, "spec/src/widgets/routes.tsp": `${routes}${gadgets}` };
  const inherited = detect(withGadgets, { before: withTemplates });
  assert.deepEqual(kinds(inherited), [
    "client-wiring/client-group-added",
    "model-shape/read-only-required-in-request",
    "paging/list-next-link",
  ]);
  assert.equal(
    summaryOf(inherited, "client-group-added"),
    "New client group `gadgets` with operations: `createGadgetJob` (POST /gadgets/jobs), `listVersions`, `getVersion`.",
  );
  assert.match(summaryOf(inherited, "list-next-link"), /in `gadgets`: `listVersions`/);
  assert.match(
    summaryOf(inherited, "read-only-required-in-request"),
    /`createGadgetJob` takes Widget \(id\)/,
  );

  // A template change is reported once, and on each operation whose emitted signature it changes.
  const changed = detect(
    {
      ...withGadgets,
      "spec/src/common/patterns.tsp": `${patterns}${templates}`
        .replace("@body job: TJob;", "@body body: TJob;")
        .replace("@post\nop postJob", "@put\nop postJob"),
    },
    { before: withGadgets },
  );
  assert.deepEqual(kinds(changed), [
    "changed-contract/operation-templates-changed",
    "client-wiring/route-changed",
    "naming/body-parameter-renamed",
  ]);
  assert.match(
    summaryOf(changed, "operation-templates-changed"),
    /inherits the change: `postJob`\./,
  );
  assert.match(
    summaryOf(changed, "route-changed"),
    /`createGadgetJob` \(POST \/gadgets\/jobs → PUT \/gadgets\/jobs\)/,
  );
  assert.match(
    summaryOf(changed, "body-parameter-renamed"),
    /in `gadgets`: `createGadgetJob` \(`job` → `body`\)/,
  );
});

test("a response body is not mistaken for a request body", () => {
  const result = detect({
    "spec/src/widgets/routes.tsp": routes.replace(
      /\n}\n$/,
      `
  @patch
  @route("/widgets/{widget_name}")
  updateWidget is FoundryDataPlaneOperation<
    {
      @path widget_name: string;
      @body body: WidgetUpdate;
    },
    WidgetResponse
  >;

  @post
  @route("/widgets/{widget_name}:refresh")
  refreshWidget(@path widget_name: string): { @body body: Widget };
}

alias WidgetResponse = {
  @bodyRoot body: Widget;
  @header etag: string;
};

model WidgetUpdate {
  name?: string;
}
`,
    ),
  });
  // The fixture relocates the existing operations to beta, so these two start the root group.
  assert.deepEqual(kinds(result), ["client-wiring/client-group-added"]);
  assert.match(
    summaryOf(result, "client-group-added"),
    /`widgets` with operations: `updateWidget` \(PATCH /,
  );
});

test("recognizes a response that is bytes itself as a binary body", () => {
  const result = detect({
    "spec/src/widgets/routes.tsp": routes.replace(
      /\n}\n$/,
      `
  @get
  @route("/widgets/{widget_name}/content")
  downloadWidget is FoundryDataPlaneOperation<{ @path widget_name: string }, bytes>;
}
`,
    ),
  });
  assert.deepEqual(kinds(result), ["client-wiring/client-group-added", "stream-binary/binary"]);
  assert.match(summaryOf(result, "binary"), /in `widgets` with a binary body: `downloadWidget`/);
});

test("distinguishes renames from additions and removals", () => {
  const renamedPath = detect({
    "spec/src/widgets/routes.tsp": routes.replaceAll("widget_name", "name"),
  });
  assert.deepEqual(kinds(renamedPath), ["naming/path-parameter-renamed"]);
  assert.match(summaryOf(renamedPath, "path-parameter-renamed"), /`get` \(`widgetName` → `name`\)/);

  const renamedOperation = detect({
    "spec/src/widgets/routes.tsp": routes.replace("getWidget is", "fetchWidget is"),
    "spec/src/common/relocate.tsp": relocate.replace("Widgets.getWidget", "Widgets.fetchWidget"),
  });
  assert.deepEqual(kinds(renamedOperation), ["naming/operation-renamed"]);
  assert.match(summaryOf(renamedOperation, "operation-renamed"), /`get` → `fetchWidget`/);

  const pinned = detect({
    "spec/src/client/client.tsp": `${client}@@clientName(Widgets.listWidgets, "listWidgets", "javascript");\n`,
  });
  assert.deepEqual(kinds(pinned), ["naming/client-name-declared"]);

  const otherLanguage = detect({
    "spec/src/client/client.tsp": `${client}@@clientName(Widgets.listWidgets, "list_all", "python");\n`,
  });
  assert.deepEqual(otherLanguage.signals, []);

  // A JavaScript-scoped name outranks the unscoped one, even when the unscoped one comes later.
  const scoped = detect({
    "spec/src/client/client.tsp": client.replace(
      '@@clientName(Widgets.getWidget, "get");',
      '@@clientName(Widgets.getWidget, "retrieve", "javascript");\n@@clientName(Widgets.getWidget, "get");',
    ),
  });
  assert.deepEqual(kinds(scoped), ["naming/operation-renamed"]);
  assert.match(summaryOf(scoped, "operation-renamed"), /`get` → `retrieve`/);
});

test("reports declaration changes that the additions-only model policy must review", () => {
  const result = detect({
    "spec/src/widgets/routes.tsp": routes
      .replace("  size?: int32;\n", "  payload?: unknown;\n")
      .replace("  name: string;", "  name?: string;")
      .replace('  large: "large",\n', "")
      .replace("  string,\n", ""),
    "spec/src/common/patterns.tsp": patterns.replace(
      'widgets_v1_preview: "Widgets=V1Preview"',
      'widgets_v2_preview: "Widgets=V2Preview"',
    ),
  });
  assert.deepEqual(kinds(result), [
    "compat-alias/properties-removed",
    "model-shape/requiredness-changed",
    "model-shape/union-openness-changed",
    "model-shape/untyped-properties",
    "preview-header/feature-flag-version-increment",
    "preview-header/preview-changed",
  ]);
  assert.match(
    summaryOf(result, "feature-flag-version-increment"),
    /`Widgets=V1Preview` → `Widgets=V2Preview`/,
  );
  assert.match(summaryOf(result, "properties-removed"), /`Widget` \(`size`\)/);
  assert.match(summaryOf(result, "untyped-properties"), /`Widget\.payload`/);

  const renamed = detect({
    "spec/src/widgets/routes.tsp": routes.replaceAll(/\bWidget\b(?!s)/g, "Gizmo"),
  });
  assert.match(summaryOf(renamed, "declarations-renamed"), /`Widget` → `Gizmo`/);
});

test("routes realtime protocol changes to the hand-written clients", () => {
  const protocol = `namespace Azure.AI.Projects;

union VoiceAgentServerEvent {
  session_created: SessionCreated,
}

interface VoiceAgentWebSocket {
  @get
  @route("/voice")
  connectVoiceAgent is FoundryDataPlaneOperation<{ @query agent_version?: string }, {}>;
}
`;
  const before = {
    "spec/src/client/client.tsp": `${client}import "../voice/protocol.tsp";\n@@scope(VoiceAgentWebSocket.connectVoiceAgent, "!(python, javascript)");\n`,
    "spec/src/voice/protocol.tsp": protocol,
  };
  const result = detectFromFiles({
    oldFiles: tree(before),
    newFiles: tree({
      ...before,
      "spec/src/voice/protocol.tsp": protocol
        .replace(
          "session_created: SessionCreated,",
          "session_created: SessionCreated,\n  audio_started: AudioStarted,",
        )
        .replace(
          "@query agent_version?: string",
          "@query agent_version?: string; @query transport?: string",
        ),
    }),
    root,
    location: [...location, "spec/src/voice"],
  });
  assert.deepEqual(kinds(result), [
    "realtime-live/event-union-changed",
    "realtime-live/websocket-contract-changed",
  ]);
  assert.equal(
    summaryOf(result, "event-union-changed"),
    "Realtime event union `VoiceAgentServerEvent` changed: added `audio_started`.",
  );
});

test("a diff with the target sources is compared exactly, including operations outside every hunk", () => {
  const diff = `diff --git a/spec/src/common/relocate.tsp b/spec/src/common/relocate.tsp
index 1111111..2222222 100644
--- a/spec/src/common/relocate.tsp
+++ b/spec/src/common/relocate.tsp
@@ -3,6 +2,0 @@ namespace Azure.AI.Projects.Beta;
-interface Widgets {}
-@@clientLocation(Azure.AI.Projects.Widgets.getWidget, Widgets);
-@@clientLocation(
-  Azure.AI.Projects.Widgets.listWidgets,
-  Widgets
-);
`;
  const specFiles = tree({
    "spec/src/common/relocate.tsp": "namespace Azure.AI.Projects.Beta;\n\n",
  });
  const result = detectFromDiff({ diff, specFiles, root, location });
  assert.deepEqual(kinds(result), ["client-wiring/operations-promoted"]);
  assert.equal(
    summaryOf(result, "operations-promoted"),
    "Operations promoted from `beta.widgets` to `widgets`: `get`, `listWidgets`.",
  );
  assert.deepEqual(result.changedFiles, ["spec/src/common/relocate.tsp"]);

  const worklist = renderMarkdown(result, { title: "example", root });
  assert.match(worklist, /^# Customization signals: example/);
  assert.match(
    worklist,
    /Recipe: `\.github\/skills\/author-customizations\/references\/client-wiring\.md`/,
  );
  assert.match(worklist, /_src\/widgets\/routes\.tsp:\d+_ `operations-promoted`/);
});

test("a diff without the target sources is read hunk by hunk", () => {
  const diff = `diff --git a/spec/src/widgets/routes.tsp b/spec/src/widgets/routes.tsp
--- a/spec/src/widgets/routes.tsp
+++ b/spec/src/widgets/routes.tsp
@@ -41,4 +41,4 @@ interface Widgets {
   @get
-  @list
   @route("/widgets")
-  listWidgets is FoundryDataPlaneOperation<WidgetsPreviewHeader, AgentsPagedResult<Widget>>;
+  @pollingOperation(Widgets.getWidget)
+  listWidgets is FoundryDataPlaneOperation<WidgetsPreviewHeader, Widget>;
`;
  const files = parseUnifiedDiff(diff);
  assert.equal(files.length, 1);
  assert.equal(files[0].hunks[0].context, "interface Widgets {");
  const result = detectFromDiff({ diff, root, location });
  assert.deepEqual(kinds(result), ["lro-poller/long-running-introduced", "paging/paging-changed"]);
  assert.match(summaryOf(result, "paging-changed"), /\(cursor → none\): `listWidgets`/);

  // The fixture tree is the diff's base, not its target, so reversing the diff must fail loudly.
  assert.throws(
    () => detectFromDiff({ diff, specFiles: tree(), root, location }),
    /routes\.tsp does not match the diff at line 41; --spec-dir must hold the diff's target commit/,
  );
});

test("reads language scopes and tsp-location entries", () => {
  assert.equal(appliesToJavaScript(undefined), true);
  assert.equal(appliesToJavaScript('"javascript"'), true);
  assert.equal(appliesToJavaScript('"python, javascript"'), true);
  assert.equal(appliesToJavaScript('"python"'), false);
  assert.equal(appliesToJavaScript('"!csharp"'), true);
  assert.equal(appliesToJavaScript('"!(python, javascript)"'), false);
  assert.equal(appliesToJavaScript('"!python, !javascript"'), false);

  assert.deepEqual(
    readTspLocation(
      [
        "directory: specification/x/src/client",
        "commit: 0000000000000000000000000000000000000000",
        "repo: Azure/azure-rest-api-specs",
        "additionalDirectories: ",
        "  - specification/x/src/agents",
        "  - specification/x/src/common/servicepatterns.tsp",
        "",
      ].join("\n"),
    ),
    [
      "specification/x/src/client",
      "specification/x/src/agents",
      "specification/x/src/common/servicepatterns.tsp",
    ],
  );
});
