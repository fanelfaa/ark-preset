import path from "path";
import { getInitHint } from "../shared/init.js";
import {
  detectFramework,
  getAvailableFrameworks,
  getComponentEntry,
  getFrameworkManifest,
  getManifestPaths,
  installComponentFiles,
  loadManifest,
  resolveWithDependencies,
} from "../shared/manifest.js";

export { detectFramework };

export async function addComponent(componentName: string, outputDir: string, framework?: string) {
  const { manifestPath, templatesDir, recipesDir } = getManifestPaths();
  const component = componentName.toLowerCase();
  const fw = (framework ?? detectFramework(path.resolve(outputDir))).toLowerCase();

  const manifest = loadManifest(manifestPath);
  if (!manifest) {
    console.error(
      `❌ component-manifest.json not found at ${manifestPath}\n` +
        "  Run the build script first: moon run @ark-preset/cli:generate-manifest\n" +
        "  Or reinstall the CLI package.",
    );
    process.exit(1);
  }

  const fwManifest = getFrameworkManifest(manifest, fw);
  if (!fwManifest) {
    console.error(`❌ Unknown framework: "${fw}"`);
    console.log(`  Available frameworks: ${getAvailableFrameworks(manifest).join(", ")}`);
    process.exit(1);
  }

  const entry = getComponentEntry(manifest, fw, component);
  if (!entry) {
    console.error(`❌ Unknown component: "${component}"`);
    console.log(`  Available components: ${Object.keys(fwManifest).sort().join(", ")}`);
    process.exit(1);
  }

  console.log(`\n📦 Adding "${component}" (framework: ${fw})...\n`);

  const resolved = resolveWithDependencies(manifest, fw, component, recipesDir);
  if (resolved.files.length === 0 && resolved.recipes.length === 0) {
    console.error(`❌ No files found for component "${component}"`);
    process.exit(1);
  }

  try {
    const result = await installComponentFiles(component, outputDir, resolved, {
      templatesDir,
      recipesDir,
    });
    for (const warning of result.errors) console.warn(`  ⚠ ${warning}`);
    for (const file of result.copiedFiles) console.log(`  ✓ Copied: ${file}`);
    for (const recipe of result.copiedRecipes) console.log(`  ✓ Copied recipe: ${recipe}`);
    for (const idx of result.updatedIndexes) console.log(`  ✓ Updated ${idx}`);
    if (result.copiedTheme) console.log("  ✓ Copied theme.css");
    console.log(`\n✅ "${component}" added successfully.\n`);
    const hint = getInitHint(path.resolve(outputDir), fw);
    if (hint) console.log(`ℹ ${hint}\n`);
  } catch (err) {
    console.error(`\n❌ Failed to add component: ${err}`);
    process.exit(1);
  }
}
