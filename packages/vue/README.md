# `@ark-preset/vue` — Vue Components

Vue 3.5+ component library — [Ark UI](https://ark-ui.com/) primitives styled with `@ark-preset/core` recipes, written as single-file components.

## Usage

```vue
<script setup lang="ts">
import { Button } from "@ark-preset/vue";
</script>

<template>
  <Button variant="default" size="md">Click me</Button>
</template>
```

## Components

46 components, matching `@ark-preset/solid` and `@ark-preset/react`. See [COMPONENT_TODOS.md](../../COMPONENT_TODOS.md) for the full list.

## Peer Dependencies

- `vue` ^3.5.0
- `tailwindcss` ^4.0.0

Only plain Vue with Vite is supported; Nuxt is not tested.
