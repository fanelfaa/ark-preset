# Changelog

## 0.3.5 (2026-12-21)

### Features

- **button**: Add the `emphasis` prop for the `default`, `secondary` and `destructive` variants. It gives the button a gradient look with a soft inner highlight. Available in Solid, React, Vue and Svelte
- **docs**: Add an emphasis demo and refresh the button demos in all four frameworks

### Docs

- **init**: Add the `init` page and link it in the sidebar
- **quickstart**: Split setup into `init` and manual options, make `tw-animate-css` required, and link to the Tailwind step
- **cli**: Add the CLI & MCP page and sync it with quickstart and init
- **button**, **select**: Sync the installation recipes with the `aria-disabled` and disabled styles

---

## 0.3.4 (2026-12-20)

### Features

- **cli**: Add `ark-preset init`. It copies `theme.css`, adds the `tw-animate-css` and theme imports to your CSS entry file, and installs missing packages (`--no-install` only prints the command)
- **mcp**: Add the `ark_preset_init` tool. It does the same file edits and returns the install command instead of running it
- **cli**: `add` and `ark_preset_add_component` now hint to run init when `@ark-ui/<framework>`, `tailwind-variants` or `tw-animate-css` is missing
- **button**: Style `aria-disabled` like `disabled`
- **select**: Add the missing disabled style (the control now dims)
- **docs**: Add disabled demos for input, textarea, password-input, pin-input, color-picker, date-picker, toggle-group, listbox, combobox and select in all four frameworks

### Fixes

- **cli**: Dialog, popover and other components did not animate by default because `tw-animate-css` was never installed or imported. Run `ark-preset init` once in existing projects

### Docs

- **cli**: Document the `init` command and the `ark_preset_init` tool

### Tests

- **cli**: Cover `init`

---

## 0.3.3 (2026-12-20)

### Features

- **docs**: Replace the default Astro favicon with the AP monogram
- **docs**: Add Google Search Console verification meta tag

### Fixes

- **cli**: Read `--version` from `package.json` (it printed a stale `0.1.2`)
- **docs**: Shorten the fade behind the View Code button

### Docs

- **cli**: Document global install for lower MCP memory use

### Chores

- **docs**: Allow manual docs deploy

---

## 0.3.2 (2026-12-16)

### Features

- **docs**: Show installation as CLI and Manual tabs with a sliding indicator
- **docs**: Show code blocks collapsed with a View Code button and a scrollable view

---

## 0.3.1 (2026-12-13)

### Chores

- **packages**: Update homepage URL to the Cloudflare Pages docs site (`ark-preset.pages.dev`)
- **docs**: Move docs hosting from Netlify to Cloudflare Pages

---

## 0.3.0 (2026-12-11)

### Features

- **svelte**: First npm release of `@ark-preset/svelte` (Svelte 5, 46 components), versioned in lockstep with core, solid, react, vue and cli

### Documentation

- **quickstart**: Add Svelte install and CLI instructions
- **vue**: Add TanStack Form integration page

### Chores

- **packages**: Update homepage URL to the Netlify docs site

---

## 0.2.0 (2026-12-08)

### Features

- **vue**: First npm release of `@ark-preset/vue` (Vue 3.5+, 46 components), versioned in lockstep with core, solid, react and cli
- **cli**: Support Vue in `add`, framework detection and MCP usage examples
- **select, combobox, date-picker**: Clear button is now opt-in via `clearable`

### Breaking changes

- **select, combobox, date-picker**: The clear button is no longer rendered by default. Pass `clearable` to keep the old behavior

### Documentation

- Docs updated for Solid and React support with a framework selector

### Chores

- **ci**: Fix empty status in the npm publish summary

---

## 0.1.8 (2026-12-07)

### Chores

- **ci**: Publish to npm via trusted publishing (OIDC) instead of `NPM_TOKEN`

---

## 0.1.7 (2026-12-07)

### Features

- **react**: First npm release of `@ark-preset/react` (React 19+, 46 components), versioned in lockstep with core, solid and cli

### Chores

- **ci**: Publish `@ark-preset/react` from the release workflow

---

## 0.1.6 (2026-12-07)

### Features

