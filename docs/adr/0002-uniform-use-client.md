---
status: accepted
---

# Add `"use client"` Uniformly to All `@ark-preset/react` Component Files

Every component source file in `packages/react/src/` (`<component>.base.tsx` and `index.tsx`) will include `"use client";` at the top rather than tagging only stateful or Ark-wrapped files.

## Considered Options

- **Uniform `"use client";` on all component files**: Zero per-component classification ambiguity, consistent CLI copy-paste behavior, and safe usage out-of-the-box in Next.js App Router and React Server Component setups.
- **Selective `"use client";` (skip pure HTML/CSS components)**: Keeps static components like `card` and `badge` RSC-eligible, at the cost of maintaining per-component directives and breaking silently if a static component later adopts Ark primitives or hooks.
- **Omit `"use client";`**: Smaller SPA-oriented files, but forces every RSC consumer to add wrapper files.

## Consequences

- Even pure HTML/CSS components (`card`, `badge`) render across a client boundary when imported into React Server Components.
- Vite bundling for `@ark-preset/react` must preserve or handle `"use client"` cleanly for npm consumers while raw `.tsx` CLI templates retain the directive verbatim.
