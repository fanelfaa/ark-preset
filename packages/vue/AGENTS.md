# PACKAGES/VUE KNOWLEDGE

## OVERVIEW

Vue 3.5+ component library (`@ark-preset/vue`), single-file components wrapping `@ark-ui/vue` styled with `@ark-preset/core` recipes. 46 components, matching `@ark-preset/solid` and `@ark-preset/react`.

## COMMANDS

```bash
moon run vue:build      # vite build + vue-tsc declarations
moon run vue:typecheck  # vue-tsc --noEmit
moon run vue:test       # vitest, capped at 2 workers
```

## NOTES

- Layout and conventions: see `.agents/rules/vue/component-directory-architecture.md` and ADR-0004.
- TypeScript is pinned to ^5.9 here because `vue-tsc` does not support TypeScript 7.
- `@ark-ui/vue` has no `Portal`; use Vue's `Teleport`.
- Docs pin `@astrojs/vue` to `~7.0.3`: 7.1.x needs a newer Astro than the docs app uses.
