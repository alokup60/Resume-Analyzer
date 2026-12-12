# Express application — `src/app.ts`

## Responsibility

`app.ts` creates and configures the Express application. It defines the middleware and route pipeline, but does not open the listening network socket and does not own database startup/shutdown.

This separation lets tests import the Express application directly without starting `server.ts` or opening a real port.

## Current responsibilities

The current implementation:

1. Imports Express.
2. Creates and exports `app` using `express()`.
3. Disables the `X-Powered-By` response header.
4. Parses JSON request bodies with a 1 MB limit.
5. Registers `GET /api/v1/health`.
6. Registers a final JSON 404 handler for unmatched routes.

## Current request handlers

### JSON parser

`express.json({ limit: "1mb" })` parses JSON request bodies and limits their size. It is not a replacement for feature-level Zod validation. Individual API inputs still need explicit schemas and validation before business logic is implemented.

### Health endpoint

The health endpoint returns:

- `status`: `ok`.
- `message`: `Resume Analyzer API is running`.
- `timestamp`: current ISO timestamp.
- `uptime`: process uptime in whole seconds.

See [Health endpoint](../api/health-endpoint.md).

### 404 handler

The final middleware returns HTTP 404 with `{ status: "error", message: "Route not found" }` for paths that do not match a registered route.

## What does not belong here

Avoid placing database connection logic, business rules, Mongoose queries, AI provider calls or resume parsing in `app.ts`. Those responsibilities belong to configuration or feature components.

## Planned evolution

As feature modules are implemented, `app.ts` should mount versioned routers (for example, `/api/v1/auth` and `/api/v1/resumes`) and register shared middleware in a deliberate order. Keep `app.ts` as application composition, not a large business-logic file.
