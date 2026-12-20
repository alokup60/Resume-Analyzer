# Frontend Current Status

**Last documented checkpoint:** Full-stack MVP slice complete for landing, authentication (`VITE_BYPASS_AUTH=false`), workspace shell (`WorkspaceLayout`), live-wired `DashboardPage`, `NewAnalysisPage`, `AnalysisHistoryPage`, `AnalysisOverviewPage`, and `RoadmapDetailPage`, verified via ESLint, TypeScript, Vitest, and production builds across frontend and backend.

## Implemented and verified

- Existing `frontend/` directory retained with React + TypeScript + Vite + Tailwind CSS v4 + `lucide-react`.
- pnpm workspace recognizes `@resume-analyzer/frontend` and `@resume-analyzer/backend`.
- Prettier configuration, strict ESLint (`eslint . --max-warnings 0` + custom `no-unsafe-brand-colors` rule), TypeScript project references (`tsc -b`), Vitest + React Testing Library (`13` test files / `27` tests), and Playwright + `@axe-core/playwright` configuration are active.
- Blue + Mint + semantic status tokens (`#106EBE`, `#0FFCBE`, `#0B385B`, etc.) and `useTheme` (`localStorage` persistence + dark mode) implemented.
- Public landing page, navbar, footer, SEO metadata, and favicon implemented.
- Authentication UI (`AuthModal`, email verification, password reset, Google OAuth, `ProtectedRoute`, and live `AuthUser` session propagation via `authApi.me()` / `AuthPage`) implemented (`VITE_BYPASS_AUTH=false` configured for live backend verification).
- Workspace shell (`WorkspaceLayout.tsx` with `/` brand link), accessible `Breadcrumb.tsx`, collapsible desktop sidebar (`w-64`/`w-20`) + mobile drawer, and `DashboardPage.tsx` (loading skeleton, empty/error retry states, and live `/api/v1/analyses` + `/api/v1/roadmaps/active` hydration) implemented.
- Guided `NewAnalysisPage` (`/analyses/new`), `AnalysisHistoryPage` (`/analyses`), `AnalysisOverviewPage` (`SkillsGapTab` + `LearningRoadmapTab`), and interactive `RoadmapDetailPage` (`/roadmaps/react-developer`) wired through `services/api/apiClient.ts` to Express endpoints.
- Remaining account route scaffolds (`/profile`, `/settings`) wired in `App.tsx`.

## Ready next

- Replace `ProfilePage` and `SettingsPage` scaffolds with live `users/` APIs and account management controls.
- Plug cloud object storage (S3/R2) + PDF/DOCX text extraction library and live external LLM SDK behind `integrations/storage/` and `integrations/ai/` adapters when deploying to production.

## Not yet implemented

- Dedicated `users/` backend endpoints and interactive profile/settings forms.
- Presigned S3/R2 upload URLs and async background job queue (`jobs/resume/`, `jobs/analysis/`).
- Redux Toolkit server-cache slices beyond lightweight React state and shared `apiClient.ts`.

## Deferred

- Docker and WSL installation/configuration are deferred by explicit project decision. This does not block frontend work.
