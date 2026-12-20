/**
 * ark-preset MCP Server
 *
 * Provides MCP tools for AI agents to interact with the ark-preset component library
 * across supported frameworks (Solid.js, React, Vue and Svelte).
 */

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import fs from "fs-extra";
import path from "path";
import { getInitHint, initProject } from "../shared/init.js";
import {
  getAvailableFrameworks,
  getFrameworkManifest,
  getManifestPaths,
  detectFramework,
  installComponentFiles,
  loadManifest,
  resolveWithDependencies,
  SUPPORTED_FRAMEWORKS,
  type Framework,
} from "../shared/manifest.js";

const {
  packageRoot: PACKAGE_ROOT,
  manifestPath: MANIFEST_PATH,
  templatesDir: TEMPLATES_DIR,
  recipesDir: RECIPES_DIR,
} = getManifestPaths();

const frameworkSchema = z
  .enum(SUPPORTED_FRAMEWORKS)
  .optional()
  .default("solid")
  .describe("Target framework: solid, react, vue or svelte");

function readFileSafe(filePath: string): string | null {
  try {
    return fs.readFileSync(filePath, "utf-8");
  } catch {
    return null;
  }
}

function getPackageVersion(): string {
  const candidates = [
    path.join(PACKAGE_ROOT, "package.json"),
    path.resolve(PACKAGE_ROOT, "..", "package.json"),
  ];
  for (const p of candidates) {
    try {
      return JSON.parse(fs.readFileSync(p, "utf-8")).version || "0.1.0";
    } catch {
      // continue
    }
  }
  return "0.1.0";
}

interface ComponentInfo {
  name: string;
  hasRecipe: boolean;
  hasWrapper: boolean;
  recipeDependencies: string[];
  componentDependencies: string[];
  templateFiles: string[];
  recipePath: string | null;
}

function buildComponentsList(framework: Framework): ComponentInfo[] {
  const manifest = loadManifest(MANIFEST_PATH);
  if (!manifest) return [];
  const fwManifest = getFrameworkManifest(manifest, framework);
  if (!fwManifest) return [];

  const components: ComponentInfo[] = [];

  for (const [name, entry] of Object.entries(fwManifest)) {
    const recipePath = path.join(RECIPES_DIR, `${name}.ts`);
    const hasRecipe = fs.existsSync(recipePath);

    components.push({
      name,
      hasRecipe,
      hasWrapper: entry.files.length > 0,
      recipeDependencies: entry.recipeDependencies,
      componentDependencies: entry.componentDependencies,
      templateFiles: entry.files,
      recipePath: hasRecipe ? recipePath : null,
    });
  }

  return components.sort((a, b) => a.name.localeCompare(b.name));
}

function getComponentByName(name: string, framework: Framework): ComponentInfo | null {
  return buildComponentsList(framework).find((c) => c.name === name) ?? null;
}

