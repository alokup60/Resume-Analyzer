# Resume Analyzer — Backend Documentation

This folder is the component-oriented documentation set for the Resume Analyzer backend.

It describes the backend foundation currently created in the repository, explains the responsibility of each component, documents how requests and startup flow through the application, and distinguishes working code from planned modules.

> **Documentation status:** This documentation reflects the implementation state reported and verified during the backend setup walkthrough. The backend has a working Express health endpoint, environment validation, a Mongoose/Atlas connection, TypeScript build configuration, lint/format tooling, and initial API tests. Most business-feature modules are currently scaffolding only.

## Documentation map

| Area | Read this when you need to understand |
|---|---|
| [Architecture](architecture/system-overview.md) | Overall backend structure and architectural boundaries |
| [Request lifecycle](architecture/request-lifecycle.md) | How an HTTP request moves through Express |
| [Express application](application/app.md) | `src/app.ts`, middleware, health endpoint and 404 behavior |
| [Server lifecycle](application/server.md) | `src/server.ts`, startup ordering, shutdown and process signals |
| [Environment configuration](configuration/environment.md) | `.env`, `.env.example`, Zod validation and secrets |
| [MongoDB connection](configuration/mongodb.md) | Mongoose connection and disconnection |
| [Health endpoint](api/health-endpoint.md) | Current API endpoint, response contract and limitations |
| [Feature modules index](modules/README.md) | Feature-first backend module strategy |
| [Auth](modules/auth.md) | Authentication module structure and planned responsibilities |
| [Users](modules/users.md) | User profile and account module |
| [Resumes](modules/resumes.md) | Resume upload and parsing module |
| [Target roles](modules/target-roles.md) | Career roles and requirements module |
| [Skills](modules/skills.md) | Skill catalog and role-skill relationships |
| [Analyses](modules/analyses.md) | Resume analysis and skill-gap results |
| [Roadmaps](modules/roadmaps.md) | Learning roadmap and progress module |
| [Middleware](platform/middleware.md) | Cross-cutting HTTP middleware responsibilities |
| [Integrations](platform/integrations.md) | AI and storage provider boundaries |
| [Background jobs](platform/jobs.md) | Resume and analysis asynchronous processing |
| [Shared utilities](platform/shared.md) | Reusable errors, types and utilities |
| [Testing strategy](testing/testing-strategy.md) | Vitest, Supertest and the current API tests |
| [Quality gates](tooling/quality-gates.md) | TypeScript, ESLint, Prettier, tests and build checks |
| [Local development](development/local-development.md) | Commands and developer workflow |
| [Current implementation status](decisions/current-status.md) | Implemented, scaffolded and deferred work |
| [Architecture decisions](decisions/architecture-decisions.md) | Decisions already made and items not yet decided |
| [Module documentation template](modules/module-documentation-template.md) | A repeatable format for documenting future modules |

## Quick architecture summary

The repository is a pnpm workspace. The backend is a separate application in `backend/`, using Node.js, Express 5, TypeScript, Mongoose and MongoDB Atlas. The backend code is organised around business features in `src/modules/`, with cross-cutting infrastructure in `config/`, `middleware/`, `integrations/`, `jobs/` and `shared/`.

```text
backend/
├── src/
│   ├── config/          # Environment and infrastructure configuration
│   ├── integrations/    # External provider adapters (scaffolded)
│   ├── jobs/            # Asynchronous work (scaffolded)
│   ├── middleware/      # Cross-cutting request middleware (scaffolded)
│   ├── modules/         # Business features, grouped by domain
│   ├── shared/          # Reusable cross-feature code (scaffolded)
│   ├── app.ts           # Express application composition
│   └── server.ts        # Startup and graceful shutdown
├── tests/               # API/application tests
├── config files         # TypeScript, ESLint, Prettier, Vitest
└── package.json         # Backend scripts and dependencies
```

## Read this status note first

A directory existing does not mean the corresponding feature is implemented. At the time this documentation was created:

- `app.ts`, `server.ts`, environment configuration, MongoDB connection, the health endpoint and the initial API tests are implemented.
- `modules/auth/` contains the planned file names, but those files were inspected while empty. Authentication is **not implemented** yet.
- Other business modules, jobs, integrations, middleware and shared folders are currently structural placeholders unless subsequently populated.
- Docker installation and containerization were explicitly deferred.
- The frontend has not yet been initialized; this documentation covers the backend only.

Always compare this documentation with the current source code and `backend/package.json` when the implementation changes.
