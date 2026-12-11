# PACKAGES/SVELTE KNOWLEDGE

## OVERVIEW

Svelte 5 component library (`@ark-preset/svelte`), components wrapping `@ark-ui/svelte` styled with `@ark-preset/core` recipes. 46 components, matching the Solid, React and Vue packages.

## COMMANDS

```bash
moon run svelte:build      # svelte-check (the package ships source, no dist)
moon run svelte:typecheck  # svelte-check
moon run svelte:test       # vitest, capped at 2 workers
```

## NOTES

- Layout and conventions: see `.agents/rules/svelte/component-directory-architecture.md` and ADR-0005.
- Svelte 5 runes and snippets only; no slots, no `export let`.
- Use `Portal` from `@ark-ui/svelte/portal` for portaled content.
- Docs pin `@astrojs/svelte` to the major that matches the docs Astro version.
