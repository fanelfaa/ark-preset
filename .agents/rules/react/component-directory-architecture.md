# React Component Directory Architecture

## Scope

Applies when creating new components in `packages/react/src/`.

## Directory Structure

Components with Ark UI sub-parts use the two-layer directory pattern:

```
packages/react/src/<component>/
├── <component>.base.tsx   # Base Parts wrapping @ark-ui/react primitives
└── index.tsx              # Composite component + re-exports
```

Single-element `ark.*` components (`button`, `badge`, `card`) live in `packages/react/src/<component>/index.tsx`.

## Conventions

- **Use Client**: Put `"use client";` at the top of every component file (ADR-0002).
- **React 19+ Only**: Accept `ref` as a regular prop; do not wrap components in `React.forwardRef` (ADR-0001).
- **Class Merging**: Destructure `className` and pass it into `styles.slot({ className })`; spread remaining props with `{...props}`.
- **Ark UI Imports**: Alias imports (`import { Dialog as ArkDialog } from "@ark-ui/react/dialog"`).
- **Portal**: Import `Portal` from `@ark-ui/react/portal`.
- **Barrel Exports**: Re-export every component directory via `export * from "./<component>"` in `packages/react/src/index.ts`.
