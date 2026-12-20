import fs from "fs-extra";
import os from "os";
import path from "path";
import { initProject } from "../src/shared/init";

describe("initProject", () => {
  let dir: string;

  beforeEach(async () => {
    dir = await fs.mkdtemp(path.join(os.tmpdir(), "ark-preset-init-"));
    await fs.writeJson(path.join(dir, "package.json"), {
      dependencies: { react: "^19.0.0" },
    });
    await fs.outputFile(path.join(dir, "src/styles.css"), '@import "tailwindcss";\n\nbody {}\n');
  });

  afterEach(() => fs.remove(dir));

  it("copies theme.css, adds both imports after tailwindcss, reports missing packages", async () => {
    const r = await initProject({ cwd: dir, outputDir: "src/components/ui" });
    expect(r.themeCopied).toBe(true);
    expect(await fs.pathExists(path.join(dir, "src/components/ui/theme.css"))).toBe(true);
    const css = await fs.readFile(path.join(dir, "src/styles.css"), "utf-8");
    expect(css).toBe(
      '@import "tailwindcss";\n@import "tw-animate-css";\n@import "./components/ui/theme.css";\n\nbody {}\n',
    );
    expect(r.missingPackages).toEqual(["@ark-ui/react", "tailwind-variants", "tw-animate-css"]);
    expect(r.installCommand).toBe("npm install @ark-ui/react tailwind-variants tw-animate-css");
    expect(r.installed).toBe(false);
  });

  it("is idempotent", async () => {
    await initProject({ cwd: dir, outputDir: "src/components/ui" });
    const before = await fs.readFile(path.join(dir, "src/styles.css"), "utf-8");
    const r = await initProject({ cwd: dir, outputDir: "src/components/ui" });
    expect(r.themeCopied).toBe(false);
    expect(r.addedImports).toEqual([]);
    expect(await fs.readFile(path.join(dir, "src/styles.css"), "utf-8")).toBe(before);
  });

  it("warns when no CSS entry is found", async () => {
    await fs.remove(path.join(dir, "src/styles.css"));
    const r = await initProject({ cwd: dir, outputDir: "src/components/ui" });
    expect(r.cssFile).toBeNull();
    expect(r.warnings.join("\n")).toContain("tw-animate-css");
  });
});
