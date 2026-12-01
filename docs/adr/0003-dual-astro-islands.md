---
status: accepted
---

# Render React Docs Demos as Live `@astrojs/react` Islands Alongside Solid

`apps/docs` will integrate `@astrojs/react` alongside `@astrojs/solid-js` (scoped by file globs) so `/react/components/*` renders interactive React component demos live rather than using Solid previews or code-only snippets.

## Considered Options

- **Dual Astro islands (`@astrojs/solid-js` + `@astrojs/react`)**: Exercises real `@ark-preset/react` runtime behavior (portals, refs, Ark React bindings) directly in docs and Playwright tests, while preserving existing Solid docs and site chrome.
- **React code snippets with Solid live previews**: Avoids configuring two JSX runtimes in one Astro app, but hides React-specific runtime bugs and diverges between displayed code and rendered preview.
- **Code-only React pages without live previews**: Simplest setup, but degrades documentation quality compared to Solid pages.

## Consequences

- `apps/docs` must isolate JSX compilation via `include`/`exclude` options on `solidJs()` and `react()` in `astro.config.mjs` and `tsconfig.json` so `.tsx` files compile with the correct JSX runtime.
- `apps/docs` depends on `react`, `react-dom`, `@ark-ui/react`, and `@ark-preset/react` in addition to Solid dependencies.
