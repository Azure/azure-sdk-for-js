// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

// A tolerant structural outline of TypeSpec source. It is not a compiler: it
// records the declarations, interface operations, model properties, union
// variants, imports, and augment decorators that the signal detector compares.
// Unknown syntax is skipped rather than reported.

const blockKeywords = /^(model|interface|union|enum|scalar|namespace)\b/;
const verbs = new Set(["get", "post", "put", "patch", "delete", "head"]);

/**
 * Blank comments (and, for `code`, string contents) while preserving offsets
 * and line breaks, so structure can be scanned without a tokenizer.
 */
export function maskTypeSpec(text) {
  const code = [];
  const plain = [];
  const n = text.length;
  const keep = (from, to) => {
    for (let k = from; k < to; k++) {
      code.push(text[k]);
      plain.push(text[k]);
    }
  };
  const blank = (from, to, target) => {
    for (let k = from; k < to; k++)
      target.push(text[k] === "\n" || text[k] === "\r" ? text[k] : " ");
  };
  let i = 0;
  while (i < n) {
    const c = text[i];
    const d = text[i + 1];
    if (c === "/" && (d === "/" || d === "*")) {
      let end = d === "/" ? text.indexOf("\n", i) : text.indexOf("*/", i + 2);
      end = end === -1 ? n : d === "/" ? end : end + 2;
      blank(i, end, code);
      blank(i, end, plain);
      i = end;
      continue;
    }
    if (c === '"') {
      const triple = text.startsWith('"""', i);
      let end;
      if (triple) {
        end = text.indexOf('"""', i + 3);
        end = end === -1 ? n : end + 3;
      } else {
        end = i + 1;
        while (end < n && text[end] !== '"' && text[end] !== "\n")
          end += text[end] === "\\" ? 2 : 1;
        end = Math.min(end + 1, n);
      }
      code.push('"');
      blank(i + 1, end - 1, code);
      if (end - 1 > i) code.push(text[end - 1] === '"' ? '"' : " ");
      for (let k = i; k < end; k++) plain.push(text[k]);
      i = end;
      continue;
    }
    keep(i, i + 1);
    i++;
  }
  return { code: code.join(""), plain: plain.join("") };
}

function lineIndex(text) {
  const starts = [0];
  for (let i = 0; i < text.length; i++) if (text[i] === "\n") starts.push(i + 1);
  return (offset) => {
    let low = 0;
    let high = starts.length - 1;
    while (low < high) {
      const mid = (low + high + 1) >> 1;
      if (starts[mid] <= offset) low = mid;
      else high = mid - 1;
    }
    return low + 1;
  };
}

/** Leading decorators and `#directive` lines of an item; returns where its head begins. */
function readLeading(code, start, end) {
  const decorators = [];
  let i = start;
  for (;;) {
    while (i < end && /\s/.test(code[i])) i++;
    if (code[i] === "#" && /[a-z]/i.test(code[i + 1] ?? "")) {
      const newline = code.indexOf("\n", i);
      i = newline === -1 || newline > end ? end : newline + 1;
      continue;
    }
    if (code[i] === "@" && code[i + 1] !== "@") {
      let j = i + 1;
      while (j < end && /[\w.]/.test(code[j])) j++;
      const name = code.slice(i + 1, j);
      let k = j;
      while (k < end && (code[k] === " " || code[k] === "\t")) k++;
      let argStart = -1;
      let argEnd = -1;
      if (code[k] === "(") {
        let depth = 0;
        let m = k;
        for (; m < end; m++) {
          if (code[m] === "(") depth++;
          else if (code[m] === ")" && --depth === 0) break;
        }
        argStart = k + 1;
        argEnd = m;
        i = Math.min(m + 1, end);
      } else {
        i = j;
      }
      decorators.push({ name, argStart, argEnd });
      continue;
    }
    return { decorators, headStart: i };
  }
}

function isBlockHead(code, start, end) {
  return blockKeywords.test(code.slice(readLeading(code, start, end).headStart, end));
}

