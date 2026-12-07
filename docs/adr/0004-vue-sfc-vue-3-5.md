---
status: accepted
---

# Author `@ark-preset/vue` as SFCs Targeting Vue 3.5+

We decided `@ark-preset/vue` will be written as Vue single-file components (one kebab-case `.vue` file per part, with an `index.ts` barrel) and will require `vue` `^3.5.0`, instead of using TSX with `defineComponent` or supporting `^3.3.0`.

## Considered Options

- **SFC `.vue`, Vue ^3.5**: Idiomatic for Vue users and matches `@ark-ui/vue`'s own layout. Reactive props destructure and `useTemplateRef` keep templates simple. CLI copy-paste output looks native to Vue projects.
- **TSX via `defineComponent`**: Reuses the `.base.tsx` naming and tooling of the Solid and React packages, but reads as foreign to Vue users and their copied templates.
- **SFC, Vue ^3.3**: Wider compatibility with older Vue 3 apps, at the cost of more verbose prop handling and avoiding 3.5 features.

## Consequences

- `packages/vue` needs `@vitejs/plugin-vue` and `vue-tsc`, and `apps/docs` adds `@astrojs/vue` as a third island integration alongside Solid and React.
- The CLI manifest generator must copy `.vue` and `.ts` files, not only `.tsx`, and CLI framework detection gains a `vue` check.
- Each component exports its Base Parts as an `<Component>Base` namespace built in a small `.ts` file, because an SFC can only default-export one component.
- Users on Vue 2 or Vue earlier than 3.5 cannot adopt `@ark-preset/vue`.
- Only plain Vue with Vite is supported and tested; Nuxt is not promised.
