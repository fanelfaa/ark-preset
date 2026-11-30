# PACKAGES/REACT KNOWLEDGE

## OVERVIEW

React 19+ component library (`@ark-preset/react`). Component directory wrappers around `@ark-ui/react` primitives styled with `@ark-preset/core` recipes.

## STRUCTURE

```
packages/react/
├── package.json       # Exports "." only, peer deps on react ^19 + react-dom ^19 + tailwindcss ^4
├── tsconfig.json      # Extends base, composite + jsx: react-jsx
├── vite.config.ts     # Library mode, ES + CJS, externals: react, react-dom, @ark-ui/react, @ark-preset/core
├── vitest.config.ts   # happy-dom + @testing-library/react
├── dist/              # Compiled output
└── src/
    ├── index.ts       # Barrel: directory re-exports (export *)
    └── <component>/   # Directory per component (index.tsx + optional <component>.base.tsx)
```

## CONVENTIONS

- Uniform `"use client";` directive at the top of every component source file (ADR-0002).
- React 19+ only: pass `ref` as a regular prop (no `React.forwardRef`) (ADR-0001).
- Two-layer directory architecture mirroring `packages/solid`: `<component>.base.tsx` for Base Parts + `index.tsx` for Composite and re-exports.
- Use React `className` prop and forward `...props` cleanly (`styles.slot({ className })`).
- Module-level styles (`const styles = <component>Variants();`) unless reactive variant overrides require calling inside render.
- Inline SVG icons to avoid extra icon-library dependencies.
- Ark UI imports aliased: `import { X as ArkX } from "@ark-ui/react/<package>"`.
