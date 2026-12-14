# Resume Analyzer — Frontend Documentation

**Documentation scope:** frontend foundation and approved architecture  
**Repository package:** `@resume-analyzer/frontend`  
**Application:** React + TypeScript + Vite  
**Status:** Foundation initialized; product features are not yet implemented.

This documentation explains the purpose of the frontend folders, application layers, component types, feature modules, data flow, tooling, and the current implementation status. It is organized by architectural component so that a developer can open the page relevant to the work being performed.

## Start here

1. [Frontend architecture overview](architecture/frontend-overview.md)
2. [Feature-first architecture](architecture/feature-first-architecture.md)
3. [Application bootstrap](application/bootstrap.md)
4. [Shared components](components/README.md)
5. [Feature modules](features/README.md)
6. [Tooling and quality gates](tooling/README.md)
7. [Current implementation status](status/current-status.md)

## Documentation map

| Area | Purpose |
|---|---|
| `architecture/` | Overall structure, module boundaries, and rendering/data flow |
| `application/` | Application entry point, root component, routing, providers, and layouts |
| `components/` | Reusable visual components and component boundaries |
| `features/` | Business capabilities and the responsibilities of each feature folder |
| `state-management/` | Redux Toolkit role and state ownership rules |
| `data-access/` | API client and communication with the backend |
| `validation/` | Runtime validation with Zod |
| `tooling/` | Vite, TypeScript, ESLint, Prettier, pnpm, and common commands |
| `testing/` | Frontend testing strategy and current test setup status |
| `interview-preparation/` | Interview Q&As, architecture trade-offs, and implementation walkthroughs |
| `integration/` | Frontend/backend integration contract |
| `decisions/` | Recorded frontend architecture decisions and pending decisions |
| `status/` | What exists now versus what is only planned |
| `templates/` | Repeatable structure for new feature modules and components |

## Important implementation-status convention

Every page distinguishes between:

- **Implemented:** working code exists and has been verified.
- **Scaffolded:** a folder, file, or configuration placeholder exists, but the feature behavior is not implemented.
- **Approved / planned:** the project direction is agreed, but code has not yet been added.
- **Open:** a decision or implementation detail still needs to be selected.

A folder existing in `src/` does not mean that the corresponding application feature is complete.

## Current baseline

- React + TypeScript + Vite scaffold is integrated into the existing `frontend/` directory.
- The frontend is a pnpm workspace package named `@resume-analyzer/frontend`.
- Feature-oriented folders are present under `src/features/`.
- ESLint and Prettier are configured.
- Frontend quality checks and production build have passed in the user's environment.
- The Vite development server has started successfully.
- The visible application is still the Vite/React starter experience; Resume Analyzer product screens and business flows have not yet been implemented.
- Tailwind CSS, Redux Toolkit, Zod, Chart.js, and Lucide are approved architectural choices but should be treated as pending installation/integration until verified in `frontend/package.json`.
- Frontend automated test tooling is not yet documented as installed. The `tests/` folder alone does not mean tests are configured.

## Source of truth

The Resume Analyzer Master Project Handbook defines the approved frontend architecture: React + TypeScript, Tailwind CSS, Redux Toolkit, Zod, Chart.js and Lucide; feature-specific logic stays close to its feature; shared visual primitives belong in `components/ui`; Redux is reserved for genuinely shared client state; Zod validates runtime data; and pages compose features rather than owning large amounts of business logic. See the handbook's Frontend Architecture section (page 9).
