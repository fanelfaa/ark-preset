---
status: accepted
---

# Author `@ark-preset/svelte` as Svelte 5 Components, One Part per File

We decided `@ark-preset/svelte` will be written as Svelte 5 components (one kebab-case `.svelte` file per part, with an `index.ts` barrel) and will require `svelte` `^5.0.0`, instead of supporting Svelte 4 or putting several parts in one file.

## Considered Options

- **Svelte 5 only, one `.svelte` per part**: Uses runes (`$props`, `$bindable`) and snippets, matching `@ark-ui/svelte`. Same layout as `@ark-preset/vue`, so the CLI copy logic stays close to the Vue one.
- **Svelte 4 and 5**: Wider reach, but needs two code styles (slots and snippets) across 46 components.
- **Several parts per file**: Fewer files, but a `.svelte` file has one component export, so it fights the language.

## Consequences

- `packages/svelte` needs `@sveltejs/vite-plugin-svelte` and `svelte-check`, and `apps/docs` adds `@astrojs/svelte` as a fourth island integration (check Astro version compatibility, as with the Vue pin).
- Content is passed with snippets (`children` and named `Snippet` props), not slots.
- Each component exports its Base Parts as an `<Component>Base` namespace built in a small `.ts` file.
- The CLI manifest generator copies `.svelte` and `.ts` files, and framework detection gains a `svelte` check.
- The package ships source only (`src/`, no `dist`): `exports` and `types` point at `src/index.ts`. `svelte-package` crashed with the TypeScript version in this repo, and Vite compiles `.svelte` files from `node_modules` anyway. Consumers need `@sveltejs/vite-plugin-svelte` and type-check our source under their own compiler options.
- `peerDependencies.svelte` is `>=5.29.0`, the minimum `@ark-ui/svelte` supports.
- Item Composites (Select, Listbox, Combobox, Menu, Radio Group, Segment Group, Tags Input) always wrap `children` in `ItemText`, because a snippet cannot be inspected. Rich item content uses the `<Component>Base.Item` parts directly.
- Svelte 4 users cannot adopt `@ark-preset/svelte`.
- Only plain Svelte with Vite is supported and tested; SvelteKit is not promised.
