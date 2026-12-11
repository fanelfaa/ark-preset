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
const VIRTUAL_PREFIX = "\0demo-code:";

/** Rewrite the raw demo source for display inside a code block. */
export function rewriteDemoSource(source: string): string {
  let out = source;

  // Strip per-file React JSX pragma needed for dual-framework docs tsconfig
  out = out.replace(/^\/\*\*\s*@jsxImportSource\s+[^*]+\*\/\s*\n?/gm, "");

  // `@ark-preset/solid`, `@ark-preset/react`, `@ark-preset/vue` or `@ark-preset/svelte` → `~/components/ui`
  out = out.replace(
    /from\s+["']@ark-preset\/(solid|react|vue|svelte)["']/g,
    `from "~/components/ui"`,
  );

  // `@ark-preset/core` → `~/components/ui/recipes`
  out = out.replace(/from\s+["']@ark-preset\/core["']/g, `from "~/components/ui/recipes"`);

  return out.trim();
}

export function demoCodePlugin(): Plugin {
  return {
    name: "demo-code",
    enforce: "pre",
    // Resolve `X?code` to a virtual module so framework plugins (e.g. plugin-vue for
    // `.vue` files) never try to compile the exported source string.
    async resolveId(source, importer, options) {
      if (!source.endsWith(CODE_QUERY)) return null;
      const resolved = await this.resolve(source.slice(0, -CODE_QUERY.length), importer, {
        ...options,
        skipSelf: true,
      });
      // The `.js` suffix keeps vite-plugin-svelte (which matches `.svelte` ids) from compiling it.
      return resolved ? `${VIRTUAL_PREFIX}${resolved.id}.js` : null;
    },
    load(id) {
      if (!id.startsWith(VIRTUAL_PREFIX)) return null;
      const filePath = id.slice(VIRTUAL_PREFIX.length, -".js".length);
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
