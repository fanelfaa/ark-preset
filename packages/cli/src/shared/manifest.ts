import fs from "fs-extra";
import path from "path";
import { fileURLToPath } from "url";

export const SUPPORTED_FRAMEWORKS = ["solid", "react", "vue", "svelte"] as const;
export type Framework = (typeof SUPPORTED_FRAMEWORKS)[number];

export interface ComponentEntry {
  files: string[];
  recipes: string[];
  recipeDependencies: string[];
  componentDependencies: string[];
}

export interface Manifest {
  version: string;
  [framework: string]: Record<string, ComponentEntry> | string;
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function findPackageRoot(startDir: string = __dirname): string {
  let dir = startDir;
  while (true) {
    if (fs.existsSync(path.join(dir, "component-manifest.json"))) {
      return dir;
    }
    const parent = path.resolve(dir, "..");
    if (parent === dir) break;
    dir = parent;
  }
  return startDir;
}

export function getManifestPaths(packageRoot: string = findPackageRoot()) {
  const templatesDir = path.join(packageRoot, "templates");
  return {
    packageRoot,
    manifestPath: path.join(packageRoot, "component-manifest.json"),
    templatesDir,
    recipesDir: path.join(templatesDir, "recipes"),
  };
}

export function loadManifest(
  manifestPath: string = getManifestPaths().manifestPath,
): Manifest | null {
  if (!fs.existsSync(manifestPath)) return null;
  try {
    return JSON.parse(fs.readFileSync(manifestPath, "utf-8")) as Manifest;
  } catch {
    return null;
  }
}

export function getAvailableFrameworks(manifest: Manifest): string[] {
  return Object.keys(manifest)
    .filter((k) => k !== "version")
    .sort();
}

export function getFrameworkManifest(
  manifest: Manifest,
  framework: string,
): Record<string, ComponentEntry> | null {
  const fw = manifest[framework];
  if (!fw || typeof fw === "string") return null;
  return fw as Record<string, ComponentEntry>;
}

export function getComponentEntry(
  manifest: Manifest,
  framework: string,
  component: string,
): ComponentEntry | null {
  const fw = getFrameworkManifest(manifest, framework);
  if (!fw) return null;
  return fw[component] ?? null;
}

/**
 * Walk upward from startDir looking for the nearest package.json to infer the target framework.
 * Returns "react" when react is declared without solid-js, "vue" when vue is declared without
 * react or solid-js, "svelte" when svelte is declared without react, solid-js or vue; otherwise falls back to "solid".
 */
export function detectFramework(startDir: string = process.cwd()): Framework {
  let dir = path.resolve(startDir);
  while (true) {
    const pkgPath = path.join(dir, "package.json");
    if (fs.existsSync(pkgPath)) {
      try {
        const pkg = fs.readJsonSync(pkgPath) as {
          dependencies?: Record<string, string>;
          devDependencies?: Record<string, string>;
          peerDependencies?: Record<string, string>;
        };
        const deps = {
          ...pkg.dependencies,
          ...pkg.devDependencies,
          ...pkg.peerDependencies,
        };
        const hasReact = "react" in deps || "react-dom" in deps;
        const hasSolid = "solid-js" in deps;
        const hasVue = "vue" in deps;
        const hasSvelte = "svelte" in deps;
        if (hasReact && !hasSolid) return "react";
        if (hasVue && !hasReact && !hasSolid && !hasSvelte) return "vue";
        if (hasSvelte && !hasReact && !hasSolid && !hasVue) return "svelte";
        return "solid";
      } catch {
        return "solid";
      }
    }
    const parent = path.resolve(dir, "..");
    if (parent === dir) break;
    dir = parent;
  }
  return "solid";
}

export function resolveWithDependencies(
  manifest: Manifest,
  framework: string,
  component: string,
  recipesDir: string = getManifestPaths().recipesDir,
  resolved: Set<string> = new Set(),
): { files: string[]; recipes: string[]; warnings: string[] } {
  if (resolved.has(component)) return { files: [], recipes: [], warnings: [] };
  resolved.add(component);

  const warnings: string[] = [];
  const entry = getComponentEntry(manifest, framework, component);
  if (!entry) {
    warnings.push(`Component "${component}" not found in manifest for framework "${framework}"`);
    return { files: [], recipes: [], warnings };
  }

  const files = [...entry.files];
  const recipes = [...entry.recipes];

  for (const dep of entry.componentDependencies) {
    const depResult = resolveWithDependencies(manifest, framework, dep, recipesDir, resolved);
    files.push(...depResult.files);
    recipes.push(...depResult.recipes);
    warnings.push(...depResult.warnings);
  }

  for (const dep of entry.recipeDependencies) {
    if (!resolved.has(`${dep}-recipe`)) {
      resolved.add(`${dep}-recipe`);
      const depEntry = getComponentEntry(manifest, framework, dep);
      if (depEntry) {
        recipes.push(...depEntry.recipes);
      } else {
        const recipeFile = `${dep}.ts`;
        if (fs.existsSync(path.join(recipesDir, recipeFile))) {
          recipes.push(recipeFile);
        } else {
          warnings.push(`Recipe dependency "${dep}" not found`);
        }
      }
    }
  }

  return {
    files: [...new Set(files)],
    recipes: [...new Set(recipes)],
    warnings,
  };
}

export async function copyWithImportRewrite(
  templatePath: string,
  targetPath: string,
  recipeDir: string,
): Promise<void> {
  let content = await fs.readFile(templatePath, "utf-8");
  const relPath = path.relative(path.dirname(targetPath), recipeDir);
  const importPath = relPath.startsWith(".") ? relPath : `./${relPath}`;
  content = content.replace(/from\s+['"]@ark-preset\/core['"]/g, `from '${importPath}'`);
  await fs.writeFile(targetPath, content, "utf-8");
}

export async function updateIndexFile(indexFile: string, exportLine: string): Promise<boolean> {
  if (await fs.pathExists(indexFile)) {
    const content = await fs.readFile(indexFile, "utf-8");
    if (!content.includes(exportLine)) {
      await fs.appendFile(indexFile, `\n${exportLine}\n`, "utf-8");
      return true;
    }
    return false;
  }
  await fs.ensureDir(path.dirname(indexFile));
  await fs.writeFile(indexFile, `${exportLine}\n`, "utf-8");
  return true;
}

export interface InstallResult {
  writtenFiles: string[];
  copiedFiles: string[];
  copiedRecipes: string[];
  updatedIndexes: string[];
  copiedTheme: boolean;
  errors: string[];
}

/** Copy resolved component files, recipes, index exports, and theme.css into outputDir. */
export async function installComponentFiles(
  component: string,
  outputDir: string,
  resolved: { files: string[]; recipes: string[]; warnings: string[] },
  paths: { templatesDir: string; recipesDir: string } = getManifestPaths(),
): Promise<InstallResult> {
  const compTargetDir = path.resolve(outputDir);
  const recipeTargetDir = path.join(path.dirname(compTargetDir), "recipes");
  const result: InstallResult = {
    writtenFiles: [],
    copiedFiles: [],
    copiedRecipes: [],
    updatedIndexes: [],
    copiedTheme: false,
    errors: [...resolved.warnings],
  };

  try {
    for (const file of resolved.files) {
      const templatePath = path.join(paths.templatesDir, file);
      const relativeToFramework = file.split("/").slice(1).join("/");
      const targetPath = path.join(compTargetDir, relativeToFramework);

      if (!fs.existsSync(templatePath)) {
        result.errors.push(`Template not found: ${file}`);
        continue;
      }

      await fs.ensureDir(path.dirname(targetPath));
      await copyWithImportRewrite(templatePath, targetPath, recipeTargetDir);
      result.writtenFiles.push(targetPath);
      result.copiedFiles.push(relativeToFramework);
    }

    for (const recipe of resolved.recipes) {
      const templatePath = path.join(paths.recipesDir, recipe);
      const targetPath = path.join(recipeTargetDir, recipe);

      if (!fs.existsSync(templatePath)) {
        result.errors.push(`Recipe not found: ${recipe}`);
        continue;
      }

      await fs.ensureDir(recipeTargetDir);
      await fs.copy(templatePath, targetPath);
      result.writtenFiles.push(targetPath);
      result.copiedRecipes.push(recipe);
    }

    const compIndexFile = path.join(compTargetDir, "index.ts");
    const recipeIndexFile = path.join(recipeTargetDir, "index.ts");
    const componentDirs = new Set(
      resolved.files.map((f) => {
        const parts = f.split("/");
        return parts.length >= 2 ? parts[1] : component;
      }),
    );
    componentDirs.add(component);

    for (const dir of componentDirs) {
      if (await updateIndexFile(compIndexFile, `export * from './${dir}'`)) {
        result.updatedIndexes.push(compIndexFile);
      }
    }
    for (const recipe of resolved.recipes) {
      if (
        await updateIndexFile(recipeIndexFile, `export * from './${recipe.replace(/\.ts$/, "")}'`)
      ) {
        result.updatedIndexes.push(recipeIndexFile);
      }
    }

    const themeTemplate = path.join(paths.templatesDir, "theme.css");
    const themeTarget = path.join(compTargetDir, "theme.css");
    if (fs.existsSync(themeTemplate) && !(await fs.pathExists(themeTarget))) {
      await fs.copy(themeTemplate, themeTarget);
      result.writtenFiles.push(themeTarget);
      result.copiedTheme = true;
    }

    return result;
  } catch (err) {
    for (const file of result.writtenFiles) {
      try {
        await fs.remove(file);
      } catch {
        /* ignore cleanup errors */
      }
    }
    throw err;
  }
}
