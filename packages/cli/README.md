# `@ark-preset/cli` — UI Component Generator

CLI tool to generate Ark UI components into your Solid.js, React or Vue project.

```bash
npx @ark-preset/cli add button
```

## Usage

```bash
# One-time setup: theme.css, tw-animate-css import, required packages
npx @ark-preset/cli init

# Add a component
npx @ark-preset/cli add button

# Specify output directory
npx @ark-preset/cli add card -o ./src/components/ui

# Specify framework
npx @ark-preset/cli add button -f solid
npx @ark-preset/cli add button -f react
npx @ark-preset/cli add button -f vue
```

`init` copies `theme.css`, adds `@import "tw-animate-css"` and the theme import to your CSS entry file
(auto-detected, or pass `--css <file>`), and installs missing packages (`--no-install` only prints the
command). Without `tw-animate-css`, components such as dialog and popover do not animate.

## Options

| Option                   | Description                                        | Default               |
| ------------------------ | -------------------------------------------------- | --------------------- |
| `-o, --output <path>`    | Output directory                                   | `./src/components/ui` |
| `-f, --framework <type>` | Framework: `solid` \| `react` \| `vue` \| `svelte` | `solid`               |

## Output Structure

```
./src/components/
├── ui/
│   ├── button/index.tsx   # Component source
│   └── index.ts           # Barrel export
└── recipes/
    ├── button.ts          # tv() recipe
    └── index.ts           # Barrel export
```

## MCP Server (AI Agent Integration)

Run a [Model Context Protocol](https://modelcontextprotocol.io) server so AI coding agents
can discover components, inspect recipes, and generate files directly.

```bash
npx @ark-preset/cli@latest mcp
```

Configure in your MCP client (`claude.json`, `cursor.json`, etc.):

```json
{
  "mcpServers": {
    "ark-preset": {
      "command": "npx",
      "args": ["@ark-preset/cli@latest", "mcp"]
    }
  }
}
```

**Lower memory:** `npx` keeps an extra `npm exec` process alive (about 100 MB) next to the server.
Install the CLI globally and run the binary directly to avoid it:

```bash
npm i -g @ark-preset/cli@latest
```

```json
{
  "mcpServers": {
    "ark-preset": {
      "command": "ark-preset",
      "args": ["mcp"]
    }
  }
}
```

If your MCP client does not find `ark-preset`, use the full path from `which ark-preset`.
Update with `npm i -g @ark-preset/cli@latest`.

### Available Tools

| Tool                              | Description                                                             |
| --------------------------------- | ----------------------------------------------------------------------- |
| `ark_preset_list_components`      | List all 46 components with ✅/⬜ status and dependencies               |
| `ark_preset_get_component`        | Full component details — recipe source, template files, deps            |
| `ark_preset_search_components`    | Search components by keyword                                            |
| `ark_preset_init`                 | One-time setup: theme.css and CSS imports; returns the install command  |
| `ark_preset_add_component`        | Generate component files into your project                              |
| `ark_preset_get_recipe`           | View raw `tv()` recipe source                                           |
| `ark_preset_get_dependency_graph` | Query dependency relationships between components                       |
| `ark_preset_get_manifest`         | Dump component manifest as JSON or text summary                         |
| `ark_preset_get_component_usage`  | Get JSX usage examples for a component (variants, event handlers, etc.) |

> **Note:** Complementary to the Ark UI MCP server. Ark UI MCP provides upstream
> component info (props, examples). Ark Preset MCP provides preset-specific info
> (which components have wrappers, recipe styling, code generation).