export async function createServer(): Promise<McpServer> {
  const version = getPackageVersion();
  const server = new McpServer(
    {
      name: "ark-preset",
      version,
    },
    {
      capabilities: {
        tools: {},
      },
      instructions: `# ark-preset MCP Server

Ark Preset is an opinionated UI component library built on Ark UI primitives with tailwind-variants styling for Solid.js, React, Vue and Svelte projects.

## Key Concepts

- **Component**: A UI component (e.g., "button", "dialog", "select")
- **Recipe**: A tailwind-variants (tv()) styling definition that defines variants and slots
- **Wrapper**: A Solid.js, React, Vue or Svelte component that wraps an Ark UI primitive with the recipe styling
- **Dependencies**: Components can depend on other components' recipes or components (e.g., select depends on scroll-area)

## Workflow

1. Use \`ark_preset_init\` once per project: it copies theme.css and adds the tw-animate-css import. Run the install command it returns. Without tw-animate-css, dialog, popover and similar components do not animate.
2. Use \`ark_preset_list_components\` to discover available components for a framework
3. Use \`ark_preset_get_component\` to inspect a component's details
4. Use \`ark_preset_add_component\` to generate component files into your project
5. Use \`ark_preset_get_recipe\` to view the raw styling recipe source
6. Use \`ark_preset_get_component_usage\` to get JSX usage examples for a component`,
    },
  );

  server.registerTool(
    "ark_preset_list_components",
    {
      description: "List all available ark-preset components for a framework with their status.",
      inputSchema: {
        framework: frameworkSchema,
        filter: z
          .enum(["all", "done", "pending"])
          .optional()
          .default("all")
          .describe("Filter by status: all, done (recipe+wrapper), or pending"),
      },
    },
    async (args) => {
      const framework = (args.framework ?? "solid") as Framework;
      const components = buildComponentsList(framework);
      const filter = args.filter ?? "all";

      const filtered = components.filter((c) => {
        if (filter === "done") return c.hasRecipe && c.hasWrapper;
        if (filter === "pending") return !c.hasRecipe || !c.hasWrapper;
        return true;
      });

      const lines = filtered.map((c) => {
        const status = c.hasRecipe && c.hasWrapper ? "✅" : "⬜";
        const deps = [
          ...c.recipeDependencies.map((d) => `recipe:${d}`),
          ...c.componentDependencies.map((d) => `comp:${d}`),
        ];
        const depStr = deps.length > 0 ? ` (depends on: ${deps.join(", ")})` : "";
        return `- ${status} **${c.name}**${depStr}`;
      });

      return {
        content: [
          {
            type: "text",
            text:
              `Total: ${filtered.length}/${components.length} components (framework: ${framework})` +
              (filter !== "all" ? ` (filter: ${filter})` : "") +
              "\n\n" +
              lines.join("\n"),
          },
        ],
      };
    },
  );

  server.registerTool(
    "ark_preset_get_component",
    {
      description:
        "Get detailed information about a specific ark-preset component for a framework.",
      inputSchema: {
        component: z
          .string()
          .describe("Component name (kebab-case, e.g., 'alert-dialog', 'select')"),
        framework: frameworkSchema,
      },
    },
    async (args) => {
      const name = args.component;
      const framework = (args.framework ?? "solid") as Framework;
      const component = getComponentByName(name, framework);

      if (!component) {
        const all = buildComponentsList(framework);
        return {
          content: [
            {
              type: "text",
              text: `❌ Component "${name}" not found for "${framework}".\n\nAvailable components: ${all.map((c) => `\`${c.name}\``).join(", ")}`,
            },
          ],
          isError: true,
        };
      }

      const recipeContent = component.recipePath ? readFileSafe(component.recipePath) : null;

      const sections: string[] = [
        `# ${component.name} (${framework})`,
        "",
        `**Status:** ${component.hasRecipe && component.hasWrapper ? "✅ Fully implemented" : "⬜ Incomplete"}`,
        `**Has recipe:** ${component.hasRecipe ? "✅" : "❌"}`,
        `**Has wrapper:** ${component.hasWrapper ? "✅" : "❌"}`,
        "",
        "## Dependencies",
        `**Recipe deps:** ${component.recipeDependencies.length > 0 ? component.recipeDependencies.join(", ") : "(none)"}`,
        `**Component deps:** ${component.componentDependencies.length > 0 ? component.componentDependencies.join(", ") : "(none)"}`,
        "",
        "## Template Files",
        component.templateFiles.length > 0
          ? component.templateFiles.map((f) => `- \`${f}\``).join("\n")
          : "(none)",
      ];

      if (recipeContent) {
        sections.push("", "## Recipe Source", "", "```ts", recipeContent, "```");
      }

      return {
        content: [{ type: "text", text: sections.join("\n") }],
      };
    },
  );

  server.registerTool(
    "ark_preset_get_component_usage",
    {
      description: "Get JSX usage examples for a specific ark-preset component and framework.",
      inputSchema: {
        component: z.string().describe("Component name (kebab-case, e.g., 'button', 'select')"),
        framework: frameworkSchema,
      },
    },
    async (args) => {
      const name = args.component;
      const framework = (args.framework ?? "solid") as Framework;
      const usageFile = path.join(TEMPLATES_DIR, "usage-examples", framework, `${name}.md`);
      const content = readFileSafe(usageFile);

      if (!content) {
        return {
          content: [
            {
              type: "text",
              text: `❌ Usage example not found for "${name}" (${framework}). Use ark_preset_list_components first.`,
            },
          ],
          isError: true,
        };
      }

      return {
        content: [
          { type: "text", text: `# ${name} (${framework}) — Usage Examples\n\n${content}` },
        ],
      };
    },
  );

  server.registerTool(
    "ark_preset_search_components",
    {
      description: "Search for components by name or keyword within a framework.",
      inputSchema: {
        query: z.string().describe("Search query (case-insensitive substring match)"),
        framework: frameworkSchema,
      },
    },
    async (args) => {
      const query = args.query.toLowerCase();
      const framework = (args.framework ?? "solid") as Framework;
      const components = buildComponentsList(framework);
      const matched = components.filter((c) => c.name.includes(query));

      if (matched.length === 0) {
        return {
          content: [
            {
              type: "text",
              text: `No components match "${args.query}" (${framework}).\n\nAvailable components: ${components.map((c) => `\`${c.name}\``).join(", ")}`,
            },
          ],
        };
      }

      const lines = matched.map((c) => {
        const status = c.hasRecipe && c.hasWrapper ? "✅" : "⬜";
        return `- ${status} **${c.name}**${c.recipeDependencies.length > 0 ? ` (depends: ${c.recipeDependencies.join(", ")})` : ""}`;
      });

      return {
        content: [
          {
            type: "text",
            text: `Found ${matched.length} component(s) matching "${args.query}" (${framework}):\n\n${lines.join("\n")}`,
          },
        ],
      };
    },
  );

  server.registerTool(
    "ark_preset_get_recipe",
    {
      description: "Get the raw tailwind-variants recipe source for a component.",
      inputSchema: {
        component: z.string().describe("Component name (kebab-case, e.g., 'button', 'dialog')"),
      },
    },
    async (args) => {
      const name = args.component;
      const recipeFile = path.join(RECIPES_DIR, `${name}.ts`);
      const content = readFileSafe(recipeFile);

      if (!content) {
        const all = buildComponentsList("solid").filter((c) => c.hasRecipe);
        return {
          content: [
            {
              type: "text",
              text: `❌ Recipe not found for "${name}".\n\nAvailable recipes: ${all.map((c) => `\`${c.name}\``).join(", ")}`,
            },
          ],
          isError: true,
        };
      }

      return {
        content: [{ type: "text", text: `# ${name} Recipe\n\n\`\`\`ts\n${content}\n\`\`\`` }],
      };
    },
  );

  server.registerTool(
    "ark_preset_add_component",
    {
      description: "Generate component files into your Solid.js, React, Vue or Svelte project.",
      inputSchema: {
        component: z.string().describe("Component name to generate (kebab-case)"),
        output: z
          .string()
          .optional()
          .default("./src/components/ui")
          .describe("Output directory for generated components"),
        framework: z
          .enum(SUPPORTED_FRAMEWORKS)
          .optional()
          .describe("Target framework; auto-detected from the nearest package.json if omitted"),
      },
    },
    async (args) => {
      const componentName = args.component.toLowerCase();
      const outputDir = args.output ?? "./src/components/ui";
      const framework = args.framework ?? detectFramework(path.resolve(outputDir));

      const manifest = loadManifest(MANIFEST_PATH);
      if (!manifest) {
        return {
          content: [
            {
              type: "text",
              text: "❌ Cannot load component manifest. Make sure the CLI is built correctly.",
            },
          ],
          isError: true,
        };
      }

      const fwManifest = getFrameworkManifest(manifest, framework);
      if (!fwManifest) {
        return {
          content: [
            {
              type: "text",
              text: `❌ Framework "${framework}" not found in manifest. Available: ${getAvailableFrameworks(manifest).join(", ")}`,
            },
          ],
          isError: true,
        };
      }

      if (!fwManifest[componentName]) {
        const available = Object.keys(fwManifest).sort();
        return {
          content: [
            {
              type: "text",
              text: `❌ Component "${componentName}" not found for "${framework}".\n\nAvailable components: ${available.map((c) => `\`${c}\``).join(", ")}`,
            },
          ],
          isError: true,
        };
      }

      const resolved = resolveWithDependencies(manifest, framework, componentName, RECIPES_DIR);
      const result = await installComponentFiles(componentName, outputDir, resolved, {
        templatesDir: TEMPLATES_DIR,
        recipesDir: RECIPES_DIR,
      });

      const successMsg =
        result.writtenFiles.length > 0
          ? `✅ Generated ${result.writtenFiles.length} file(s) for "${componentName}" (${framework}):\n\n${result.writtenFiles.map((f) => `- \`${f}\``).join("\n")}`
          : "⚠ No files were generated.";

      const errorMsg =
        result.errors.length > 0
          ? `\n\n⚠ Warnings/errors:\n${result.errors.map((e) => `- ${e}`).join("\n")}`
          : "";

      const hint = getInitHint(path.resolve(outputDir), framework);
      const hintMsg = hint ? `\n\nℹ ${hint} Use \`ark_preset_init\`.` : "";

      return {
        content: [{ type: "text", text: `${successMsg}${errorMsg}${hintMsg}` }],
      };
    },
  );

  server.registerTool(
    "ark_preset_init",
    {
      description:
        "One-time project setup: copy theme.css and add the tw-animate-css and theme.css imports to your CSS entry file. Does not install packages; it returns the install command to run. Run this before adding components, or dialog, popover and similar will not animate.",
      inputSchema: {
        output: z
          .string()
          .optional()
          .default("./src/components/ui")
          .describe("Components directory (theme.css is copied here)"),
        framework: z
          .enum(SUPPORTED_FRAMEWORKS)
          .optional()
          .describe("Target framework; auto-detected from the nearest package.json if omitted"),
        css: z
          .string()
          .optional()
          .describe('CSS entry file with @import "tailwindcss"; auto-detected if omitted'),
      },
    },
    async (args) => {
      try {
        const r = await initProject({
          outputDir: args.output ?? "./src/components/ui",
          framework: args.framework,
          css: args.css,
          install: false,
        });
        const lines = [`✅ Init done (${r.framework}).`, ""];
        if (r.themeCopied) lines.push("- Copied `theme.css`");
        for (const l of r.addedImports) lines.push(`- Added \`${l}\` to \`${r.cssFile}\``);
        if (r.cssFile && !r.themeCopied && !r.addedImports.length)
          lines.push("- Nothing to change, already set up.");
        if (r.installCommand)
          lines.push(
            "",
            `Run this to install the missing packages:`,
            "",
            `\`${r.installCommand}\``,
          );
        for (const w of r.warnings) lines.push("", `⚠ ${w}`);
        return { content: [{ type: "text", text: lines.join("\n") }] };
      } catch (err) {
        return {
          content: [{ type: "text", text: `❌ ${err instanceof Error ? err.message : err}` }],
          isError: true,
        };
      }
    },
  );

  server.registerTool(
    "ark_preset_get_dependency_graph",
    {
      description: "Get the dependency graph of ark-preset components for a framework.",
      inputSchema: {
        component: z
          .string()
          .optional()
          .describe("Optional: focus on a specific component's dependencies"),
        framework: frameworkSchema,
      },
    },
    async (args) => {
      const manifest = loadManifest(MANIFEST_PATH);
      if (!manifest) {
        return {
          content: [{ type: "text", text: "❌ Cannot load manifest." }],
          isError: true,
        };
      }

      const framework = (args.framework ?? "solid") as Framework;
      const components = getFrameworkManifest(manifest, framework);
      if (!components) {
        return {
          content: [{ type: "text", text: `❌ Framework "${framework}" not found in manifest.` }],
          isError: true,
        };
      }

      const focus = args.component;
      if (focus) {
        const entry = components[focus];
        if (!entry) {
          return {
            content: [
              { type: "text", text: `❌ Component "${focus}" not found for "${framework}".` },
            ],
            isError: true,
          };
        }

        const dependents = Object.entries(components)
          .filter(
            ([name, e]) =>
              name !== focus &&
              (e.recipeDependencies.includes(focus) || e.componentDependencies.includes(focus)),
          )
          .map(([name]) => `  \`${name}\` → \`${focus}\``);

        const lines = [
          `# Dependency Graph: ${focus} (${framework})\n`,
          "## Recipe Dependencies (styling)",
          ...(entry.recipeDependencies.length > 0
            ? entry.recipeDependencies.map((d) => `  \`${focus}\` → \`${d}\` (recipe)`)
            : ["  (none)"]),
          "",
          `## Component Dependencies (${framework})`,
          ...(entry.componentDependencies.length > 0
            ? entry.componentDependencies.map((d) => `  \`${focus}\` → \`${d}\` (component)`)
            : ["  (none)"]),
          "",
          "## Reverse Dependents",
          ...(dependents.length > 0 ? dependents : ["  (none)"]),
        ];

        return {
          content: [{ type: "text", text: lines.join("\n") }],
        };
      }

      const lines = [`# Full Dependency Graph (${framework})\n`];
      for (const [name, entry] of Object.entries(components)) {
        const deps = [
          ...entry.recipeDependencies.map((d) => `recipe:${d}`),
          ...entry.componentDependencies.map((d) => `comp:${d}`),
        ];
        lines.push(
          deps.length > 0
            ? `- \`${name}\` → ${deps.join(", ")}`
            : `- \`${name}\` (no dependencies)`,
        );
      }

      return {
        content: [{ type: "text", text: lines.join("\n") }],
      };
    },
  );

  server.registerTool(
    "ark_preset_get_manifest",
    {
      description: "Get raw manifest data for all frameworks and components.",
      inputSchema: {
        format: z
          .enum(["json", "text"])
          .optional()
          .default("json")
          .describe("Output format: json (full JSON) or text (summary)"),
        framework: frameworkSchema,
      },
    },
    async (args) => {
      const manifest = loadManifest(MANIFEST_PATH);
      if (!manifest) {
        return {
          content: [{ type: "text", text: "❌ Cannot load manifest." }],
          isError: true,
        };
      }

      const format = args.format ?? "json";
      if (format === "json") {
        return {
          content: [
            { type: "text", text: `\`\`\`json\n${JSON.stringify(manifest, null, 2)}\n\`\`\`` },
          ],
        };
      }

      const framework = (args.framework ?? "solid") as Framework;
      const fwManifest = getFrameworkManifest(manifest, framework) ?? {};
      const components = Object.keys(fwManifest);
      const totalFiles = components.reduce((acc, c) => acc + fwManifest[c].files.length, 0);
      const totalRecipes = components.reduce((acc, c) => acc + fwManifest[c].recipes.length, 0);

      return {
        content: [
          {
            type: "text",
            text: [
              `# Manifest Summary (${framework})`,
              `**Version:** ${manifest.version}`,
              `**Frameworks:** ${getAvailableFrameworks(manifest).join(", ")}`,
              `**Components:** ${components.length}`,
              `**Template files:** ${totalFiles}`,
              `**Recipes:** ${totalRecipes}`,
              "",
              "**Components:**",
              ...components.map((c) => {
                const e = fwManifest[c];
                return `- \`${c}\` (${e.files.length} files, ${e.recipes.length} recipes)`;
              }),
            ].join("\n"),
          },
        ],
      };
    },
  );

  return server;
}

export async function runServer(): Promise<void> {
  const server = await createServer();
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

const scriptFile = process.argv[1] ?? "";
const isMain = scriptFile.endsWith("server.ts") || scriptFile.endsWith("server.js");
if (isMain) {
  runServer().catch((err) => {
    console.error("MCP server error:", err);
    process.exit(1);
  });
}
