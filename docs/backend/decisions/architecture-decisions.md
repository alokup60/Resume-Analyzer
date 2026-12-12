# Backend architecture decisions

This page records decisions already made for the current project foundation and separates open choices.

## Approved decisions

| Area | Decision |
|---|---|
| Product name | Resume Analyzer |
| Repository | Monorepo with separate frontend and backend applications |
| Package manager | pnpm workspace with a shared root lockfile |
| Backend runtime | Node.js 26.15.0 baseline |
| Backend framework | Express 5 |
| Backend language | TypeScript with Node ESM/NodeNext conventions |
| Backend organization | Feature-first modules with cross-cutting infrastructure outside modules |
| Database | MongoDB + Mongoose |
| Development database | MongoDB Atlas, accessed by backend URI; Compass is a separate GUI client |
| Environment validation | dotenv + Zod |
| Testing | Vitest + Supertest |
| Code quality | ESLint + Prettier + TypeScript checks |
| Health API | `/api/v1/health` |
| Docker | Deferred until explicitly revisited |

## Inherited product/domain decisions relevant to backend

The master project handbook defines MongoDB/Mongoose, JWT access token plus refresh-session architecture, Argon2id password hashing, historical analysis snapshots, asynchronous resume/AI processing and provider adapters. Product decisions also define four skill evidence categories: Matched, Partially Matched, Missing Evidence and Unclear Evidence. Missing Evidence means the resume does not show evidence; it does not prove the user lacks the skill.

These are approved architectural/product directions but most associated backend functionality has not yet been implemented.

## Open decisions

- Exact queue technology for background processing.
- Resume text extraction library.
- Final storage provider and production storage mapping.
- AI provider/model selection.
- AWS service mapping.
- Production data retention/deletion policy.
- Observability provider.
- Exact feature-module API contracts and model ownership boundaries.

Do not silently convert an open decision into an implementation assumption. Record approval before changing the architecture.

## Source alignment note

The existing master handbook was originally titled “AI Smart Career Navigator”; the product is now named **Resume Analyzer**. The backend documentation uses the current product name while preserving the approved domain architecture unless a later decision supersedes it.
