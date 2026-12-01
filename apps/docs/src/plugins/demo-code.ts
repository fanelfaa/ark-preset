/**
 * demo-code.ts — Vite plugin for docs
 *
 * ## Purpose
 *
 * The unified `ComponentPreview` demo card shows the live component AND its
 * source code in one block. This plugin powers the `?code` import suffix:
 *
 *   import AccordionBasicDemoCode from "@demos/accordion-demo/AccordionBasicDemo.tsx?code";
 *
 * It reads the demo file's source and exports it as a default-exported string,
 * with light transformations applied so the snippet is copy-paste-ready for
 * users:
 *
 *   1. `@ark-preset/solid`   → `~/components`  (user-facing import)
 *
 * Everything else — component names, props, JSX — is the real source, so the
 * displayed code can never drift from the rendered demo.
 */

import type { Plugin } from "vite";
import { readFileSync } from "node:fs";

const CODE_QUERY = "?code";

/** Rewrite the raw demo source for display inside a code block. */
export function rewriteDemoSource(source: string): string {
  let out = source;

  // Strip per-file React JSX pragma needed for dual-framework docs tsconfig
  out = out.replace(/^\/\*\*\s*@jsxImportSource\s+[^*]+\*\/\s*\n?/gm, "");

  // `@ark-preset/solid` or `@ark-preset/react` → `~/components/ui`
  out = out.replace(/from\s+["']@ark-preset\/(solid|react)["']/g, `from "~/components/ui"`);

  // `@ark-preset/core` → `~/components/ui/recipes`
  out = out.replace(/from\s+["']@ark-preset\/core["']/g, `from "~/components/ui/recipes"`);

  return out.trim();
}

export function demoCodePlugin(): Plugin {
  return {
    name: "demo-code",
    enforce: "pre",
    load(id) {
      if (!id.includes(CODE_QUERY)) return null;
      const filePath = id.split(CODE_QUERY)[0];
      try {
        const source = readFileSync(filePath, "utf-8");
        // Re-extract on demo file changes in dev
        this.addWatchFile(filePath);
        return `export default ${JSON.stringify(rewriteDemoSource(source))};`;
      } catch (e) {
        this.error(`[demo-code] failed to read ${filePath}: ${e}`);
      }
    },
  };
}
