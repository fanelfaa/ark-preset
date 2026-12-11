# Svelte Component Directory Architecture

## Scope

Applies when creating components in `packages/svelte/src/` (ADR-0005). Reference implementations: `button/` and `dialog/`. Port from `packages/vue/src/<component>/`, which has the same layout.

## Directory Structure

```
packages/svelte/src/<component>/
├── <component>-<part>.base.svelte   # one Base Part per file, wrapping @ark-ui/svelte
├── <component>.base.ts              # <Component>Base namespace object of all Base Parts
├── <component>.svelte               # Composite (or <component>-<part>.svelte per Composite part)
└── index.ts                         # flat named exports + <Component>Base + recipe re-exports
```

Single-element components (`button`, `badge`) use `<component>.svelte` + `index.ts`.

## Conventions

- **Svelte 5 only**: `<script lang="ts">`, runes (`$props`, `$bindable`, `$state`, `$derived`), snippets. No `export let`, no slots, no `on:` directives.
- **Kebab-case files**, one component per file.
- **Ark parts**: `import { Dialog, type DialogContentProps } from "@ark-ui/svelte/dialog"` and render `<Dialog.Content>`. Props type is the Ark `<Part>Props`. Bind the ref: `let { ref = $bindable(null), class: className, children, ...rest } = $props()` then `<Dialog.Content bind:ref ...>`.
- **Class merging**: `class={styles.slot({ class: className as ClassValue })}` (`ClassValue` from `tailwind-variants`), then spread `{...rest}`.
- **Content**: render `{@render children?.()}`. Named content uses a `Snippet` prop.
- **Plain elements** (`div`, etc.): type props with `HTMLProps<"div">` from `@ark-ui/svelte`.
- **Single-element ark components** use `Ark` from `@ark-ui/svelte/factory` (`<Ark as="button" ...>`).
- **Portals**: `Portal` from `@ark-ui/svelte/portal`.
- **Barrel exports**: `export * from "./<component>"` in `packages/svelte/src/index.ts`.
- **Tests**: `packages/svelte/test/<component>.test.ts` with `@testing-library/svelte`. Pass snippets with `createRawSnippet`, see `test/button.test.ts`.
- **Fallback content**: when an Ark part renders default content (`ValueText`, `ProgressText`, `DraggingIndicator`), pass `{children}` through (`<Select.ValueText {children} />`). Wrapping it in `{@render children?.()}` creates a snippet that is always defined and hides Ark's fallback.
- **Item Composites** always wrap `children` in `ItemText`. For rich content use the `<Component>Base.Item` parts.
- **Docs demos** that call an Ark `use*` hook need `const id = $props.id();` first and pass `id` to the hook (Ark Svelte requires it).
