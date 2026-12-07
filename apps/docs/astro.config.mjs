import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import solidJs from "@astrojs/solid-js";
import vue from "@astrojs/vue";
import tailwindcss from "@tailwindcss/vite";
import mdx from "@astrojs/mdx";
import { rehypeCustomCodeBlock } from "./src/plugins/rehype-custom-code-block.mjs";
import { unified } from "@astrojs/markdown-remark";

import { demoCodePlugin } from "./src/plugins/demo-code.ts";
import { installationWatcherPlugin } from "./src/plugins/installation-watcher.ts";

// Dev only: React Refresh instruments `use*` calls (e.g. `useDialog`) in Vue SFC scripts, and the
// Refresh globals do not exist during SSR. Stub them so Vue modules evaluate (client stub: Layout.astro).
globalThis.$RefreshSig$ ??= () => (type) => type;
globalThis.$RefreshReg$ ??= () => {};

// https://astro.build/config
export default defineConfig({
  integrations: [
    solidJs({
      exclude: ["**/src/content/react/**", "**/packages/react/**"],
    }),
    react({
      include: ["**/src/content/react/**", "**/packages/react/**"],
    }),
    vue(),
    mdx(),
  ],
  vite: {
    plugins: [tailwindcss(), demoCodePlugin(), installationWatcherPlugin()],
    optimizeDeps: {
      // Pre-bundle deps used by islands so hydration never hits a
      // mid-session re-optimization ("Outdated Optimize Dep" -> dead islands).
      include: [
        "@tanstack/solid-form",
        "zod",
        "@internationalized/date",
        "@ark-ui/solid",
        "solid-js",
        "solid-js/web",
        "solid-js/store",
        "react",
        "react-dom",
        "react-dom/client",
        "@ark-ui/react",
        "vue",
        "@ark-ui/vue",
      ],
    },
  },
  markdown: {
    processor: unified({
      rehypePlugins: [rehypeCustomCodeBlock],
    }),
    shikiConfig: {
      theme: "github-dark",
    },
  },
});
