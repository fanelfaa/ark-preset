#!/usr/bin/env node
import { createRequire } from "node:module";
import { Command } from "commander";

// ../package.json resolves from both src/ and dist/
const { version } = createRequire(import.meta.url)("../package.json") as { version: string };

const program = new Command()
  .name("ark-preset")
  .description("Add UI components to your Solid.js, React or Vue project")
  .version(version);

program
  .command("add")
  .argument("<component>", "Component name to add")
  .option("-o, --output <path>", "Output directory", "./src/components/ui")
  .option(
    "-f, --framework <type>",
    "Framework type (solid|react|vue|svelte) — auto-detected from package.json if omitted",
  )
  .action(async (component, options) => {
    const { addComponent } = await import("./commands/add.js");
    await addComponent(component, options.output, options.framework);
  });

program
  .command("init")
  .description("Set up the project: theme.css, CSS imports (tw-animate-css) and required packages")
  .option(
    "-o, --output <path>",
    "Components directory (theme.css goes here)",
    "./src/components/ui",
  )
  .option(
    "-f, --framework <type>",
    "Framework type (solid|react|vue|svelte) — auto-detected if omitted",
  )
  .option("--css <path>", "CSS entry file — auto-detected if omitted")
  .option("--no-install", "Do not install missing packages, only print the command")
  .action(async (options) => {
    const { initCommand } = await import("./commands/init.js");
    await initCommand(options);
  });

program
  .command("mcp")
  .description("Start MCP server for AI agent integration (stdio)")
  .option("-t, --transport <type>", "Transport type (stdio)", "stdio")
  .action(async (options) => {
    const { mcpCommand } = await import("./commands/mcp.js");
    await mcpCommand(options);
  });

program.parse();
