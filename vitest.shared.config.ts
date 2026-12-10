// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { defineConfig } from "vitest/config";
import { relative, resolve } from "node:path";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { VerboseReporter } from "vitest/node";

const repoRoot = fileURLToPath(new URL(".", import.meta.url));

function repoRelativePath({ filepath }: { filepath: string }): string {
  return relative(repoRoot, filepath).replaceAll("\\", "/");
}

function testTitleWithPath(vars: { filepath: string; classname: string; title: string }): string {
  const ancestors = vars.classname ? `${vars.classname} > ` : "";
  return `${repoRelativePath(vars)} > ${ancestors}${vars.title}`;
}

/**
 * Creates a JUnit reporter whose suite names, test classnames, and test names include repository-relative
 * test file paths (e.g. "sdk/core/core-util/test/public/delay.spec.ts"), so failing tests can be located in
 * Azure DevOps when results from multiple packages are merged. Azure DevOps shows the test name in both the
 * results list and the result details pane.
 */
export function makeJUnitReporter(outputFile: string) {
  return [
    "junit",
    {
      outputFile,
      suiteNameTemplate: repoRelativePath,
      classnameTemplate: repoRelativePath,
      titleTemplate: testTitleWithPath,
    },
  ] satisfies ["junit", Record<string, unknown>];
}

/**
 * vitest reporter that does not output "serialized error" to console which may contain secrets
 */
export class AzureSDKReporter extends VerboseReporter {
  /**
   * the `verbose` flag is used by VerboseReporter solely to control whether the serialized error should be output, so all we need to do
   * is set it to false
   */
  protected verbose = false;
}

export function isInDevopsPipeline() {
  return process.env["SYSTEM_TEAMPROJECTID"] !== undefined;
}

/**
 * Reads the package name from a package.json in the provided root directory.
 */
export function packageNameFrom(rootDir: string): string {
  const pkgJsonPath = resolve(rootDir, "package.json");
  const pkg = JSON.parse(readFileSync(pkgJsonPath, "utf-8"));
  return pkg.name as string;
}

/**
 * Creates standard alias mappings for tests given a root directory and outputs.
 * - Maps "<packageName>/package.json" to the real package.json at the package root
 * - Maps the package name (from package.json) to the given distDir/indexFile
 * - Maps "$internal/..." to the same distDir
 */
export function makeAliases(
  rootDir: string,
  options: {
    distDir: string; // e.g. "./src", "./dist/esm", "./dist/browser"
    indexFile?: string; // e.g. "index.ts" or "index.js" (default: index.js)
    packageName?: string; // optional override
    internalPattern?: RegExp; // optional override for the internal alias pattern
  },
) {
  const {
    distDir,
    indexFile = "index.js",
    packageName = packageNameFrom(rootDir),
    internalPattern = /^\$internal\/(.*)$/,
  } = options;

  return [
    // Must precede the package-name alias below: the first matching alias wins, and
    // the bare package-name alias would otherwise shadow the "/package.json" subpath.
    // Some generated clients import "<packageName>/package.json" to read their version
    // at runtime; keep that resolving to the real file rather than the aliased entry point.
    {
      find: `${packageName}/package.json`,
      replacement: resolve(rootDir, "package.json"),
    },
    {
      find: packageName,
      replacement: resolve(rootDir, `${distDir}/${indexFile}`),
    },
    {
      find: internalPattern,
      replacement: resolve(rootDir, `${distDir}/$1`),
    },
  ] as const;
}

function shouldCollectCoverage(rootDir: string) {
  const publishCodeCoverage =
    (process.env["PublishCodeCoverage"] ?? process.env["PUBLISHCODECOVERAGE"] ?? "")
      .toString()
      .toLowerCase();

  const ciCoverageEnabled = publishCodeCoverage === "true" || publishCodeCoverage === "1";

  return (
    process.env["TEST_MODE"] === "live" ||
    ciCoverageEnabled ||
    rootDir.includes("/sdk/core/") ||
    rootDir.includes("\\sdk\\core\\")
  );
}

function getCoverageProjectRoot(rootDir: string): string {
  return process.env["SYSTEM_DEFAULTWORKINGDIRECTORY"] ?? rootDir;
}

function makeNodeAliases(rootDir: string) {
  const [dist, indexFile] = isInDevopsPipeline() ? ["dist/esm", "index.js"] : ["src", "index.ts"];
  return makeAliases(rootDir, { distDir: `./${dist}`, indexFile });
}

/**
 * Vite plugin that works around a processedIds cache bug in Vite's import analysis.
 * The __vitest__ environment defaults to noExternal: [], which lets Vite cache the first
 * externalization decision for a bare specifier across all importers. When multiple versions
 * of @azure/core-lro coexist (v2 from published deps, v3 from workspace), the first resolution
 * gets cached and subsequent importers get the wrong version. Adding core-lro to noExternal
 * forces Vite to transform (not externalize) each import, resolving per-importer correctly.
 * See https://github.com/vitest-dev/vitest/issues/10028
 */
export function fixCoreLroExternalization() {
  return {
    name: "fix-core-lro-externalization",
    configEnvironment(name: string, config: { resolve?: { noExternal?: string[] | boolean } }) {
      if (name === "__vitest__") {
        config.resolve ??= {};
        if (Array.isArray(config.resolve.noExternal)) {
          config.resolve.noExternal.push("@azure/core-lro");
        } else if (!config.resolve.noExternal) {
          config.resolve.noExternal = ["@azure/core-lro"];
        }
      }
    },
  };
}

export default defineConfig({
  plugins: [fixCoreLroExternalization()],
  test: {
    testTimeout: 1200000,
    hookTimeout: 1200000,
    reporters: [new AzureSDKReporter(), makeJUnitReporter("test-results.xml")],
    fakeTimers: {
      toFake: ["setTimeout", "Date"],
    },
    watch: false,
    include: ["test/**/*.spec.ts"],
    exclude: [
      "test/**/browser/*.spec.ts",
      "test/**/react-native/**",
      "test/snippets.spec.ts",
      "test/integration/**/*.spec.ts",
      "test/stress/**/*.ts",
    ],
    alias: [...makeNodeAliases(process.cwd())],
    coverage: {
      enabled: shouldCollectCoverage(process.cwd()),
      include: ["src/**/*.ts"],
      exclude: [
        "src/**/*-browser.mts",
        "src/**/*-react-native.mts",
        "vitest*.config.ts",
        "samples-dev/**/*.ts",
        "test/snippets.spec.ts",
      ],
      provider: "istanbul",
      reporter: [
        "text",
        ["cobertura", { file: "cobertura-coverage.xml", projectRoot: getCoverageProjectRoot(process.cwd()) }],
        "html",
      ],
      reportsDirectory: "coverage",
    },
  },
});
