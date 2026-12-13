# anthony-react-toolkits

SSR-safe React ports of `~/htdocs/anthony-toolkits`, to use later in Next.js and Sitecore. The JS style in my global CLAUDE.md applies; this file adds the TS/React rules.

# Which style where

- `scripts/`, `src/lib/` and any non-React file (data, config): my JS style as is, files named `_name.ts` exporting `_name`; `_` prefix, arrow functions, early returns, `// step 1: …` for longer flows
- `src/components/`, `src/hooks/`: React naming for exports, my style inside
    - components PascalCase without `_` (`Accordion`), React and `ssr-check` detect them by the capital
    - hooks `useName` without `_` (`useInview`), React's hook rules need the `use` prefix
    - inside them: `_` on local variables and helpers, arrow functions, `const`/`let`

# Components

- One folder per component: `src/components/accordion/Accordion.tsx`, exported from `src/index.ts`
- `export function Accordion({ items, open = false, ...props }: AccordionProps) { … }` (as in loan-calculator): props destructured with defaults, rest passed to the root element
- Props as `type AccordionProps = { … }` above the component; `type`, not `interface`
- Class hooks: `className` prop merged with `_cx()`; Tailwind classes, no CSS modules
- Toolkit `events` callbacks become `on…` props (`onOpen`, `onClose`)

# SSR

- `"use client";` on line 1 of any file with hooks or event handlers
- No `window` / `document` at module top level or during render; read them in `useEffect`
- Browser-only libraries load inside `useEffect` with `await import()`, and the cleanup destroys them
- Run `pnpm ssr-check` after each port; add props to its `_fixtures` when a component needs them

# TS

- `strict`; no `any`, use `unknown` and narrow
- `import type` for types only; `.ts`/`.tsx` extensions on local imports
