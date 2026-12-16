/**
 * generate-content.ts — Shared installation docs generation logic
 */

import { readFileSync, existsSync, readdirSync } from "node:fs";
import { resolve, extname, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export const SUPPORTED_FRAMEWORKS = ["solid", "react", "vue", "svelte"] as const;

/** Source file extensions copied from each framework package into the CLI templates. */
const SOURCE_EXTENSIONS: Record<DocsFramework, string[]> = {
  solid: [".tsx"],
  react: [".tsx"],
  vue: [".vue", ".ts"],
  svelte: [".svelte", ".ts"],
};

/** Barrel entry file name inside a component directory. */
const INDEX_FILES = new Set(["index.tsx", "index.ts"]);
export type DocsFramework = (typeof SUPPORTED_FRAMEWORKS)[number];

export const PROJECT_ROOT = resolve(__dirname, "../../../..");
export const CORE_RECIPES_DIR = resolve(PROJECT_ROOT, "packages/core/src/recipes");

export function getComponentsSourceDir(framework: DocsFramework): string {
  return resolve(PROJECT_ROOT, `packages/${framework}/src`);
}

export function getFrameworkDocsDir(framework: DocsFramework): string {
  return resolve(PROJECT_ROOT, `apps/docs/src/content/${framework}/components`);
}

// Legacy exports kept for backward compatibility
export const SOLID_COMPONENTS_DIR = getComponentsSourceDir("solid");
export const DOCS_DIR = getFrameworkDocsDir("solid");

function camelToKebab(str: string): string {
  return str.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
}

export function findDependencies(component: string, files: { content: string }[]): string[] {
  const deps = new Set<string>();

  for (const file of files) {
    const content = file.content;

    const coreImportRe = /import(?:\s+type)?\s*\{([^}]+)\}\s*from\s+["']@ark-preset\/core["']/g;
    let match: RegExpExecArray | null;
    while ((match = coreImportRe.exec(content)) !== null) {
      const names = match[1].split(",").map((s) => s.trim());
      for (const name of names) {
        const cleanName = name.replace(/^type\s+/, "").trim();
        const recipeMatch = cleanName.match(/^(.+?)Variants$/);
        if (recipeMatch) {
          const dep = camelToKebab(recipeMatch[1]);
          if (dep !== component && dep !== "") {
            deps.add(dep);
          }
        }
      }
    }

    const relImportRe = /from\s+["']\.\.\/([^/"']+)["']/g;
    while ((match = relImportRe.exec(content)) !== null) {
      deps.add(match[1]);
    }
  }

  return [...deps].sort();
}

export function readFileSafe(filePath: string): string | null {
  try {
    return readFileSync(filePath, "utf-8");
  } catch {
    return null;
  }
}

export function getComponentSourceFiles(
  component: string,
  framework: DocsFramework = "solid",
): { filePath: string; label: string; content: string }[] {
  const sourceDir = getComponentsSourceDir(framework);
  const dirPath = resolve(sourceDir, component);

  if (!existsSync(dirPath)) {
    const flatPath = resolve(sourceDir, `${component}.tsx`);
    if (existsSync(flatPath)) {
      const content = readFileSync(flatPath, "utf-8");
      return [{ filePath: flatPath, label: `src/components/${component}.tsx`, content }];
    }
    return [];
  }

  const entries = readdirSync(dirPath, { withFileTypes: true });
  const extensions = SOURCE_EXTENSIONS[framework];
  const tsxFiles = entries
    .filter((e) => e.isFile() && extensions.some((ext) => e.name.endsWith(ext)))
    .sort((a, b) => {
      if (INDEX_FILES.has(a.name)) return 1;
      if (INDEX_FILES.has(b.name)) return -1;
      return a.name.localeCompare(b.name);
    });

  if (tsxFiles.length === 0) return [];

  return tsxFiles.map((entry) => {
    const content = readFileSync(resolve(dirPath, entry.name), "utf-8");
    return {
      filePath: resolve(dirPath, entry.name),
      label: `src/components/${component}/${entry.name}`,
      content,
    };
  });
}

function formatComponentCode(content: string, component: string): string {
  return content
    .replace(/from\s+["']@ark-preset\/core["']/g, `from "../recipes/${component}"`)
    .trimEnd();
}

export function generateInstallationContent(
  component: string,
  framework: DocsFramework = "solid",
): string | null {
  const recipePath = resolve(CORE_RECIPES_DIR, `${component}.ts`);
  const recipeContent = readFileSafe(recipePath);
  if (!recipeContent) return null;

  const componentFiles = getComponentSourceFiles(component, framework);
  const docsDir = getFrameworkDocsDir(framework);
  const sections: string[] = [];

  sections.push("## Installation\n");
  sections.push('import InstallTabs from "../../../../components/InstallTabs.tsx";\n');
  sections.push("<InstallTabs client:load>\n");
  sections.push('<div slot="cli">\n');
  sections.push("Run the following command to add the component to your project:\n");
  sections.push("```bash");
  sections.push(
    framework === "solid"
      ? `npx @ark-preset/cli@latest add ${component}`
      : `npx @ark-preset/cli@latest add ${component} -f ${framework}`,
  );
  sections.push("```\n");

  sections.push("</div>\n");
  sections.push('<div slot="manual">\n');

  sections.push(`Create the recipe file at \`src/components/recipes/${component}.ts\`:\n`);
  sections.push("```ts");
  sections.push(recipeContent.trimEnd());
  sections.push("```\n");

  if (componentFiles.length === 1) {
    const file = componentFiles[0];
    sections.push(`Create the component file at \`${file.label}\`:\n`);
    const ext = extname(file.label);
    sections.push("```" + ext.slice(1));
    sections.push(formatComponentCode(file.content, component));
    sections.push("```\n");
  } else if (componentFiles.length > 1) {
    const hasBaseAndIndex =
      componentFiles.some((f) => /\.base\.(tsx|vue|svelte|ts)$/.test(f.label)) &&
      componentFiles.some((f) => /\/index\.(tsx|ts)$/.test(f.label));

    if (hasBaseAndIndex) {
      sections.push("Create the component directory and files.\n");
    }

    for (const file of componentFiles) {
      if (hasBaseAndIndex) {
        sections.push(`\`${file.label}\`:\n`);
      } else {
        sections.push(`Create the component file at \`${file.label}\`:\n`);
      }
      const ext = extname(file.label);
      sections.push("```" + ext.slice(1));
      sections.push(formatComponentCode(file.content, component));
      sections.push("```\n");
    }
  }

  sections.push("</div>\n");
  sections.push("</InstallTabs>\n");

  sections.push(
    "> **Note:** Make sure your project has the Tailwind CSS theme variables set up " +
      "(`--background`, `--foreground`, `--ring`, `--border`, etc.) or override the " +
      "utility classes to match your design system.\n",
  );

  const deps = findDependencies(component, componentFiles);
  if (deps.length > 0) {
    const depLinks = deps
      .filter((d) => existsSync(resolve(docsDir, d)))
      .map((d) => `[${d}](/${framework}/components/${d})`)
      .join(", ");
    if (depLinks) {
      sections.push(
        "> **Dependencies:** This component imports shared recipes or sub-components from other packages. Make sure the following are also installed: " +
          depLinks +
          ".\n",
      );
    }
  }

  return sections.join("\n");
}

export function discoverComponents(framework: DocsFramework = "solid"): string[] {
  const docsDir = getFrameworkDocsDir(framework);
  if (!existsSync(docsDir)) return [];
  return readdirSync(docsDir, { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .map((e) => e.name)
    .filter((name) => existsSync(resolve(CORE_RECIPES_DIR, `${name}.ts`)));
}
