import fs from "fs-extra";
import os from "os";
import path from "path";
import { addComponent, detectFramework } from "../src/commands/add";
import { installComponentFiles } from "../src/shared/manifest";

describe("detectFramework", () => {
  let tmpDir: string;

  beforeEach(async () => {
    tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), "ark-preset-fw-"));
  });

  afterEach(async () => {
    await fs.remove(tmpDir);
  });

  it("detects react from nearest parent package.json", async () => {
    await fs.writeJson(path.join(tmpDir, "package.json"), {
      dependencies: { react: "^19.0.0", "react-dom": "^19.0.0" },
    });
    const nested = path.join(tmpDir, "src", "components", "ui");
    expect(detectFramework(nested)).toBe("react");
  });

  it("detects solid from solid-js dependency", async () => {
    await fs.writeJson(path.join(tmpDir, "package.json"), {
      dependencies: { "solid-js": "^1.9.0" },
    });
    expect(detectFramework(tmpDir)).toBe("solid");
  });

  it("detects vue from vue dependency", async () => {
    await fs.writeJson(path.join(tmpDir, "package.json"), {
      dependencies: { vue: "^3.5.0" },
    });
    expect(detectFramework(tmpDir)).toBe("vue");
  });

  it("detects svelte from svelte dependency", async () => {
    await fs.writeJson(path.join(tmpDir, "package.json"), {
      dependencies: { svelte: "^5.0.0" },
    });
    expect(detectFramework(tmpDir)).toBe("svelte");
  });

  it("falls back to solid when svelte is declared alongside vue", async () => {
    await fs.writeJson(path.join(tmpDir, "package.json"), {
      dependencies: { svelte: "^5.0.0", vue: "^3.5.0" },
    });
    expect(detectFramework(tmpDir)).toBe("solid");
  });

  it("falls back to solid when vue is declared alongside react or solid-js", async () => {
    await fs.writeJson(path.join(tmpDir, "package.json"), {
      dependencies: { vue: "^3.5.0", "solid-js": "^1.9.0" },
    });
    expect(detectFramework(tmpDir)).toBe("solid");
  });

  it("falls back to solid when neither or both are present", async () => {
    await fs.writeJson(path.join(tmpDir, "package.json"), {
      dependencies: { react: "^19.0.0", "solid-js": "^1.9.0" },
    });
    expect(detectFramework(tmpDir)).toBe("solid");

    await fs.writeJson(path.join(tmpDir, "package.json"), { dependencies: {} });
    expect(detectFramework(tmpDir)).toBe("solid");
  });
});

describe("addComponent (react)", () => {
  let tmpDir: string;

  beforeEach(async () => {
    tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), "ark-preset-add-"));
  });

  afterEach(async () => {
    await fs.remove(tmpDir);
  });

  it("auto-detects react from package.json and installs select with scroll-area dependency", async () => {
    await fs.writeJson(path.join(tmpDir, "package.json"), {
      dependencies: { react: "^19.0.0" },
    });
    const outputDir = path.join(tmpDir, "src", "components", "ui");

    await addComponent("select", outputDir);

    const selectIndex = path.join(outputDir, "select", "index.tsx");
    const scrollAreaIndex = path.join(outputDir, "scroll-area", "index.tsx");
    const selectRecipe = path.join(tmpDir, "src", "components", "recipes", "select.ts");
    const scrollAreaRecipe = path.join(tmpDir, "src", "components", "recipes", "scroll-area.ts");

    expect(await fs.pathExists(selectIndex)).toBe(true);
    expect(await fs.pathExists(scrollAreaIndex)).toBe(true);
    expect(await fs.pathExists(selectRecipe)).toBe(true);
    expect(await fs.pathExists(scrollAreaRecipe)).toBe(true);

    const selectContent = await fs.readFile(selectIndex, "utf-8");
    expect(selectContent.startsWith('"use client";')).toBe(true);
    expect(selectContent).toContain("from '../../recipes'");
    expect(selectContent).not.toContain("@ark-preset/core");

    const uiIndex = await fs.readFile(path.join(outputDir, "index.ts"), "utf-8");
    expect(uiIndex).toContain("export * from './select'");
    expect(uiIndex).toContain("export * from './scroll-area'");
  });

  it("allows explicit framework override regardless of package.json", async () => {
    await fs.writeJson(path.join(tmpDir, "package.json"), {
      dependencies: { react: "^19.0.0" },
    });
    const outputDir = path.join(tmpDir, "src", "components", "ui");

    await addComponent("button", outputDir, "solid");

    const buttonIndex = await fs.readFile(path.join(outputDir, "button", "index.tsx"), "utf-8");
    expect(buttonIndex).toContain("@ark-ui/solid");
  });

  it("rolls back written component files if copying a recipe fails", async () => {
    const outputDir = path.join(tmpDir, "src", "components", "ui");
    const blockingDir = path.join(tmpDir, "src", "components", "recipes", "button.ts");
    await fs.ensureDir(blockingDir);

    await expect(
      installComponentFiles("button", outputDir, {
        files: ["react/button/index.tsx"],
        recipes: ["button.ts"],
        warnings: [],
      }),
    ).rejects.toThrow();

    expect(await fs.pathExists(path.join(outputDir, "button", "index.tsx"))).toBe(false);
  });
});

