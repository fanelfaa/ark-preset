#!/usr/bin/env node
/**
 * generate-manifest.ts
 *
 * Build-time script that:
 * 1. Scans packages/{framework}/src/ for component files
 * 2. Scans packages/core/src/recipes/ for all recipe files
 * 3. Detects cross-dependencies (recipeDependencies, componentDependencies)
 * 4. Copies template files into packages/cli/templates/
 * 5. Generates component-manifest.json for the CLI to consume at runtime
 */

import fs from "fs-extra";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const cliRoot = path.resolve(__dirname, "../..");
const repoRoot = path.resolve(cliRoot, "../..");

const FRAMEWORKS = ["solid", "react", "vue", "svelte"] as const;

/** Source file extensions copied per framework into the templates. */
const SOURCE_EXTENSIONS: Record<Framework, string[]> = {
  solid: [".tsx"],
  react: [".tsx"],
  vue: [".vue", ".ts"],
  svelte: [".svelte", ".ts"],
};

const DEMO_EXTENSION: Record<Framework, RegExp> = {
  solid: /\.tsx$/,
  react: /\.tsx$/,
  vue: /\.vue$/,
  svelte: /\.svelte$/,
};

const DEMO_FENCE: Record<Framework, string> = {
  solid: "tsx",
  react: "tsx",
  vue: "vue",
  svelte: "svelte",
};
type Framework = (typeof FRAMEWORKS)[number];

const RECIPE_SOURCE_BASE = "packages/core/src/recipes";
const THEME_SOURCE = "packages/core/src/theme.css";
const TEMPLATES_DIR = path.join(cliRoot, "templates");
const MANIFEST_FILE = path.join(cliRoot, "component-manifest.json");

interface ComponentEntry {
  files: string[];
  recipes: string[];
  recipeDependencies: string[];
  componentDependencies: string[];
}

interface Manifest {
  version: string;
  solid: Record<string, ComponentEntry>;
  react: Record<string, ComponentEntry>;
  vue: Record<string, ComponentEntry>;
  svelte: Record<string, ComponentEntry>;
}

function findDemoFiles(framework: Framework, component: string): Map<string, string> {
  const demoDir = path.join(
    repoRoot,
    "apps",
    "docs",
    "src",
    "content",
    framework,
    "demos",
    `${component}-demo`,
  );
  const files = new Map<string, string>();

  if (!fs.existsSync(demoDir)) return files;

  for (const entry of fs.readdirSync(demoDir)) {
    if (DEMO_EXTENSION[framework].test(entry)) {
      const name = entry.replace(DEMO_EXTENSION[framework], "");
      const content = fs.readFileSync(path.join(demoDir, entry), "utf-8");
      files.set(name, content);
    }
  }

  return files;
}

