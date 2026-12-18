# Reviewer Agents

This repository includes specialized management-plane AI reviewer agents for
Azure ARM SDK pull requests. General cross-domain PR reviews (API design,
performance, dependencies, documentation, security, and testing) are handled by
GitHub Copilot Code Review (CCR) using `.github/skills/code-review/SKILL.md`,
`.github/instructions/reviewer/*.instructions.md`, and the shared checklists in
`.github/prompts/*-review-guidelines.md`.

## Available Agents

| Agent | Label | Focus |
|-------|-------|-------|
| **Mgmt-review** | `mgmt-review-needed` | Management-plane SDKs — API design guidelines, tooling validation |

### On-Demand Analysis Agent

| Agent | Focus |
|-------|-------|
| **Mgmt-breaking-change-analysis** | ARM SDK breaking change analysis — categorizes and traces root causes for PRs migrating from Swagger/AutoRest to TypeSpec/emitter. Invoked on-demand; does not trigger via a PR label. |

## Using Agents on Pull Requests

### Triggering a Review

On GitHub, repository collaborators with label permissions can add the
corresponding **label** to a pull request to request a review. The workflow
authorizes the requester separately; human requesters need **write**, **maintain**,
or **admin** access.

The label-triggered management reviewer uses the shared intake flow described
below and also accepts requests from the explicitly allowlisted
`azure-sdk-automation[bot]`.

To request a management SDK review:

1. Open your pull request on GitHub.
2. If you have permission to manage labels, use the **Labels** sidebar to add
   the `mgmt-review-needed` label.
3. If you do not have label permissions (for example, you're an external
   contributor), leave a comment asking a maintainer to add the label for you.
4. Once the label is applied, the **Mgmt-review** agent will run and post review
   comments directly on the PR.

### Shared Review Intake

Review requests use a split intake, routing, and review flow:

```text
review-needed label
  -> PR Review Intake (pull_request, no repository permissions or checkout)
  -> PR Review Router (workflow_run, trusted code from the default branch)
  -> Selected reviewer (workflow_dispatch, API-only reviews and constrained safe outputs)
```

The router resolves the PR using GitHub's run metadata and commit-to-PR API,
including for fork PRs whose run metadata has an empty `pull_requests` array.
It does not download artifacts or execute PR code. It verifies the originating
workflow, repository, requester, current head SHA, and requested labels before
dispatching the matching reviewer workflow on the default branch. The intake's
`request` job must succeed in the current run attempt; a successful workflow
conclusion with a skipped request job does not activate reviews. If multiple
current PRs share the commit and carry review labels, routing stops before any
dispatch and requires an explicit manual review instead. Labels are
mapped to fixed workflow names in `eng/tools/pr-review/review-request.cjs`, not
to workflow names supplied by the PR.

The intake definition and its job results are not authorization: a PR can change
its workflow YAML. For each pending review label, the router reads GitHub's issue
event history and requires its latest label-change event to be a label addition
by the original run actor's immutable account ID. That event must be at most five
minutes before the run's original creation time, not its runner start or rerun
time. The recorded actor must have the required repository role or reviewer-specific
bot allowance. Stale labels and labels added by other requesters cannot piggyback
on the run. Each matching event ID is passed to its reviewer.

Each reviewer revalidates automatic requests against the same unique PR target
and the same current label-event ID before claiming the request. Removing or
reapplying a label invalidates an already dispatched request; a new label event
requires its own validation. If the intake was delayed beyond the five-minute
event window, reapply the label or use manual dispatch.
Because GitHub does not support conditional label deletion, the worker rechecks
the event immediately before removing the request label and verifies the recorded
removal afterward. If it consumed a replacement request, it restores the missing
label on the current open PR even if new commits arrived, and fails without
starting the review; the requester must reapply the label or
dispatch manually, since the bot's restoration is not review authorization.
When starting, it consumes its request label and replaces it with its in-progress
label (`mgmt-review-needed` -> `mgmt-review-in-progress`). Runs for the
same reviewer and PR are serialized. Duplicate automatic requests skip once
their label has been consumed. Review output is rejected if the PR closes or its
head changes during the review. Reapply the request label or use a manual
dispatch to retry a failed or stale review.

For a manual retry, run **Management Release Assistant** (`mgmt-review.lock.yml`)
from the Actions UI on the default branch, supplying `item_number`. `head_sha` is
optional for manual reviews; when supplied, it must still be the current PR head. Leave
`request_run_id` and `request_event_id` empty: the router supplies these inputs for automatic
requests. Manual reviews do not require the request label.

The intake, router, validation helper, and reviewer workflows must be on the
default branch before this flow can run. Fork workflow approval requirements
still apply to the intake, and `pull_request` events do not run for PRs with merge
conflicts. A maintainer can use manual dispatch in those cases.

The reviewer inspects PR content as data through the GitHub API and does not
check out or execute PR code.

