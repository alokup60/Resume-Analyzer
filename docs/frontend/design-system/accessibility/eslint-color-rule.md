# ESLint colour-enforcement rule

The supplied local plugin is designed to catch common mistakes during development.

## What it prohibits

- `text-brand-accent` and equivalent mint text utility classes.
- Raw arbitrary colour utilities using HEX, RGB, HSL, or OKLCH values in static JSX `className` strings.

## What it does not prove

- It does not calculate rendered foreground/background contrast.
- It does not inspect every dynamic class expression or runtime string.
- It does not inspect CSS modules, inline style objects, SVG paint attributes, images, third-party components, or browser-generated content.
- It cannot confirm the actual light/dark theme at runtime.

## Integration

1. Copy `frontend/eslint-rules/no-unsafe-brand-colors.mjs` into the real frontend repository.
2. Merge the supplied configuration fragment into the existing `frontend/eslint.config.js` flat config.
3. Preserve Vite's React, Hooks, and React Refresh rules.
4. Run `pnpm --filter @resume-analyzer/frontend run lint`.
5. Add tests for every new prohibited pattern before extending the rule.

Do not replace the entire ESLint configuration with the fragment. The fragment is an additive example.
