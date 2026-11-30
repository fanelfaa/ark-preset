---
status: accepted
---

# Target React 19+ Only for `@ark-preset/react`

We decided `@ark-preset/react` will require `react` and `react-dom` `^19.0.0` instead of supporting `^18.0.0 || ^19.0.0`, allowing `ref` to be passed as a standard prop without `React.forwardRef` wrappers.

## Considered Options

- **React 19+ only (`^19.0.0`)**: Clean component signatures mirroring `@ark-preset/solid` simplicity, simpler TypeScript prop types, and zero `forwardRef` boilerplate across generated CLI templates.
- **React 18 & 19 (`^18.0.0 || ^19.0.0`)**: Broader backward compatibility, but forces `forwardRef` and `displayName` plumbing across every `Base Part` and `Composite` exported to user codebases.

## Consequences

- `@ark-ui/react` and `@types/react` `^19.0.0` are required in `packages/react` and consuming projects.
- Users on React 18 cannot adopt `@ark-preset/react` without upgrading to React 19.
