# Frontend Tooling and Quality Gates

**Status:** Vite, TypeScript, ESLint, Prettier, and pnpm workspace integration are configured; quality checks and build passed in the user's environment.

## Tool roles

| Tool | Purpose |
|---|---|
| pnpm | Workspace package/dependency management |
| Vite | Local development server and production bundling |
| TypeScript | Static type checking and project build |
| ESLint | Code-quality and React/TypeScript lint rules |
| Prettier | Consistent source formatting |

## Common commands

Run from the repository root:

```powershell
# Start Vite development server
pnpm --filter @resume-analyzer/frontend run dev

# Run frontend quality gates and production build
pnpm --filter @resume-analyzer/frontend run check

# Individual commands
pnpm --filter @resume-analyzer/frontend run lint
pnpm --filter @resume-analyzer/frontend run format
pnpm --filter @resume-analyzer/frontend run format:check
pnpm --filter @resume-analyzer/frontend run typecheck
pnpm --filter @resume-analyzer/frontend run build
pnpm --filter @resume-analyzer/frontend run preview
```

Use the actual scripts in `frontend/package.json` as the executable source of truth if they are later changed.

## Dependency ownership

Frontend runtime dependencies belong in `frontend/package.json`; frontend-only tooling belongs in its devDependencies. The workspace root owns workspace configuration and the shared lockfile, not application runtime dependencies.
