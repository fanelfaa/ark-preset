import { writeFileSync, existsSync, mkdirSync } from "node:fs";
import { resolve, relative } from "node:path";
import {
  discoverComponents,
  generateInstallationContent,
  getFrameworkDocsDir,
  PROJECT_ROOT,
  SUPPORTED_FRAMEWORKS,
} from "../src/shared/generate-content";

function main() {
  const args = process.argv.slice(2);
  let total = 0;

  for (const framework of SUPPORTED_FRAMEWORKS) {
    const components = args.length === 0 ? discoverComponents(framework) : args;
    const outDir = getFrameworkDocsDir(framework);

    for (const component of components) {
      const content = generateInstallationContent(component, framework);
      if (!content) continue;
      const compDir = resolve(outDir, component);
      if (!existsSync(compDir)) mkdirSync(compDir, { recursive: true });
      const outPath = resolve(compDir, "installation.mdx");
      writeFileSync(outPath, content, "utf-8");
      console.log(`  ✓ Generated (${framework}): ${relative(PROJECT_ROOT, outPath)}`);
      total++;
    }
  }

  if (total === 0) {
    console.error("No installation docs generated.");
    process.exit(1);
  }
  console.log(`\nDone (${total} files).`);
}

main();
