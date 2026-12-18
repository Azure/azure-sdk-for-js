import * as parser from "@typescript-eslint/parser";
import * as ruleIds from "../common/models/rules/rule-ids.js";

import {
  AstContext,
  InlineDeclarationNameSetMessage,
  LinterSettings,
  ParseForESLintResult,
  RuleMessage,
} from "./common/types.js";
import { Renderer, marked } from "marked";
import { basename, join, posix, relative, resolve } from "node:path";
import { devConsolelog, toPosixPath } from "../utils/common-utils.js";
import fsExtra from "fs-extra";

import { TSESLint } from "@typescript-eslint/utils";
import ignoreInlineDeclarationsInOperationGroup from "./common/rules/ignore-inline-declarations-in-operation-group.js";
import { glob } from "glob";
import { logger } from "../logging/logger.js";
import { Project, ScriptTarget, SourceFile, Node, SyntaxKind } from "ts-morph";

const { exists, outputFile, readFile, remove } = fsExtra;

export interface ApiViewOptions {
  apiView?: string;
  path?: string;
}

const tsconfig = `
{
  "compilerOptions": {
    "jsx": "preserve",
    "target": "es5",
    "module": "commonjs",
    "strict": true,
    "esModuleInterop": true,
    "lib": ["es2015", "es2017", "esnext"],
    "experimentalDecorators": true,
    "rootDir": "."
  },
  "include": [
    "**/*.ts"
  ],
  "exclude": ["**/node_modules/**/*.*"]
}
`;

interface SubProjectContext {
  code: string;
  relativeFilePath: string;
}
interface ProjectContext {
  root: string;
  baseline: SubProjectContext;
  current: SubProjectContext;
}

async function loadCodeFromApiView(path: string) {
  const content = await readFile(path, { encoding: "utf-8" });
  const markdown = content.toString();
  return extractCodeFromApiView(markdown);
}

async function prepareProject(
  currentOptions: ApiViewOptions,
  baselineOptions: ApiViewOptions,
  tempFolder: string,
): Promise<ProjectContext> {
  tempFolder = resolve(tempFolder);
  const [currentCode, baselineCode] = await Promise.all([
    currentOptions.apiView
      ? extractCodeFromApiView(currentOptions.apiView)
      : loadCodeFromApiView(currentOptions.path!),
    baselineOptions.apiView
      ? extractCodeFromApiView(baselineOptions.apiView)
      : loadCodeFromApiView(baselineOptions.path!),
  ]);

  const relativeCurrentPath = join("current", "review", "index.ts");
  const relativeBaselinePath = join("baseline", "review", "index.ts");
  const currentPath = join(tempFolder, relativeCurrentPath);
  const baselinePath = join(tempFolder, relativeBaselinePath);
  const tsConfigPath = join(tempFolder, "tsconfig.json");
  await Promise.all([
    outputFile(tsConfigPath, tsconfig, "utf-8"),
    outputFile(currentPath, currentCode, "utf-8"),
    outputFile(baselinePath, baselineCode, "utf-8"),
  ]);
  return {
    root: tempFolder,
    baseline: {
      code: baselineCode,
      relativeFilePath: relativeBaselinePath,
    },
    current: {
      code: currentCode,
      relativeFilePath: relativeCurrentPath,
    },
  };
}

async function parseBaselinePackage(projectContext: ProjectContext): Promise<ParseForESLintResult> {
  const result = parser.parseForESLint(projectContext.baseline.code, {
    sourceType: "script",
    comment: true,
    tokens: true,
    range: true,
    loc: true,
    project: "./tsconfig.json",
    tsconfigRootDir: projectContext.root,
    filePath: projectContext.baseline.relativeFilePath,
  });
  return result;
}

