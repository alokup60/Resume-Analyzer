# Frontend Architecture Decisions

**Status:** Summarizes approved direction and implementation state. It does not replace the master project handbook.

## Approved

- React + TypeScript frontend.
- Vite as the build/development tool.
- Feature-first organization with shared components.
- Tailwind CSS as the styling direction.
- Redux Toolkit for genuinely shared client state; not every server response goes into Redux.
- Zod for runtime validation.
- Chart.js for data visualization.
- Lucide for icons.
- Pages compose features instead of accumulating all business logic.

## Implemented in the current foundation

- Vite React TypeScript scaffold integrated into `frontend/`.
- pnpm workspace package named `@resume-analyzer/frontend`.
- Feature-oriented folder structure.
- ESLint and Prettier configuration.
- TypeScript checks, lint/format scripts, and production build quality gate.

## Still pending / verify before claiming implemented

- Tailwind installation and design-token integration.
- Redux Toolkit installation, store, and provider.
- Zod schemas and API response validation.
- Chart.js integration.
- Lucide integration.
- Router library and route definitions.
- Frontend automated test runner.
- Backend API client and feature API services.

## Open implementation choices

- Exact routing library and route conventions.
- Server-state/cache library, if needed.
- Frontend test runner and component-testing stack.
- API transport, error normalization, and cookie/credential policy.
- Final styling/token integration with the approved design system.
