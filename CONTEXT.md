# Ark Preset

Multi-framework UI preset library pairing framework-agnostic `tailwind-variants` styling definitions with thin Ark UI wrappers, distributed both as framework packages and via copy-paste CLI templates.

## Language

**Recipe**:
A framework-agnostic `tailwind-variants` (`tv()`) style definition and exported `VariantProps` type for a single component in `@ark-preset/core`.
_Avoid_: Theme, stylesheet, variant config

**Base Part**:
An unopinionated, single-slot primitive wrapper in a `<component>.base` source file (`.tsx` for Solid/React, one `.vue` per part for Vue, one `.svelte` per part for Svelte) that binds a `Recipe` slot to an `@ark-ui/<framework>` primitive and forwards `class`/`className` and props. Each component also exposes its Base Parts together as an `<Component>Base` namespace.
_Avoid_: Primitive, atom, raw part

**Composite**:
The opinionated primary component in the component directory's entry (`index.tsx`, or `index.ts` plus `.vue`/`.svelte` files for Vue/Svelte) that wires `Base Part`s, inline SVG icons, portals, and default accessibility structure for common usage.
_Avoid_: Wrapper, high-level component, preset component

**Framework Package**:
A framework-specific workspace library (`@ark-preset/solid`, `@ark-preset/react`, `@ark-preset/vue`, `@ark-preset/svelte`) implementing `Base Part`s and `Composite`s against `@ark-preset/core`.
_Avoid_: Adapter, binding, plugin

**Component Manifest**:
The build-time generated `component-manifest.json` mapping each supported framework and component to its template files, `Recipe`s, and cross-component dependencies for CLI and MCP distribution.
_Avoid_: Registry, catalog, index

**Clearable**:
An opt-in `Composite` capability that renders a clear button for resetting the value; off unless the consumer passes `clearable`. Applies to Select, Combobox, and Date Picker.
_Avoid_: Resettable, always-clearable

**Demo**:
An interactive example component in `apps/docs` used both for live browser previews and as the source for extracted CLI usage snippets.
_Avoid_: Story, playground, sample
