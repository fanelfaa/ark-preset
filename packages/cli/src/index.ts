#!/usr/bin/env node
import { Command } from "commander";

const program = new Command()
  .name("ark-preset")
  .description("Add UI components to your Solid.js, React or Vue project")
  .version("0.1.2");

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
  .command("mcp")
  .description("Start MCP server for AI agent integration (stdio)")
  .option("-t, --transport <type>", "Transport type (stdio)", "stdio")
  .action(async (options) => {
    const { mcpCommand } = await import("./commands/mcp.js");
    await mcpCommand(options);
  });

program.parse();