function rewriteDemoSource(source: string): string {
  let out = source;
  out = out.replace(/^\/\*\*\s*@jsxImportSource\s+[^*]+\*\/\s*\n?/gm, "");
  out = out.replace(
    /from\s+["']@ark-preset\/(solid|react|vue|svelte)["']/g,
    `from "~/components/ui"`,
  );
  out = out.replace(/from\s+["']@ark-preset\/core["']/g, `from "~/components/ui/recipes"`);
  out = out.replace(/^import [^\n]*DemoWrapper[^\n]*$/gm, "");
  return out.trim();
}

function replaceComponentPreviewWithCode(
  content: string,
  demoFiles: Map<string, string>,
  framework: Framework,
): string {
  const componentPreviewRegex =
    /<ComponentPreview\s+[^>]*?code=\{(\w+)}[^>]*>\s*<(\w+)[^/]*\/>\s*<\/ComponentPreview>\s*/gs;

  return content.replace(componentPreviewRegex, (match, _codeVar, demoName) => {
    const demoSource = demoFiles.get(demoName);
    if (!demoSource) {
      console.warn(`    ⚠ Demo file not found: ${demoName}`);
      return match;
    }
    return `\`\`\`${DEMO_FENCE[framework]}\n${rewriteDemoSource(demoSource)}\n\`\`\`\n`;
  });
}

function processUsageExample(
  content: string,
  demoFiles: Map<string, string>,
  framework: Framework,
): string {
  let out = content.replace(/^---[\s\S]*?---\n*/, "");
  const dropPatterns = [
    /import [^\n]*ComponentPreview[^\n]* from ["'][^"']+["'];\n*/g,
    /import [^\n]* from ["']@(?:demos|react-demos|vue-demos|svelte-demos)\/[^"']+["'];\n*/g,
    /import [^\n]* from ["']@ark-preset\/(?:solid|react|vue|svelte)["'];\n*/g,
  ];
  for (const pattern of dropPatterns) {
    out = out.replace(pattern, "");
  }
  out = replaceComponentPreviewWithCode(out, demoFiles, framework);
  return out.trimStart();
}

function discoverComponents(framework: Framework): string[] {
  const indexPath = path.join(repoRoot, `packages/${framework}/src/index.ts`);
  if (!fs.existsSync(indexPath)) {
    console.error(`  ⚠ Cannot discover components: ${indexPath} not found`);
    return [];
  }
  const content = fs.readFileSync(indexPath, "utf-8");
  const components: string[] = [];
  const regex = /export\s+\*\s+from\s+['"]\.\/([^'"]+)['"]/g;
  let match;
  while ((match = regex.exec(content)) !== null) {
    const name = match[1];
    if (!name.startsWith(".") && !name.includes("/")) {
      components.push(name);
    }
  }
  return components.sort();
}

function camelToKebab(name: string): string {
  return name.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);
}

function detectDependencies(
  filePath: string,
  ownComponent?: string,
): {
  recipeDependencies: string[];
  componentDependencies: string[];
} {
  const recipeDeps = new Set<string>();
  const componentDeps = new Set<string>();

  try {
    const content = fs.readFileSync(filePath, "utf-8");
    for (const line of content.split("\n")) {
      const uiCoreMatch = line.match(/from\s+['"]@ark-preset\/core['"]/);
      if (uiCoreMatch) {
        const imports = line.match(/\{[^}]+\}/);
        if (imports) {
          const names = imports[0]
            .replace(/[{}]/g, "")
            .split(",")
            .map((s) => s.trim());

          for (const name of names) {
            const cleanName = name.replace(/^type\s+/, "").trim();
            if (/Variants$/i.test(cleanName) && cleanName !== "Variants") {
              let compName = cleanName
                .replace(/Variants$/i, "")
                .replace(/^[A-Z]/, (c) => c.toLowerCase());
              compName = camelToKebab(compName);
              if (compName !== ownComponent) {
                recipeDeps.add(compName);
              }
            }
          }
        }
      }

      const relImportMatch = line.match(/from\s+['"]\.\.\/([^'"/]+)['"]/);
      if (relImportMatch) {
        const compName = relImportMatch[1];
        if (!compName.startsWith("_") && !compName.includes(".")) {
          componentDeps.add(compName);
        }
      }
    }
  } catch {
    // Skip unreadable files
  }

  return {
    recipeDependencies: [...recipeDeps].sort(),
    componentDependencies: [...componentDeps].sort(),
  };
}

function copyComponentSource(framework: Framework, component: string): string[] {
  const sourceDir = path.join(repoRoot, `packages/${framework}/src/${component}`);
  const targetDir = path.join(TEMPLATES_DIR, framework, component);
  const copiedFiles: string[] = [];

  if (!fs.existsSync(sourceDir)) {
    console.warn(`  ⚠ Source directory not found: ${sourceDir}`);
    return copiedFiles;
  }

  fs.ensureDirSync(targetDir);

  for (const entry of fs.readdirSync(sourceDir)) {
    if (SOURCE_EXTENSIONS[framework].some((ext) => entry.endsWith(ext))) {
      const srcPath = path.join(sourceDir, entry);
      const dstPath = path.join(targetDir, entry);
      fs.copyFileSync(srcPath, dstPath);
      copiedFiles.push(`${framework}/${component}/${entry}`);
    }
  }

  return copiedFiles;
}

function copyAllRecipes(): Set<string> {
  const recipesSourceDir = path.join(repoRoot, RECIPE_SOURCE_BASE);
  const recipesTargetDir = path.join(TEMPLATES_DIR, "recipes");
  const available = new Set<string>();

  if (!fs.existsSync(recipesSourceDir)) return available;

  fs.ensureDirSync(recipesTargetDir);
  for (const entry of fs.readdirSync(recipesSourceDir)) {
    if (entry.endsWith(".ts") && entry !== "index.ts") {
      fs.copyFileSync(path.join(recipesSourceDir, entry), path.join(recipesTargetDir, entry));
      available.add(entry);
    }
  }
  return available;
}

async function main() {
  console.log("\n📦 Generating component manifest and templates...\n");

  if (fs.existsSync(TEMPLATES_DIR)) {
    fs.rmSync(TEMPLATES_DIR, { recursive: true });
  }
  fs.ensureDirSync(TEMPLATES_DIR);

  const availableRecipes = copyAllRecipes();
  console.log(`  ✓ Copied ${availableRecipes.size} recipes`);

  const manifest: Manifest = {
    version: "1",
    solid: {},
    react: {},
    vue: {},
    svelte: {},
  };

  for (const framework of FRAMEWORKS) {
    const components = discoverComponents(framework);
    console.log(`\n🔧 Framework: ${framework} (${components.length} components)`);

    for (const component of components) {
      const files = copyComponentSource(framework, component);
      const recipeFile = `${component}.ts`;
      const recipes = availableRecipes.has(recipeFile) ? [recipeFile] : [];

      const allDeps = {
        recipeDependencies: new Set<string>(),
        componentDependencies: new Set<string>(),
      };

      for (const file of files) {
        const templatePath = path.join(TEMPLATES_DIR, file);
        if (fs.existsSync(templatePath)) {
          const deps = detectDependencies(templatePath, component);
          deps.recipeDependencies.forEach((d) => allDeps.recipeDependencies.add(d));
          deps.componentDependencies.forEach((d) => allDeps.componentDependencies.add(d));
        }
      }

      const recipePath = path.join(TEMPLATES_DIR, "recipes", recipeFile);
      if (fs.existsSync(recipePath)) {
        const recipeDeps = detectDependencies(recipePath, component);
        recipeDeps.recipeDependencies.forEach((d) => allDeps.recipeDependencies.add(d));
        recipeDeps.componentDependencies.forEach((d) => allDeps.componentDependencies.add(d));
      }

      manifest[framework][component] = {
        files,
        recipes,
        recipeDependencies: [...allDeps.recipeDependencies].sort(),
        componentDependencies: [...allDeps.componentDependencies].sort(),
      };
    }
  }

  for (const framework of FRAMEWORKS) {
    for (const [comp, entry] of Object.entries(manifest[framework])) {
      for (const dep of entry.componentDependencies) {
        if (!manifest[framework][dep]) {
          console.warn(
            `  ⚠ [${framework}] ${comp} depends on "${dep}" which is missing from manifest`,
          );
        }
      }
    }
  }

  // Copy usage examples from docs per framework
  for (const framework of FRAMEWORKS) {
    const docsDir = path.join(repoRoot, "apps", "docs", "src", "content", framework, "components");
    const usageDir = path.join(TEMPLATES_DIR, "usage-examples", framework);
    if (!fs.existsSync(docsDir)) continue;

    fs.ensureDirSync(usageDir);
    let copiedCount = 0;
    for (const comp of Object.keys(manifest[framework])) {
      const usageFile = path.join(docsDir, comp, "usage.mdx");
      if (fs.existsSync(usageFile)) {
        const demoFiles = findDemoFiles(framework, comp);
        const content = fs.readFileSync(usageFile, "utf-8");
        const processed = processUsageExample(content, demoFiles, framework);
        fs.writeFileSync(path.join(usageDir, `${comp}.md`), processed, "utf-8");
        copiedCount++;
      }
    }
    console.log(`  ✓ Copied ${copiedCount} ${framework} usage examples`);
  }

  const themeSourcePath = path.join(repoRoot, THEME_SOURCE);
  if (fs.existsSync(themeSourcePath)) {
    fs.copyFileSync(themeSourcePath, path.join(TEMPLATES_DIR, "theme.css"));
    console.log("  ✓ Copied theme.css");
  }

  fs.writeFileSync(MANIFEST_FILE, JSON.stringify(manifest, null, 2), "utf-8");
  console.log(`\n📄 Wrote manifest: ${MANIFEST_FILE}`);

  const totalFiles = fs
    .readdirSync(TEMPLATES_DIR, { recursive: true })
    .filter(
      (f) => typeof f === "string" && fs.statSync(path.join(TEMPLATES_DIR, f)).isFile(),
    ).length;

  console.log(
    `\n✅ Done! solid: ${Object.keys(manifest.solid).length}, react: ${Object.keys(manifest.react).length}, vue: ${Object.keys(manifest.vue).length}, svelte: ${Object.keys(manifest.svelte).length}, ${totalFiles} template files.\n`,
  );
}

main().catch((err) => {
  console.error("❌ Manifest generation failed:", err);
  process.exit(1);
});
