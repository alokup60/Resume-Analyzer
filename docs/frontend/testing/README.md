# Frontend Testing Strategy

**Status:** Unit/component testing (Vitest + React Testing Library) and browser accessibility testing (Playwright + `@axe-core/playwright`) are configured.

## Current setup

- **Unit and component tests**: `vitest` (`jsdom` + `@testing-library/react` + `@testing-library/jest-dom`) configured in `frontend/vitest.config.ts`, with tests under `frontend/tests/unit/`.
- **Browser and accessibility tests**: `@playwright/test` + `@axe-core/playwright` configured in `frontend/playwright.config.ts`, with light/dark WCAG 2.2 AA contrast and keyboard focus checks under `frontend/tests/e2e/`.
- **Typechecking**: `frontend/tsconfig.test.json` checks `src/`, `tests/`, `vitest.config.ts`, and `playwright.config.ts`.

## Commands

Run from the repository root:

```powershell
# Run unit/component tests
pnpm --filter @resume-analyzer/frontend test

# Run Playwright + axe browser accessibility tests
pnpm --filter @resume-analyzer/frontend test:e2e

# Run formatting, lint, typechecks (app + tests), Vitest, and Vite build
pnpm --filter @resume-analyzer/frontend check
```

## Initial test priorities

- Shared UI interaction and disabled/error states.
- Authentication form validation and request behavior.
- Resume selection/upload feedback.
- New-analysis review/confirmation gate.
- Skill-gap category and evidence presentation.
- Roadmap customization and manual progress behavior.
