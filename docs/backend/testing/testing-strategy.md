# Backend testing strategy

## Tools

- Vitest runs the automated test suite.
- Supertest sends HTTP requests to the Express application and verifies the HTTP response.
- TypeScript separately checks test files with `tsconfig.test.json`.

## Why tests import `app.ts`

Tests should import `src/app.ts`, not `src/server.ts`. The app module creates the Express application without connecting to MongoDB or opening a port. The server module has startup side effects and is reserved for running the service.

This makes HTTP tests repeatable and independent of the live Atlas connection for routes that do not need database access.

## Current test layout

```text
backend/tests/
└── app.test.ts
```

## Current coverage

The current `app.test.ts` contains two API tests:

1. `GET /api/v1/health` returns HTTP 200, `status: "ok"`, the expected message, a timestamp and numeric uptime.
2. An unknown route returns HTTP 404 and the expected JSON error body.

These tests verify the current Express foundation only. They do not test authentication, database repositories, resume upload, analysis or roadmap functionality.

## Commands

```powershell
pnpm --dir backend run test
pnpm --dir backend run test:watch
pnpm --dir backend run typecheck:tests
```

## Future test layers

- Unit tests for services and pure domain rules.
- Repository tests against an isolated test database or controlled adapter.
- API integration tests for each feature router.
- Security tests for authorization, ownership and invalid input.
- Job tests for retries, idempotency and failure handling.

Do not make tests depend on the developer's production or personal Atlas database. Use a dedicated test database or a controlled test strategy before adding database integration tests.
