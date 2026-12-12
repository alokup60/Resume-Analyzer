# Backend architecture overview

## Purpose

The backend exposes HTTP APIs for Resume Analyzer, applies business rules, persists application data, and coordinates external services and asynchronous work. The backend is kept as an independently runnable application inside the repository's pnpm workspace.

## Runtime and core technologies

| Technology | Role |
|---|---|
| Node.js | JavaScript runtime |
| Express 5 | HTTP application and routing framework |
| TypeScript | Static type checking and compilation |
| pnpm | Dependency and workspace management |
| Mongoose | MongoDB object modelling and connection management |
| MongoDB Atlas | Hosted MongoDB database |
| dotenv | Loads local environment variables |
| Zod | Runtime validation of environment configuration |
| Vitest | Test runner |
| Supertest | HTTP assertions against the Express application |
| ESLint | Static code-quality checks |
| Prettier | Consistent formatting |

Exact package versions should be read from `backend/package.json` and the root `pnpm-lock.yaml`; the lockfile is the authoritative installed dependency resolution.

## Architectural style

The backend uses a **feature-first modular structure**. Business code is grouped by domain under `src/modules/`, rather than scattering every controller, service, repository and model into one global technical-layer directory.

Cross-cutting infrastructure remains outside individual modules:

- `config/`: application configuration and infrastructure connections.
- `middleware/`: HTTP middleware shared by multiple routes/features.
- `integrations/`: adapters for external providers such as AI and object storage.
- `jobs/`: asynchronous work that should not block a request-response cycle.
- `shared/`: generic reusable code that has no single feature owner.

## Backend directory map

```text
backend/
├── src/
│   ├── config/
│   │   ├── env.ts
│   │   └── mongodb.ts
│   ├── integrations/
│   │   ├── ai/
│   │   └── storage/
│   ├── jobs/
│   │   ├── analysis/
│   │   └── resume/
│   ├── middleware/
│   ├── modules/
│   │   ├── auth/
│   │   ├── users/
│   │   ├── resumes/
│   │   ├── target-roles/
│   │   ├── skills/
│   │   ├── analyses/
│   │   └── roadmaps/
│   ├── shared/
│   │   ├── errors/
│   │   ├── types/
│   │   └── utils/
│   ├── app.ts
│   └── server.ts
├── tests/
├── .env
├── .env.example
├── package.json
└── tsconfig.json
```

The config, source and test files can evolve, so this map is a guide to the agreed structure, not a substitute for inspecting the repository.

## Dependency direction

A useful default rule is:

1. HTTP routes call a feature controller.
2. Controllers translate HTTP input/output and call feature services.
3. Services contain the business use case and coordinate repositories, integrations or jobs.
4. Repositories own persistence queries for their feature.
5. Models define Mongoose schemas/models.
6. Shared code is imported by features when it is genuinely cross-cutting.

Avoid making modules import each other's internal repositories or controllers. Prefer a documented service interface or a clear module boundary when one feature needs another.

## What is implemented today

The working foundation currently comprises `app.ts`, `server.ts`, `config/env.ts`, `config/mongodb.ts`, the health endpoint and the initial Supertest tests. Business modules are scaffolding and must not be treated as available API functionality yet.
