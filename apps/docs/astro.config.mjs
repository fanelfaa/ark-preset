import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import solidJs from "@astrojs/solid-js";
import tailwindcss from "@tailwindcss/vite";
import mdx from "@astrojs/mdx";
import { rehypeCustomCodeBlock } from "./src/plugins/rehype-custom-code-block.mjs";
import { unified } from "@astrojs/markdown-remark";

import { demoCodePlugin } from "./src/plugins/demo-code.ts";
import { installationWatcherPlugin } from "./src/plugins/installation-watcher.ts";

// https://astro.build/config
export default defineConfig({
  integrations: [
    solidJs({
      exclude: ["**/src/content/react/**", "**/packages/react/**"],
    }),
    react({
      include: ["**/src/content/react/**", "**/packages/react/**"],
    }),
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
