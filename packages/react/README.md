# `@ark-preset/react` — React Components

React 19+ component library — [Ark UI](https://ark-ui.com/) primitives styled with `@ark-preset/core` recipes.

## What It Is

A set of pre-styled React UI components built on top of Ark UI headless primitives. Each component wraps an Ark UI primitive and applies a `@ark-preset/core` styling recipe, giving you production-ready components with zero additional styling effort.

## Usage

```tsx
import { Button } from "@ark-preset/react";

function App() {
  return (
    <Button variant="default" size="md">
      Click me
    </Button>
  );
}
```

## Components

46 components available, matching `@ark-preset/solid`. See [COMPONENT_TODOS.md](../../COMPONENT_TODOS.md) for the full list.

## Peer Dependencies

- `react` ^19.0.0
- `react-dom` ^19.0.0
- `tailwindcss` ^4.0.0
