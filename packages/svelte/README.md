# `@ark-preset/svelte` — Svelte Components

Svelte 5 component library — [Ark UI](https://ark-ui.com/) primitives styled with `@ark-preset/core` recipes.

## Usage

```svelte
<script lang="ts">
  import { Button } from "@ark-preset/svelte";
</script>

<Button variant="default" size="md">Click me</Button>
```

## Components

46 components, matching `@ark-preset/solid`, `@ark-preset/react` and `@ark-preset/vue`. See [COMPONENT_TODOS.md](../../COMPONENT_TODOS.md) for the full list.

## Peer Dependencies

- `svelte` ^5.0.0
- `tailwindcss` ^4.0.0

Only plain Svelte with Vite is supported; SvelteKit is not tested.
