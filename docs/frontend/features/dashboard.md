# Dashboard Feature — `features/dashboard/`

**Status:** UI implemented with sample workspace data (`dashboardData.ts`); backend API integration is pending.

## Purpose

Provides an at-a-glance view of the user's Resume Analyzer activity inside `WorkspaceLayout`.

## Approved dashboard behavior

The approved design calls for three summary metrics (`AT A GLANCE`), five recent analyses with semantic status badges and live header search filtering, roadmap progress, and no more than three notices at once, plus an explicit disclaimer for AI-generated estimates.

## Responsibilities

- Compose dashboard metric cards (`Total analyses`, `Completed`, `In progress`) and the `Recent analyses` table.
- Display roadmap progress summary (`33%` sample progress with interactive navigation to `/roadmaps/react-developer`).
- Display actionable notices (`Updates`, max 3) using Blue + Mint + semantic status tokens.
- Filter recent analyses cleanly via the workspace search query.
- Later: request and present live dashboard data through feature services (`features/dashboard/`).

## Not responsible for

- Computing authoritative analysis scores in the browser.
- Owning resume-upload implementation.
- Duplicating the full analysis-history feature.

## Future states

Include first-use/empty state, loading skeletons, partial data, live API data, and recoverable API error states once backend dashboard endpoints are wired.
