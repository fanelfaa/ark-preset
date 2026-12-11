/**
 * installation-watcher.ts — Vite plugin for auto-generating installation docs
 */

import { resolve } from "node:path";
import { type Plugin } from "vite";
import {
  discoverComponents,
  generateInstallationContent,
  getFrameworkDocsDir,
  SUPPORTED_FRAMEWORKS,
  type DocsFramework,
} from "../shared/generate-content";
import { writeFileSync, existsSync, mkdirSync } from "node:fs";

function writeInstallationDoc(component: string, framework: DocsFramework): boolean {
  const content = generateInstallationContent(component, framework);
  if (!content) return false;
  const compDir = resolve(getFrameworkDocsDir(framework), component);
  if (!existsSync(compDir)) mkdirSync(compDir, { recursive: true });
  writeFileSync(resolve(compDir, "installation.mdx"), content, "utf-8");
  return true;
}

export function installationWatcherPlugin(): Plugin {
  return {
    name: "vite-plugin-installation-watcher",

    buildStart() {
      let total = 0;
      for (const framework of SUPPORTED_FRAMEWORKS) {
        const components = discoverComponents(framework);
        for (const component of components) {
          if (writeInstallationDoc(component, framework)) total++;
        }
      }
      console.log(`[installation-watcher] Generated docs for ${total} component pages`);
    },

    handleHotUpdate({ file, server }) {
      const frameworksToUpdate: DocsFramework[] = [];
      let componentName = "";

      if (file.includes("packages/core/src/recipes/")) {
        const match = file.match(/packages\/core\/src\/recipes\/([^.]+)\.ts/);
        if (match) {
          componentName = match[1];
          frameworksToUpdate.push(...SUPPORTED_FRAMEWORKS);
        }
      } else {
        for (const fw of SUPPORTED_FRAMEWORKS) {
          const prefix = `packages/${fw}/src/`;
          if (file.includes(prefix)) {
            const match = file.match(new RegExp(`packages/${fw}/src/([^/]+)`));
            if (match) {
              componentName = match[1].replace(/\.(tsx|vue|svelte|ts)$/, "");
              frameworksToUpdate.push(fw);
            }
          }
        }
      }

      if (!componentName || frameworksToUpdate.length === 0) return;

      let regenerated = false;
      for (const fw of frameworksToUpdate) {
        if (writeInstallationDoc(componentName, fw)) {
          regenerated = true;
          console.log(`[installation-watcher] Regenerated ${fw} docs for ${componentName}`);
        }
      }
      if (regenerated) {
        server.ws.send({ type: "full-reload", path: "*" });
      }
    },
  };
}