To add another reviewer, extend the intake's label filter and the fixed routing
map in `eng/tools/pr-review/review-request.cjs`, then give that reviewer the same
validated dispatch contract. The bot allowlist is scoped to each reviewer.

### What to Expect

- The agent posts inline review comments on the PR diff (up to 10 comments).
- Each comment includes a **severity** indicator:
  - 🔴 Critical / Breaking / Missing — highest priority to address
  - 🟡 Concern / Design issue — should address when feasible
  - 🔵 Suggestion — nice to have, optional improvement

  These severities are advisory and help authors and maintainers prioritize
  follow-up; they do not by themselves block merging.
- If no issues are found, the agent posts a single summary comment noting that
  no significant issues were identified.

## Using Agents Locally in VS Code

The management agents are also available as **custom agents** in VS Code Copilot
Chat (via Copilot CLI). Their definitions live in `.github/agents/*.agent.md`.

### Prerequisites

- [VS Code](https://code.visualstudio.com/) with the
  [GitHub Copilot](https://marketplace.visualstudio.com/items?itemName=GitHub.copilot)
  and [GitHub Copilot Chat](https://marketplace.visualstudio.com/items?itemName=GitHub.copilot-chat)
  extensions installed.
- The repository must be open as a workspace in VS Code.

### Invoking an Agent

In the Copilot Chat panel, use the `@` prefix to summon an agent by name:

```
@mgmt-review Review this management SDK PR for API design guideline compliance
```

```
@mgmt-breaking-change-analysis Analyze the breaking changes in this ARM migration PR
```

### Available Agent Names

| Chat command | Agent |
|--------------|-------|
| `@mgmt-review` | Management SDK review |
| `@mgmt-breaking-change-analysis` | ARM SDK breaking change analysis (on-demand) |

### Tips

- Agents have access to file reading, code search, and bash tools — they can
  explore the codebase to answer questions.
- You can ask an agent to review specific files, a git diff, or the entire
  branch.
- Agents follow the detailed guidance and references in `.github/prompts/`.
- Agents respect the same scoping rules as in CI: they ignore `src/generated/`,
  `snippets.spec.ts`, formatting issues, and domains outside their expertise.

## Agent Configuration

Agent definitions, review guidelines, and workflow triggers are stored in:

```
.github/
├── agents/                          # Agent identity and checklist
│   ├── mgmt-breaking-change-analysis.agent.md
│   └── mgmt-review.agent.md
├── instructions/reviewer/           # Canonical path-specific reviewer instructions (CCR)
├── prompts/                         # Detailed review and analysis guidance (CCR & mgmt agents)
│   ├── architecture-review-guidelines.md
│   ├── dependency-review-guidelines.md
│   ├── documentation-review-guidelines.md
│   ├── mgmt-breaking-change-analysis-guidelines.md
│   ├── mgmt-breaking-change-patterns.md
│   ├── mgmt-review-guidelines.md
│   ├── performance-review-guidelines.md
│   ├── security-review-guidelines.md
│   └── test-review-guidelines.md
├── skills/code-review/SKILL.md      # General Copilot Code Review (CCR) router
└── workflows/                       # CI workflow triggers
    ├── pr-review-intake.yml          # Unprivileged PR review signal
    ├── pr-review-router.yml          # Trusted label-to-reviewer dispatcher
    └── mgmt-review.md / mgmt-review.lock.yml
```

- **`.github/agents/*.agent.md`** — Defines the agent persona, checklist, scope,
  and output format. Used by both VS Code Copilot Chat and CI workflows.
- **`.github/prompts/*.md`** — Comprehensive review and analysis guidance plus
  supporting references used by Copilot Code Review and the management agents.
  Edit these to update review criteria or analysis behavior.
- **`.github/workflows/*.md`** — Agentic Workflow source files that define the
  CI trigger, permissions, and tools. Compiled to `.lock.yml` via
  `gh aw compile`.
- **`eng/tools/pr-review/review-request.cjs`** — Shared deterministic routing and
  request validation for label-triggered reviewers (`mgmt-review`). Its tests run
  locally with `node --test eng/tools/pr-review/review-request.test.cjs`.
- **`eng/tools/pr-review/ci.yml`** — Tool-owned Azure Pipelines definition for
  the routing tests, following the dev-tool CI pattern. Branch and PR triggers
  are path-filtered to the routing tools and reviewer workflows, rather than
  running in every SDK package's Analyze job. Register a pipeline against this
  YAML file in Azure DevOps to enable automatic runs.

To modify an agent's behavior, edit the corresponding `.agent.md` and/or
guidelines file. For CI trigger changes, edit the workflow `.md` file and
recompile with:

```bash
gh aw compile <agent-name>
```

Declare the publishing job's validation dependency under
`jobs.safe_outputs.needs`, not `safe-outputs.needs`: validation runs before the
agent, whereas the latter marks dependencies as handler-only in the pinned
compiler and clears their values from the agent-side safe-output config.
The routing tests check that both the agent-side and publishing configs retain
the same validated PR number and head SHA.
