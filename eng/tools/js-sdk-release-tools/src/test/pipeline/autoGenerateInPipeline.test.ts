import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { existsSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { SDKType } from "../../common/types.js";

const mocks = vi.hoisted(() => ({
  sdkType: "ModularClient",
  inputJsonPath: "",
  outputJsonPath: "",
  modular: vi.fn(async () => ({ result: "succeeded" })),
  provisioning: vi.fn(async () => ({ result: "succeeded" })),
  management: vi.fn(),
  error: vi.fn(),
}));

vi.mock("command-line-args", () => ({
  default: () => ({
    inputJsonPath: mocks.inputJsonPath,
    outputJsonPath: mocks.outputJsonPath,
    local: true,
  }),
}));
vi.mock("../../utils/generateInputUtils.js", () => ({
  parseInputJson: vi.fn(async () => ({
    sdkType: mocks.sdkType,
    specFolder: "/spec",
    typespecProject: "project",
    gitCommitId: "abc",
    repoHttpsUrl: "https://github.com/Azure/azure-rest-api-specs",
    outputJson: { packages: [], language: "JavaScript" },
    runMode: "local",
  })),
}));
vi.mock("../../mlc/clientGenerator/modularClientPackageGenerator.js", () => ({
  generateAzureSDKPackage: mocks.modular,
}));
vi.mock("../../provisioning/provisioningPackageGenerator.js", () => ({
  generateProvisioningSDKPackage: mocks.provisioning,
}));
vi.mock("../../common/npmUtils.js", () => ({ configureNpmFromRepo: vi.fn() }));
vi.mock("../../utils/backupNodeModules.js", () => ({
  backupNodeModules: vi.fn(),
  restoreNodeModules: vi.fn(),
}));
vi.mock("../../hlc/generateMgmt.js", () => ({ generateMgmt: mocks.management }));
vi.mock("../../utils/logger.js", () => ({ logger: { error: mocks.error, info: vi.fn() } }));

describe("autoGenerateInPipeline package routing", () => {
  let temporaryDirectory: string;

  beforeEach(() => {
    vi.resetModules();
    mocks.modular.mockClear();
    mocks.provisioning.mockClear();
    mocks.management.mockClear();
    mocks.error.mockClear();
    temporaryDirectory = mkdtempSync(join(tmpdir(), "release-tool-dispatch-"));
    mocks.inputJsonPath = join(temporaryDirectory, "input.json");
    mocks.outputJsonPath = join(temporaryDirectory, "output.json");
    writeFileSync(mocks.inputJsonPath, "{}");
  });

  afterEach(() => {
    vi.restoreAllMocks();
    rmSync(temporaryDirectory, { recursive: true, force: true });
  });

  test.each([
    [SDKType.ModularClient, "modular"],
    [SDKType.Provisioning, "provisioning"],
  ])("routes %s to its own generator", async (sdkType, generator) => {
    mocks.sdkType = sdkType;
    await import("../../autoGenerateInPipeline.js");
    await vi.waitFor(() => expect(existsSync(mocks.outputJsonPath)).toBe(true));

    expect(mocks.modular).toHaveBeenCalledTimes(generator === "modular" ? 1 : 0);
    expect(mocks.provisioning).toHaveBeenCalledTimes(generator === "provisioning" ? 1 : 0);
  });

  test("rejects RLC generation with migration guidance", async () => {
    mocks.sdkType = SDKType.RestLevelClient;
    const exitSpy = vi.spyOn(process, "exit").mockImplementation(() => undefined as never);

    await import("../../autoGenerateInPipeline.js");
    await vi.waitFor(() => expect(exitSpy).toHaveBeenCalledWith(1));

    expect(mocks.error).toHaveBeenCalledWith(
      "Rest Level Client (RLC) generation is no longer supported in the SDK automation pipeline. " +
        "If you are using a TypeSpec project, ensure 'is-modular-library' is not set to false in tspconfig.yaml (or remove the option entirely to use the default modular client). " +
        "If you are using a Swagger-based (non-management) configuration, please migrate the service to TypeSpec. " +
        "For guidance, see https://azure.github.io/typespec-azure/docs/migrate-swagger/01-get-started/.",
    );
    expect(mocks.management).not.toHaveBeenCalled();
    expect(mocks.modular).not.toHaveBeenCalled();
    expect(mocks.provisioning).not.toHaveBeenCalled();
    expect(existsSync(mocks.outputJsonPath)).toBe(true);
  });
});