- **react**: Add `@ark-preset/react` with 46 React 19+ components at parity with Solid, built on the same `@ark-preset/core` recipes
- **cli**: Add React framework support to component generation and the MCP server
- **docs**: Add Solid/React framework selector (Select) in the navbar, with React demos for every component
- **docs**: Add authentication and pricing section blocks
- **scroll-area**: Support horizontal and dual orientation with improved thumb styles
- **typography**: Use readable component names and add h5/h6 variants
- **cli**: Add batch export generation to components `index.ts`

### Fixes

- **drawer**: Export `DrawerRootProvider`
- **spinner**: Ensure inline-block sizing and block svg layout
- **core**: Generate correct TypeScript declarations using `tsc`
- **core**: Improve card recipe border contrast in light/dark mode
- **docs**: Output user-facing import paths in demo code blocks
- **docs**: Repair corrupted combobox and select MDX files

### Docs

- Update READMEs for React support

---

## 0.1.5 (2026-08-11)

### Features

- **docs**: Add `ComponentPreview` demo cards with code tabs for all components
- **button**: Add hover lift and click press animation, icon sizes and `data-icon` support; remove `loading` prop
- **core**: Refresh dark theme to zinc palette; rounder dialog/alert-dialog content with grey footer
- **docs**: Responsive gradient cloud background with reduced-motion gating

### Fixes

- **date-picker**: Anchor popup near trigger with bottom-end placement
- **number-input**: Fix focus styling
- **segment-group**: Add `will-change` for smoother mobile indicator animation
- **core**: Align alert-dialog backdrop with dialog

## 0.1.4 (2026-07-18)

### Features

- **core**: Add theme CSS with custom properties (`theme.css`)
- **core**: Add root slot to scroll-area recipe with flex column layout
- **core**: Update dialog, popover, segment-group, toast recipes with backdrop blur and z-index
- **docs**: Add interactive gradient cloud background with frosted glass layout
- **docs**: Add backdrop-blur to content sections for frosted glass effect
- **docs**: Add backdrop blur to all 95 demo components
- **docs**: Wrap inline demos in backdrop blur containers
- **docs**: Smooth dark/light theme toggle with View Transition API

### Fixes

- **solid**: Portal hover-card content to fix z-index stacking context
- **solid**: Pass scroll-area class to Root, use recipe root slot, use flex-1 on viewport
- **docs**: Update layout, quickstart, breadcrumb and demo wrapper

### Refactors

- Replace `space-x-2` with `gap-2`, wrap date-picker control, remove unused Portal
- Update recipes and menu component

### Chores

- Formatting and layout tweaks
- Format gradient blob configs
- Regenerate installation docs for recipe and scroll-area updates

---

## 0.1.3 (2026-07-18)

### Features

- **docs**: Add TanStack Form integration with live demo, Zod validation, and docs page
- **docs**: Add E2E test suite with Playwright
- **test**: Add full Vitest + solid-testing-library test suite for overlay, form, display, toggle, layout, and interactive components
- **dev**: Add lefthook pre-commit hooks for lint and fmt

### Fixes

- **ScrollArea**: Route class prop to viewport so height constraints work; add `h-full` to Root for sidebar/dropdown scrolling
- **Select**: Match dropdown width and gap with trigger control; stabilize positioning ref with `mergeProps`
- **Combobox**: Wrap list with ScrollArea; fix content slot max-height
- **DatePicker**: Stack label above control, stretch input, fix clear button crash
- **RatingGroup**: Fix label line-height and stacking in form demos
- **RadioGroup**: Put label on right of radio control; wrap with fieldset in form demos
- **SegmentGroup**: Stretch items equally and wrap with fieldset
- **PasswordInput**: Simplify composite API and fix full-width rendering
- **TagsInput / Textarea**: Full-width styling matching input padding
- **iOS**: Prevent auto-zoom on form inputs via `text-base` on mobile
- **TanStack Form**: Extract Zod issue message from error objects correctly

### Refactors

- **solid**: Extract inline SVG icons into named components in Select
- **docs**: Rename `getDocsComponents` to `getRecipeDocsComponents`

### Chores

- Update TanStack dependencies in lockfile
- Clean up unused imports

---

## 0.1.2

Initial public release.
