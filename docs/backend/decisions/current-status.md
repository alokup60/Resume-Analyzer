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
| Environment validation | Implemented | `src/config/env.ts` validates `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, `COOKIE_DOMAIN`, `AI_API_KEY`, `AI_MODEL` (`gemini-3.5-flash-lite`), `STORAGE_PROVIDER` (`local`/`r2`), `STORAGE_BUCKET`, `STORAGE_ENDPOINT`, and R2 credentials via Zod |
| MongoDB connection | Implemented | `src/config/mongodb.ts` uses Mongoose connect/disconnect |
| Health API | Verified | GET `/api/v1/health` returned HTTP 200 during development |
| Unknown route | Tested | Unknown path returns HTTP 404 |
| ESLint/Prettier | Configured | Flat config and Prettier files/scripts |
| Automated tests | Supertest + Vitest suite | `6` test files (`15` tests) covering health/404, auth flows, target roles, resumes/analyses, roadmaps, and Gemini/S3/CookieDomain integrations |
| Consolidated quality gate | Passed | Backend `lint`, `typecheck`, `typecheck:tests`, `vitest run`, and `tsc` build passing |

## Implemented feature modules & platform layers

| Component | Present structure | Behavior & status |
|---|---|---|
| Auth | `modules/auth/` (`controller`, `service`, `repository`, `model`, `schema`, `routes`) | Registration, Argon2id login, Google OAuth, HttpOnly JWT cookie `/me` (with optional `COOKIE_DOMAIN`), logout, forgot/reset password, 5-attempt lockout (`423`) |
| Middleware | `middleware/requireAuth.ts` | JWT cookie verification (`res.locals.auth`) enforcing `401` on protected endpoints |
| Target roles | `modules/target-roles/` | `GET /api/v1/target-roles` controlled role catalog with baseline skills and `?q=` filtering |
| Resumes | `modules/resumes/` + `integrations/storage/storageAdapter.ts` | Owned resume CRUD (`GET`, `POST`, `DELETE`) with magic-byte verification, `pdf-parse`/`mammoth` text extraction, and Cloudflare R2 (`PutObject`/`DeleteObject` via `@aws-sdk/client-s3`) or local fallback |
| Analyses | `modules/analyses/` + `integrations/ai/analysisEvaluator.ts` | Owned analysis snapshots (`GET`, `POST`, `DELETE`), Google Gemini AI evaluation (with deterministic fallback when `AI_API_KEY` is blank), 4 approved skill buckets |
| Roadmaps | `modules/roadmaps/` | `GET /api/v1/roadmaps/active` & `PATCH` topic progress / pace / `resetToBaseline` with separate `baselineTopics` |
| Users | `modules/users/` | `GET/PATCH /api/v1/users/me`, `PATCH /me/password`, and `DELETE /me` with cascading R2 + MongoDB cleanup |
| Shared | `shared/errors/AppError.ts` | Shared `AppError` + `sendErrorResponse` helper |

## Still scaffolded / pending

| Component | Present structure | Not implemented yet |
|---|---|---|
| Users | Directory | Dedicated `/api/v1/users` profile & preferences endpoints |
| Skills | Directory | Admin CRUD / normalized cross-role skill taxonomy DB collection |
| Jobs | Resume/analysis directories | Async BullMQ/worker queues for background PDF extraction and LLM calls |
| Cloud Credentials | `.env` configuration | `AI_API_KEY` configured; fill `STORAGE_PROVIDER=r2`, `STORAGE_BUCKET`, `STORAGE_ENDPOINT`, `R2_ACCESS_KEY_ID`, and `R2_SECRET_ACCESS_KEY` in `backend/.env` when connecting Cloudflare R2; `COOKIE_DOMAIN` stays blank for `localhost` |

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