/**
 * Split a region into items. An item ends at a top-level `;`, or at the `}`
 * closing the body of a model/interface/union/enum/scalar/namespace.
 */
function splitItems(code, start, end, separators = ";") {
  const items = [];
  let itemStart = -1;
  let bodyStart = -1;
  let paren = 0;
  let bracket = 0;
  let angle = 0;
  let brace = 0;
  const push = (to, extra = {}) => {
    if (itemStart !== -1 && code.slice(itemStart, to).trim())
      items.push({ start: itemStart, end: to, ...extra });
    itemStart = -1;
    bodyStart = -1;
  };
  for (let i = start; i < end; i++) {
    const c = code[i];
    if (itemStart === -1) {
      if (/\s/.test(c)) continue;
      if (c === "}") continue; // Unbalanced close in a fragment: ignore and keep scanning.
      itemStart = i;
    }
    const top = paren === 0 && bracket === 0 && angle === 0;
    if (c === "(") paren++;
    else if (c === ")") paren = Math.max(0, paren - 1);
    else if (c === "[") bracket++;
    else if (c === "]") bracket = Math.max(0, bracket - 1);
    else if (c === "<") angle++;
    else if (c === ">") angle = Math.max(0, angle - 1);
    else if (c === "{") {
      if (brace === 0 && top && bodyStart === -1 && isBlockHead(code, itemStart, i))
        bodyStart = i + 1;
      brace++;
    } else if (c === "}") {
      if (brace === 0) {
        push(i);
        continue;
      }
      brace--;
      if (brace === 0 && top && bodyStart !== -1) push(i + 1, { bodyStart, bodyEnd: i });
    } else if (separators.includes(c) && top && brace === 0) {
      push(i + 1);
    }
  }
  if (itemStart !== -1) {
    push(end, bodyStart === -1 ? { open: true } : { bodyStart, bodyEnd: end, open: true });
  }
  return items;
}

function splitTopLevel(code, start, end) {
  const parts = [];
  let depth = 0;
  let from = start;
  for (let i = start; i < end; i++) {
    const c = code[i];
    if ("([{<".includes(c)) depth++;
    else if (")]}>".includes(c)) depth = Math.max(0, depth - 1);
    else if (c === "," && depth === 0) {
      parts.push([from, i]);
      from = i + 1;
    }
  }
  if (code.slice(from, end).trim()) parts.push([from, end]);
  return parts;
}

const squash = (value) => value.replace(/\s+/g, " ").trim();
const unquote = (value) => value.replace(/^["`]|["`]$/g, "");
const firstString = (value) => value.match(/"([^"]*)"/)?.[1] ?? "";
const tail = (value) => value.split(".").at(-1);

/** Decorators by their last name segment, so `@Http.bodyRoot` and `@bodyRoot` read alike. */
function decoratorList(source, leading) {
  return leading.decorators.map((decorator) => ({
    name: tail(decorator.name),
    args:
      decorator.argStart === -1
        ? ""
        : squash(source.plain.slice(decorator.argStart, decorator.argEnd)),
  }));
}

/** Join an interface route and an operation route the way the HTTP library does. */
function joinRoute(prefix, route) {
  const base = (prefix ?? "").replace(/\/+$/, "");
  const joined = !base || /^[/:]|^\{[/?&#.;]/.test(route) ? `${base}${route}` : `${base}/${route}`;
  return joined.startsWith("/") ? joined : `/${joined}`;
}

/** Offset of the `=` that starts an alias or const value, past any defaults in its template parameters. */
function assignmentIndex(code) {
  let depth = 0;
  for (let i = 0; i < code.length; i++) {
    if (code[i] === "<") depth++;
    else if (code[i] === ">") depth = Math.max(0, depth - 1);
    else if (code[i] === "=" && depth === 0) return i;
  }
  return -1;
}

function parseMembers(source, start, end, kind, lineOf) {
  const { code, plain, text } = source;
  const members = [];
  for (const item of splitItems(code, start, end, kind === "model" ? ";" : ";,")) {
    const leading = readLeading(code, item.start, item.end);
    const head = squash(plain.slice(leading.headStart, item.end)).replace(/[;,]$/, "").trim();
    if (!head) continue;
    const decorators = decoratorList(source, leading);
    const base = {
      line: lineOf(leading.headStart),
      decorators,
      documented:
        text.slice(item.start, leading.headStart).includes("/**") ||
        decorators.some((decorator) => decorator.name === "doc"),
    };
    if (kind === "model") {
      if (head.startsWith("...")) {
        members.push({ ...base, name: head, spread: true, type: head.slice(3).trim() });
        continue;
      }
      const match = head.match(/^("[^"]*"|`[^`]*`|[A-Za-z_$][\w$-]*)\s*(\?)?\s*:\s*([\s\S]*)$/);
      if (match) {
        members.push({
          ...base,
          name: unquote(match[1]),
          optional: Boolean(match[2]),
          type: squash(match[3]),
        });
      }
      continue;
    }
    const match = head.match(/^("[^"]*"|`[^`]*`|[A-Za-z_$][\w$]*)\s*:\s*([\s\S]+)$/);
    members.push(
      match
        ? { ...base, name: unquote(match[1]), type: squash(match[2]) }
        : { ...base, name: head, type: head },
    );
  }
  return members;
}