describe("addComponent (vue)", () => {
  let tmpDir: string;

  beforeEach(async () => {
    tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), "ark-preset-add-vue-"));
  });

  afterEach(async () => {
    await fs.remove(tmpDir);
  });

  it("auto-detects vue and copies .vue and .ts files with the recipe import rewritten", async () => {
    await fs.writeJson(path.join(tmpDir, "package.json"), {
      dependencies: { vue: "^3.5.0" },
    });
    const outputDir = path.join(tmpDir, "src", "components", "ui");

    await addComponent("select", outputDir);

    const selectDir = path.join(outputDir, "select");
    expect(await fs.pathExists(path.join(selectDir, "select.vue"))).toBe(true);
    expect(await fs.pathExists(path.join(selectDir, "select-trigger.base.vue"))).toBe(true);
    expect(await fs.pathExists(path.join(selectDir, "select.base.ts"))).toBe(true);
    expect(await fs.pathExists(path.join(selectDir, "index.ts"))).toBe(true);
    expect(
      await fs.pathExists(path.join(tmpDir, "src", "components", "recipes", "select.ts")),
    ).toBe(true);

    const trigger = await fs.readFile(path.join(selectDir, "select-trigger.base.vue"), "utf-8");
    expect(trigger).toContain("@ark-ui/vue/select");
    expect(trigger).toContain("from '../../recipes'");
    expect(trigger).not.toContain("@ark-preset/core");

    const uiIndex = await fs.readFile(path.join(outputDir, "index.ts"), "utf-8");
    expect(uiIndex).toContain("export * from './select'");
  });
});

describe("addComponent (svelte)", () => {
  let tmpDir: string;

  beforeEach(async () => {
    tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), "ark-preset-add-svelte-"));
  });

  afterEach(async () => {
    await fs.remove(tmpDir);
  });

  it("auto-detects svelte and copies .svelte and .ts files with the recipe import rewritten", async () => {
    await fs.writeJson(path.join(tmpDir, "package.json"), {
      dependencies: { svelte: "^5.0.0" },
    });
    const outputDir = path.join(tmpDir, "src", "components", "ui");

    await addComponent("dialog", outputDir);

    const dialogDir = path.join(outputDir, "dialog");
    expect(await fs.pathExists(path.join(dialogDir, "dialog-content.svelte"))).toBe(true);
    expect(await fs.pathExists(path.join(dialogDir, "dialog-title.base.svelte"))).toBe(true);
    expect(await fs.pathExists(path.join(dialogDir, "dialog.base.ts"))).toBe(true);

    const title = await fs.readFile(path.join(dialogDir, "dialog-title.base.svelte"), "utf-8");
    expect(title).toContain("@ark-ui/svelte/dialog");
    expect(title).toContain("from '../../recipes'");
    expect(title).not.toContain("@ark-preset/core");
  });
});
