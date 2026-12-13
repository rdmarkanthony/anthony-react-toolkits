## Usage Guide

### Requirements

- Node.js `v22` or later (`v20.19+` also works)
- pnpm `v10` or later

### Instructions

1. Install dependencies:
   `pnpm install`
2. Start the playground:
   `pnpm dev`
3. Typecheck and build the playground:
   `pnpm build`
4. Check the components render on the server:
   `pnpm ssr-check`

### Project Structure

- Built with Vite, React, TypeScript, and Tailwind CSS v4.
- `src/components/` the React components, one folder per component, ported from `anthony-toolkits`.
- `src/hooks/` shared hooks the components use.
- `src/lib/` plain helpers, no React.
- `src/styles/theme.css` tokens the components rely on (breakpoints, easing).
- `src/index.ts` the library entry, every ported component is exported here.
- `src/playground/` the dev page that lists and demos the components, not part of the library.

### SSR rules

- No `window` / `document` at the top level of a module or during render.
- Browser-only libraries are imported inside `useEffect`, with a cleanup that destroys them.
- Interactive components start with `"use client"`.
- `pnpm ssr-check` checks all three, run it after porting a component.
