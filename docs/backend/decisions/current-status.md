# Current backend implementation status

This page prevents structural folders from being confused with implemented functionality.

## Working foundation

| Component | Status | Evidence/behavior |
|---|---|---|
| Root pnpm workspace | Implemented | Root package config and `pnpm-workspace.yaml` include backend and frontend |
| Node/pnpm baseline | Set up locally | Node 26.15.0 and pnpm 10.33.1 reported active |
| Backend package | Implemented | Backend package manifest, scripts and dependencies |
| Express application | Implemented | `src/app.ts` exports app, JSON parser, health route and 404 handler |
| Server startup | Implemented | `src/server.ts` connects DB before listening and handles shutdown signals |
| Environment validation | Implemented | `src/config/env.ts` uses dotenv and Zod for required values |
| MongoDB connection | Implemented | `src/config/mongodb.ts` uses Mongoose connect/disconnect |
| Health API | Verified | GET `/api/v1/health` returned HTTP 200 during development |
| Unknown route | Tested | Unknown path returns HTTP 404 |
| ESLint/Prettier | Configured | Flat config and Prettier files/scripts |
| Automated tests | Initial coverage | Two tests for health and 404 behavior |
| Consolidated quality gate | Passed | `pnpm --dir backend run check` reported passed by developer |

## Scaffolded, not implemented

| Component | Present structure | Not implemented yet |
|---|---|---|
| Auth | Seven named `.ts` files | Registration, login, token/session handling, password hashing, routes and persistence |
| Users | Directory | Profile API and user persistence |
| Resumes | Directory | Upload, validation, parsing and metadata workflows |
| Target roles | Directory | Role catalog and API |
| Skills | Directory | Skill catalog and role-skill operations |
| Analyses | Directory | Analysis orchestration, scoring/evidence and snapshots |
| Roadmaps | Directory | Roadmap generation and progress management |
| Middleware | Directory | Auth, authorization, validation, rate limiting and request context |
| Integrations | AI/storage directories | Provider adapters |
| Jobs | Resume/analysis directories | Queue, workers and processors |
| Shared | errors/types/utils directories | Shared implementations |

## Deferred

- Docker Desktop/WSL setup.
- Backend Dockerfile and Docker Compose.
- Containerization strategy.

## Not yet started in the current workflow

- Frontend initialization and integration.
- Feature endpoint implementation.
- Authentication and authorization.
- Production deployment configuration and observability.

Update this table as each component becomes real. A folder or empty file should not be marked implemented.
