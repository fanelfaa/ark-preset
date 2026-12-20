import path from "path";
import { initProject } from "../shared/init.js";

export async function initCommand(options: {
  output: string;
  framework?: string;
  css?: string;
  install: boolean;
}) {
  try {
    const r = await initProject({ ...options, outputDir: options.output });
    console.log(`\n🔧 Initializing ark-preset (framework: ${r.framework})...\n`);
    if (r.themeCopied) console.log("  ✓ Copied theme.css");
    if (r.cssFile) {
      for (const line of r.addedImports)
        console.log(`  ✓ ${path.relative(process.cwd(), r.cssFile)}: ${line}`);
      if (!r.addedImports.length) console.log("  ✓ CSS imports already in place");
    }
    if (r.installed) console.log(`  ✓ Installed: ${r.missingPackages.join(", ")}`);
    else if (r.installCommand) console.log(`  ℹ Missing packages. Run: ${r.installCommand}`);
    for (const w of r.warnings) console.warn(`  ⚠ ${w}`);
    console.log("\n✅ Done.\n");
  } catch (err) {
    console.error(`\n❌ ${err instanceof Error ? err.message : err}`);
    process.exit(1);
  }
}
