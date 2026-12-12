# Frontend Testing Strategy

**Status:** Testing strategy documented; frontend test runner and automated component tests are not yet confirmed as installed.

## Current state

A `tests/` folder exists in the frontend scaffold, but that alone does not mean a test framework is configured. The frontend has passed lint/typecheck/build quality gates; this is not a substitute for behavioral tests.

## Testing layers to introduce

1. Unit tests for pure helpers and feature logic.
2. Component tests for user-visible behavior and accessibility.
3. Integration tests for forms, routes, state, and API service boundaries.
4. End-to-end tests for critical user journeys when the app has meaningful screens.

## Candidate approach

Select a React-compatible test runner and DOM testing utilities when the frontend testing milestone begins. Keep the selected versions compatible with the actual installed React, Vite, and TypeScript versions.

## Initial test priorities

- Shared UI interaction and disabled/error states.
- Authentication form validation and request behavior.
- Resume selection/upload feedback.
- New-analysis review/confirmation gate.
- Skill-gap category and evidence presentation.
- Roadmap customization and manual progress behavior.
