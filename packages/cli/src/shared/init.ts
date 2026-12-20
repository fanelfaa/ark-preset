import fs from "fs-extra";
import { spawnSync } from "node:child_process";
import path from "path";
import { detectFramework, getManifestPaths, SUPPORTED_FRAMEWORKS } from "./manifest.js";

const CSS_CANDIDATES = [
  "src/styles.css",
  "src/index.css",
  "src/app.css",
  "src/global.css",
  "src/globals.css",
  "src/styles/globals.css",
  "src/styles/global.css",
  "src/assets/main.css",
  "app/globals.css",
  "styles/globals.css",
];

const TAILWIND_IMPORT = /^@import\s+["']tailwindcss["'][^;]*;[ \t]*$/m;

export interface InitOptions {
  cwd?: string;
  outputDir: string;
  framework?: string;
  /** CSS entry file; auto-detected when omitted. */
  css?: string;
  /** Run the package manager. The MCP tool leaves this off. */
  install?: boolean;
}

export interface InitResult {
  framework: string;
  themeCopied: boolean;
  cssFile: string | null;
  addedImports: string[];
  missingPackages: string[];
  installCommand: string | null;
  installed: boolean;
  warnings: string[];
}

function findPackageJson(startDir: string): string | null {
  let dir = path.resolve(startDir);
  while (true) {
    const file = path.join(dir, "package.json");
    if (fs.existsSync(file)) return file;
    const parent = path.dirname(dir);
    if (parent === dir) return null;
    dir = parent;
  }
}

function detectPackageManager(dir: string): "pnpm" | "yarn" | "bun" | "npm" {
  const has = (f: string) => fs.existsSync(path.join(dir, f));
  if (has("pnpm-lock.yaml")) return "pnpm";
  if (has("yarn.lock")) return "yarn";
  if (has("bun.lock") || has("bun.lockb")) return "bun";
  return "npm";
}

function requiredPackages(framework: string): string[] {
  return [`@ark-ui/${framework}`, "tailwind-variants", "tw-animate-css"];
}

/** Required packages that the nearest package.json does not declare yet. */
export function getMissingPackages(startDir: string, framework: string): string[] {
  const pkgFile = findPackageJson(startDir);
  const pkg = pkgFile ? (fs.readJsonSync(pkgFile, { throws: false }) ?? {}) : {};
  const declared = { ...pkg.dependencies, ...pkg.devDependencies };
  return requiredPackages(framework).filter((name) => !(name in declared));
}

/** One-line hint for `add` when the project setup is incomplete, or null. */
export function getInitHint(startDir: string, framework: string): string | null {
  const missing = getMissingPackages(startDir, framework);
  return missing.length
    ? `Missing packages: ${missing.join(", ")}. Components such as dialog will not animate without tw-animate-css. Run "ark-preset init" to set up the project.`
    : null;
}

function findCssFile(root: string, explicit?: string): string | null {
  if (explicit) return path.resolve(root, explicit);
  for (const candidate of CSS_CANDIDATES) {
    const file = path.join(root, candidate);
    if (fs.existsSync(file) && TAILWIND_IMPORT.test(fs.readFileSync(file, "utf-8"))) return file;
  }
  return null;
}

export async function initProject(options: InitOptions): Promise<InitResult> {
  const cwd = path.resolve(options.cwd ?? process.cwd());
  const outputDir = path.resolve(cwd, options.outputDir);
  const framework = (options.framework ?? detectFramework(cwd)).toLowerCase();
  const warnings: string[] = [];

  if (!(SUPPORTED_FRAMEWORKS as readonly string[]).includes(framework)) {
    throw new Error(
      `Unknown framework "${framework}". Use one of: ${SUPPORTED_FRAMEWORKS.join(", ")}.`,
    );
  }

  const pkgFile = findPackageJson(cwd);
  const root = pkgFile ? path.dirname(pkgFile) : cwd;
  if (!pkgFile) warnings.push("No package.json found. Run this in your project root.");

  // theme.css goes next to the components, the same place `add` puts it.
  const themeTemplate = path.join(getManifestPaths().templatesDir, "theme.css");
  const themeTarget = path.join(outputDir, "theme.css");
  let themeCopied = false;
  if (!(await fs.pathExists(themeTarget))) {
    await fs.ensureDir(outputDir);
    await fs.copy(themeTemplate, themeTarget);
    themeCopied = true;
  }

  const addedImports: string[] = [];
  const cssFile = findCssFile(root, options.css);
  if (!cssFile) {
    warnings.push(
      `No CSS file with @import "tailwindcss" found. Pass --css <file>, or add these lines yourself:\n  @import "tw-animate-css";\n  @import "<path to theme.css>";`,
    );
  } else {
    let css = (await fs.pathExists(cssFile)) ? await fs.readFile(cssFile, "utf-8") : "";
    if (!TAILWIND_IMPORT.test(css)) {
      warnings.push(
        `${path.relative(root, cssFile)} has no @import "tailwindcss". Is Tailwind v4 set up?`,
      );
    }
    const themeRel = path.relative(path.dirname(cssFile), themeTarget).split(path.sep).join("/");
    const wanted = [
      { line: `@import "tw-animate-css";`, present: css.includes("tw-animate-css") },
      {
        line: `@import "${themeRel.startsWith(".") ? themeRel : `./${themeRel}`}";`,
        present: css.includes(themeRel),
      },
    ].filter((w) => !w.present);

    if (wanted.length) {
      const block = wanted.map((w) => w.line).join("\n");
      const tailwind = TAILWIND_IMPORT.exec(css);
      // @import must stay before other rules, so insert after the tailwindcss import or at the top.
      css = tailwind ? css.replace(tailwind[0], `${tailwind[0]}\n${block}`) : `${block}\n${css}`;
      await fs.writeFile(cssFile, css, "utf-8");
      addedImports.push(...wanted.map((w) => w.line));
    }
  }

  const missingPackages = getMissingPackages(cwd, framework);
  let installCommand: string | null = null;
  let installed = false;
  if (missingPackages.length) {
    const pm = detectPackageManager(root);
    const args = [pm === "npm" ? "install" : "add", ...missingPackages];
    installCommand = `${pm} ${args.join(" ")}`;
    if (options.install) {
      installed = spawnSync(pm, args, { cwd: root, stdio: "inherit" }).status === 0;
      if (!installed) warnings.push(`Install failed. Run it yourself: ${installCommand}`);
    }
  }

  return {
    framework,
    themeCopied,
    cssFile,
    addedImports,
    missingPackages,
    installCommand,
    installed,
    warnings,
  };
}