/** The interfaces an interface extends, skipping `extends` constraints on its own template parameters. */
function baseInterfaces(head, nameEnd) {
  let rest = head.slice(nameEnd).trimStart();
  if (rest.startsWith("<")) {
    let depth = 0;
    let i = 0;
    for (; i < rest.length; i++) {
      if (rest[i] === "<") depth++;
      else if (rest[i] === ">" && --depth === 0) break;
    }
    rest = rest.slice(i + 1).trimStart();
  }
  const list = rest.match(/^extends\s+([\s\S]+)$/)?.[1];
  if (!list) return [];
  return splitTopLevel(list, 0, list.length)
    .map(([from, to]) =>
      tail(
        list
          .slice(from, to)
          .trim()
          .match(/^[\w.]+/)?.[0] ?? "",
      ),
    )
    .filter(Boolean);
}

function operationFrom(source, item, leading, scope, lineOf) {
  const { code, plain } = source;
  const head = code.slice(leading.headStart, item.end);
  const match = head.match(/^(?:op\s+)?([A-Za-z_$][\w$]*)\s*(is\b|\(|<)/);
  if (!match) return undefined;
  const decorators = decoratorList(source, leading);
  const route = decorators.find((decorator) => decorator.name === "route");
  return {
    container: scope.name,
    namespace: scope.namespace ?? "",
    name: match[1],
    // A template declares its own parameters, or belongs to an interface that does. It reaches
    // the client only through the operations that instantiate it or the interfaces that extend it.
    generic: match[2] === "<" || Boolean(scope.generic),
    inInterface: scope.kind === "interface",
    line: lineOf(leading.headStart),
    decorators,
    containerDecorators: scope.decorators ?? [],
    verb: decorators.find((decorator) => verbs.has(decorator.name))?.name,
    route: route ? joinRoute(scope.route, firstString(route.args)) : undefined,
    template: head.match(/\bis\s+([\w.]+)/)?.[1],
    code: squash(code.slice(item.start, item.end)),
    plain: squash(plain.slice(item.start, item.end)),
  };
}

function parseStatements(source, start, end, scope, outline, lineOf) {
  const { code, plain } = source;
  let namespace = scope.namespace;
  for (const item of splitItems(code, start, end)) {
    if (scope.kind === "interface") {
      const operation = operationFrom(
        source,
        item,
        readLeading(code, item.start, item.end),
        scope,
        lineOf,
      );
      if (operation) outline.operations.push(operation);
      continue;
    }
    // A directive such as `#suppress` can precede any statement, including an augment.
    const leading = readLeading(code, item.start, item.end);
    if (code.startsWith("@@", leading.headStart)) {
      const open = code.indexOf("(", leading.headStart);
      const close = code.lastIndexOf(")", item.end);
      const name = code.slice(leading.headStart + 2, open === -1 ? item.end : open).trim();
      if (open !== -1 && close > open) {
        outline.augments.push({
          name,
          namespace,
          args: splitTopLevel(code, open + 1, close).map(([from, to]) =>
            squash(plain.slice(from, to)),
          ),
          line: lineOf(leading.headStart),
        });
      }
      continue;
    }
    const headEnd = item.bodyStart === undefined ? item.end : item.bodyStart - 1;
    const head = squash(code.slice(leading.headStart, headEnd));
    const line = lineOf(leading.headStart);
    const decorators = decoratorList(source, leading);
    let match;
    if ((match = head.match(/^import\b/))) {
      const target = plain.slice(leading.headStart, item.end).match(/"([^"]+)"/)?.[1];
      if (target) outline.imports.push({ path: target, line });
    } else if ((match = head.match(/^namespace\s+([\w.]+)/))) {
      if (item.bodyStart === undefined) {
        namespace = match[1];
        if (scope.kind === "file") outline.namespace = namespace;
      } else {
        const nested = namespace ? `${namespace}.${match[1]}` : match[1];
        parseStatements(
          source,
          item.bodyStart,
          item.bodyEnd,
          { kind: "namespace", name: tail(nested), namespace: nested },
          outline,
          lineOf,
        );
      }
    } else if ((match = head.match(/^(model|interface|union|enum|scalar)\s+([A-Za-z_$][\w$]*)/))) {
      const [, kind, name] = match;
      const declaration = { kind, name, namespace, line, decorators, head, members: [] };
      if (kind === "interface") {
        declaration.generic = head.slice(match[0].length).trimStart().startsWith("<");
        declaration.extends = baseInterfaces(head, match[0].length);
      }
      if (kind === "interface" && item.bodyStart !== undefined) {
        const route = decorators.find((decorator) => decorator.name === "route");
        declaration.empty = !code.slice(item.bodyStart, item.bodyEnd).trim();
        parseStatements(
          source,
          item.bodyStart,
          item.bodyEnd,
          {
            kind,
            name,
            namespace,
            decorators,
            route: route ? firstString(route.args) : "",
            generic: declaration.generic,
          },
          outline,
          lineOf,
        );
      } else if (kind !== "scalar" && item.bodyStart !== undefined) {
        declaration.members = parseMembers(source, item.bodyStart, item.bodyEnd, kind, lineOf);
      }
      outline.declarations.push(declaration);
    } else if ((match = head.match(/^(alias|const)\s+([A-Za-z_$][\w$]*)/))) {
      const assignment = assignmentIndex(code.slice(leading.headStart, item.end));
      const value =
        assignment === -1 ? "" : plain.slice(leading.headStart + assignment + 1, item.end);
      outline.declarations.push({
        kind: match[1],
        name: match[2],
        namespace,
        line,
        decorators,
        head,
        members: [],
        value: squash(value).replace(/;$/, ""),
      });
    } else if (/^op\s/.test(head)) {
      const operation = operationFrom(
        source,
        item,
        leading,
        { name: tail(namespace), namespace },
        lineOf,
      );
      if (operation) outline.operations.push(operation);
    }
  }
}

/**
 * Outline TypeSpec source.
 * @param text - A whole file, or a fragment reconstructed from a diff hunk.
 * @param options - For fragments: `container` parses the text as the body of an enclosing
 *   declaration, `namespace` supplies the file-level namespace the fragment does not show, and
 *   `lineOffset` shifts reported lines.
 */
export function outlineTypeSpec(text, { container, namespace = "", lineOffset = 0 } = {}) {
  const prefix = container
    ? `${container.kind} ${container.name}${container.generic ? "<T>" : ""} {\n`
    : "";
  const full = prefix + text;
  const source = { ...maskTypeSpec(full), text: full };
  const baseLine = lineIndex(full);
  const lineOf = (offset) => baseLine(offset) - (prefix ? 1 : 0) + lineOffset;
  const outline = { namespace, imports: [], augments: [], declarations: [], operations: [] };
  parseStatements(source, 0, full.length, { kind: "file", namespace }, outline, lineOf);
  return outline;
}
