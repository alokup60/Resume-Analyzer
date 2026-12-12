# Dashboard Feature — `features/dashboard/`

**Status:** Scaffolded; dashboard UI and data integration are pending.

## Purpose

Provides an at-a-glance view of the user's Resume Analyzer activity.

## Approved dashboard behavior

The approved design calls for three summary metrics, five recent analyses, roadmap progress, and no more than three notices at once.

## Responsibilities

- Compose dashboard metric cards and recent-analysis list.
- Display roadmap progress summary.
- Display actionable notices using shared UI components.
- Request and present dashboard data through feature services.

## Not responsible for

- Computing authoritative analysis scores in the browser.
- Owning resume-upload implementation.
- Duplicating the analysis-history feature.

## Future states

Include first-use/empty state, loading, partial data, successful data, and recoverable API error states.
