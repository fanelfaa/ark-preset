# Vue Component Directory Architecture

## Scope

Applies when creating new components in `packages/vue/src/` (ADR-0004).

## Directory Structure

```
packages/vue/src/<component>/
├── <component>-<part>.base.vue   # one Base Part per file, wrapping @ark-ui/vue
├── <component>.base.ts           # <Component>Base namespace object of all Base Parts
├── <component>.vue               # Composite (optional, or <component>-<part>.vue per Composite part)
└── index.ts                      # flat named exports + <Component>Base + recipe re-exports
```

Single-element `ark.*` components (`button`, `badge`) use `<component>.vue` + `index.ts`.

## Conventions

- **Kebab-case files**, one SFC per part (an SFC can only default-export one component).
- **Vue ^3.5 only**, `<script setup lang="ts">`.
- **Class merging**: `defineOptions({ inheritAttrs: false })` and bind
  `v-bind="{ ...$attrs, class: styles.slot({ class: $attrs.class as ClassValue }) }"` so tailwind-merge resolves conflicts.
- **Slots**: forward the default slot only when provided (`<template v-if="$slots.default" #default><slot /></template>`); Ark parts such as `SelectValueText` treat any provided slot as content and skip their fallback.
- **Props typing**: `export interface Props extends /* @vue-ignore */ <ArkPart>Props {}`; declare variant props at runtime with `PropType` (the compiler cannot resolve imported `VariantProps` types).
- **Portals**: use `<Teleport v-if="mounted" to="body">` with a client-side `mounted` flag so SSR/hydration does not mismatch.
- Avoid `use*` calls in SFC scripts where possible; React Refresh in the docs dev server instruments them.
- **Barrel exports**: `export * from "./<component>"` in `packages/vue/src/index.ts`.
