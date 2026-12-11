# PROJECT KNOWLEDGE BASE

**Generated:** 2026-06-17 10:01:41 UTC
**Commit:** 4c03836b
**Branch:** main

## OVERVIEW

Monorepo UI library with Ark UI primitives, Solid.js, React, Vue and Svelte implementations, CLI tool, and documentation site. 51/88 components done.

## STRUCTURE

```
.
├── packages/          # UI libraries and CLI
│   ├── core/          # 47 styling recipes (tailwind-variants)
│   ├── solid/         # 46 Solid.js component wrappers
│   ├── react/         # 46 React 19+ component wrappers
│   ├── vue/           # 46 Vue 3.5+ SFC components
│   ├── svelte/        # 46 Svelte 5 components
│   └── cli/           # CLI for component generation (@ark-preset/cli)
├── apps/              # Applications
│   └── docs/          # Documentation site (Astro + Solid.js islands, Solid/React content collections)
├── .moon/             # Moonrepo configuration
├── .agents/           # Agent rule files (moon, solid conventions)
└── COMPONENT_TODOS.md # Implementation progress tracker
```

## WHERE TO LOOK

| Task                     | Location                         | Notes                                                          |
| ------------------------ | -------------------------------- | -------------------------------------------------------------- |
| Add new component recipe | packages/core/src/recipes/       | Create \*.ts file with tv() slots and variants                 |
| Add Solid.js component   | packages/solid/src/<component>/  | Create directory with .base.tsx + index.tsx                    |
| Add React component      | packages/react/src/<component>/  | Same layout as solid; see packages/react/AGENTS.md             |
| Add Vue component        | packages/vue/src/<component>/    | One .vue per part + index.ts; see packages/vue/AGENTS.md       |
| Add Svelte component     | packages/svelte/src/<component>/ | One .svelte per part + index.ts; see packages/svelte/AGENTS.md |
| Update CLI templates     | packages/cli/src/                | Run `generate-manifest` after source changes                   |
| Update documentation     | apps/docs/src/content/docs/      | Edit MDX files per component                                   |
| Add component demo       | apps/docs/src/components/demos/  | Create demo directory with island component                    |
| Check component status   | COMPONENT_TODOS.md               | 51 done, 37 pending                                            |
| Check .agents rules      | .agents/rules/                   | moon/, solid/ subdirectories with convention files             |

## CODE MAP

| Symbol              | Type      | Location                            | Refs | Role                             |
| ------------------- | --------- | ----------------------------------- | ---- | -------------------------------- |
| buttonVariants      | variable  | packages/core/src/recipes/button.ts | 3    | Button styling (tv)              |
| inputVariants       | variable  | packages/core/src/recipes/input.ts  | 3    | Input styling (tv)               |
| Button              | component | packages/solid/src/button/          | 3    | Solid.js Button wrapper          |
| @ark-preset/cli     | binary    | packages/cli/src/index.ts           | 1    | CLI entry (bin: ui)              |
| createToaster       | function  | packages/solid/src/toast/           | 1    | Re-exported from @ark-ui/solid   |
| generate-content.ts | module    | apps/docs/src/shared/               | 2    | Shared between Vite plugin + CLI |

## CONVENTIONS

- **Git & Branches**: See [.agents/rules/git.md](.agents/rules/git.md) for branch naming (`feat/`, `fix/`) and Conventional Commits rules.
- Use Ark UI primitives as base for all components
- Style with tailwind-variants tv() function in core recipes
- Framework wrappers (solid) delegate to Ark UI with minimal props
- Export variants from core/index.ts and components from framework/index.ts
- CLI bin is `ark-preset` (matching @ark-preset/cli)
- Lint with oxlint, format with oxfmt (no ESLint/Prettier)
- Moonrepo for task orchestration instead of conventional npm scripts
- pnpm workspaces with shamefully-hoist=true

## ANTI-PATTERNS (THIS PROJECT)

- No test infrastructure whatsoever (vitest declared but unused)
- Root `pnpm -r` scripts bypass moonrepo dependency ordering
- Node version mismatch: root says >=18, moon says >=23
- No CI platform config (no GitHub Actions, no Makefile)
- `shamefully-hoist=true` enables phantom dependencies
- Core build script pipes through `grep`, suppressing warnings
- No deep exports in @ark-preset/core/package.json (47 built entries, only 2 export paths)
- `time-picker.ts` recipe exists in core but not exported from barrel or wrapped in Solid
- `label` recipe exists in core but has no Solid.js wrapper

## UNIQUE STYLES

- Recipe-first approach: styling primitives defined before framework wrappers
- Each Solid component ships two levels: composite (index.tsx) + base (.base.tsx)
- 5 component patterns (A-E) for different wrapper complexity levels
- Moonrepo for task orchestration with dependency-aware builds
- Component tracking via COMPONENT_TODOS.md with 88 total targets
- .agents/ directory for AI coding convention rules

## COMMANDS

```bash
# Development
moon run docs:dev              # Run docs site
moon run solid:dev             # Solid package watch mode

# Build
moon run core:build            # Build core recipes
moon run solid:build           # Build Solid components (depends on core:build)
moon run react:build           # Build React components (depends on core:build)
moon run cli:build             # Build CLI (generate manifest + tsup + copy)
moon run docs:build            # Build docs site (depends on typecheck)

# Other
pnpm lint                      # oxlint (entire monorepo)
pnpm fmt                       # oxfmt formatting
pnpm typecheck                 # TypeScript type checking
moon run cli:generate-manifest # Regenerate CLI manifest after source changes
moon ci                        # CI pipeline
```

## NOTES

- Component completeness tracked in COMPONENT_TODOS.md (51/88 done as of June 2026)
- Ark UI version locked via dependencies; check package.json for exact version
- Solid.js components use inline SVG icons to avoid extra dependencies
- React package (`@ark-preset/react`) is back with parity to Solid (46 components); docs have a Solid/React framework selector in the navbar
- All 3 formerly flat .tsx files (combobox, select, drawer) refactored to directory pattern
- TypeScript version: ^5.0.0 in packages, ^6.0.2 in docs
- Vite version: ^6 in solid, ^8 in docs
- apps/docs/ has no AGENTS.md yet — it's documented separately
- this project is using moonrepo, so use `moon` first to run command, before jump in to `pnpm`

## CRITICAL RULES

- **Strict User Confirmation Required**: NEVER execute `git commit`, `git push`, or create merge requests without explicit confirmation and approval from the user. Always ask the user for confirmation and summarize the changes before making any commit or push.
- **No direct push to `main`**: the `contrib rules` ruleset protects `main` with no bypass, so direct pushes are rejected. Work on a `<type>/<description>` branch and merge via PR, including release bump commits. Release tags (`v*`) are owner-only and are pushed after the bump PR is merged.