async function detectBreakingChangesCore(projectContext: ProjectContext): Promise<RuleMessage[]> {
  try {
    const breakingChangeResults: RuleMessage[] = [];
    const baselineParsed = await parseBaselinePackage(projectContext);
    const linter = new TSESLint.Linter({ cwd: projectContext.root, configType: "flat" });
    const localPluginName = "breaking-change-detector";
    const diagnostics = linter.verify(
      projectContext.current.code,
      [
        {
          files: ["**/*.ts"],
          languageOptions: {
            parser: parser as any,
            sourceType: "script",
            parserOptions: {
              filePath: projectContext.current.relativeFilePath,
              comment: true,
              tokens: true,
              range: true,
              loc: true,
              project: "./tsconfig.json",
              tsconfigRootDir: projectContext.root,
            },
          },
          plugins: {
            [localPluginName]: {
              rules: {
                [ruleIds.ignoreInlineDeclarationsInOperationGroup]:
                  ignoreInlineDeclarationsInOperationGroup(baselineParsed),
              },
            },
          },
          rules: {
            [`${localPluginName}/${ruleIds.ignoreInlineDeclarationsInOperationGroup}`]: "error",
          },
          settings: <LinterSettings>{
            reportInlineDeclarationNameSetMessage: (message: InlineDeclarationNameSetMessage) => {
              breakingChangeResults.push(message);
            },
          },
        } as any,
      ],
      projectContext.current.relativeFilePath,
    );
    const fatal = diagnostics.find((diagnostic) => diagnostic.fatal);
    if (fatal) throw new Error(`Failed to parse current API view: ${fatal.message}`);
    return breakingChangeResults;
  } catch (err) {
    logger.error(`Failed to detect breaking changes due to ${(err as Error)?.stack ?? err}`);
    throw err;
  }
}

export function extractCodeFromApiView(content: string): string {
  const codeBlocks: string[] = [];
  const renderer = new Renderer();
  renderer.code = ({ text }) => {
    codeBlocks.push(text);
    return "";
  };
  marked(content, { renderer });
  if (codeBlocks.length !== 1) throw new Error(`Expected 1 code block, got ${codeBlocks.length}.`);
  return codeBlocks[0];
}

export async function createAstContext(
  baselineOptions: ApiViewOptions,
  currentOptions: ApiViewOptions,
  tempFolder: string,
  cleanUpAtTheEnd = false,
) {
  try {
    const projectContext = await prepareProject(currentOptions, baselineOptions, tempFolder);
    const project = new Project({
      compilerOptions: {
        target: ScriptTarget.ES2022,
        strictNullChecks: true,
        strictFunctionTypes: true,
      },
    });
    const baseline = project.createSourceFile(
      "review/baseline/index.ts",
      projectContext.baseline.code,
    );
    const current = project.createSourceFile(
      "review/current/index.ts",
      projectContext.current.code,
    );
    return { baseline, current };
  } finally {
    if (cleanUpAtTheEnd) {
      if (await exists(tempFolder)) {
        await remove(tempFolder);
      }
    }
  }
}

export async function detectBreakingChangesBetweenPackages(
  baselinePackageFolder: string | undefined,
  currentPackageFolder: string | undefined,
  tempFolder: string | undefined,
  cleanUpAtTheEnd: boolean,
): Promise<Map<string, RuleMessage[]>> {
  if (!baselinePackageFolder)
    throw new Error(`Failed to use undefined or null baseline package folder`);

  if (!currentPackageFolder)
    throw new Error(`Failed to use undefined or null current package folder`);

  if (!tempFolder) throw new Error(`Failed to use undefined or null temp folder`);

  try {
    baselinePackageFolder = toPosixPath(baselinePackageFolder);
    currentPackageFolder = toPosixPath(currentPackageFolder);
    tempFolder = toPosixPath(tempFolder);

    const apiViewPathPattern = posix.join(baselinePackageFolder, "review/*.api.md");
    const baselineApiViewPaths = await glob(apiViewPathPattern);
    const messsagesPromises = baselineApiViewPaths.map(async (baselineApiViewPath) => {
      const relativeApiViewPath = relative(baselinePackageFolder!, baselineApiViewPath);
      const apiViewBasename = basename(relativeApiViewPath);
      const currentApiViewPath = join(currentPackageFolder!, relativeApiViewPath);
      if (!(await exists(currentApiViewPath)))
        throw new Error(`Failed to find API view: ${currentApiViewPath}`);
      const projectContext = await prepareProject(
        { path: currentApiViewPath },
        { path: baselineApiViewPath },
        tempFolder!,
      );
      const messages = await detectBreakingChangesCore(projectContext);
      return { name: apiViewBasename, messages };
    });
    const messagesMap = new Map<string, RuleMessage[]>();
    const promises = messsagesPromises.map(async (p) => {
      const result = await p;
      messagesMap.set(result.name, result.messages);
    });
    await Promise.all(promises);
    return messagesMap;
  } finally {
    if (cleanUpAtTheEnd) {
      if (await exists(tempFolder)) {
        await remove(tempFolder);
      }
    }
  }
}
