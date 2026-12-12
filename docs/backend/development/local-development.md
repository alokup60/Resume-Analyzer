# Local backend development

## Prerequisites

The current project baseline is:

- Node.js 26.15.0 (managed on the developer machine with NVM for Windows).
- pnpm 10.33.1.
- A MongoDB Atlas cluster and an application/driver URI.
- `backend/.env` configured locally.

Docker is intentionally deferred and is not required for the current local backend workflow.

## Workspace setup

The repository root has:

- `package.json` declaring the private workspace root and package manager.
- `pnpm-workspace.yaml` including `frontend` and `backend`.
- One root `pnpm-lock.yaml` shared by workspace packages.

The backend has its own `package.json` and dependency declarations.

## Install dependencies

From the repository root, install workspace dependencies with:

```powershell
pnpm install
```

Use the root lockfile consistently. Do not create a separate backend lockfile.

## Configure environment

Ensure `backend/.env` has local values for `NODE_ENV`, `HOST`, `PORT` and `MONGODB_URI`. The file is ignored by Git. Use `backend/.env.example` as the safe template, not as a place for credentials.

## Start development server

```powershell
pnpm --dir backend run dev
```

The server connects to MongoDB before opening the HTTP port. If Atlas is unreachable or the URI is invalid, startup fails rather than accepting requests without the required database connection.

## Test health endpoint

In a second PowerShell terminal:

```powershell
Invoke-RestMethod -Uri "http://127.0.0.1:5000/api/v1/health" -Method Get
```

## Run quality gates

```powershell
pnpm --dir backend run check
```

## Stop the server

Press `Ctrl+C` in the terminal running `pnpm --dir backend run dev`. The server handles `SIGINT`, closes the HTTP server and disconnects Mongoose.

## Troubleshooting

| Symptom | Things to check |
|---|---|
| `pnpm` not recognised | Confirm pnpm is enabled for the active Node/NVM version and reopen terminal |
| Env validation fails | Check the required variables in `backend/.env` and schema in `src/config/env.ts` |
| Atlas connection fails | Check cluster status, network access allowlist, database user permissions and URI encoding; never post credentials in logs/chat |
| Port already in use | Stop the other process or change `PORT` in local `.env` |
| `check` stops at Prettier | Run `pnpm --dir backend run format`, then rerun `check` |
| Build output appears stale | Re-run the build; do not edit files in `dist/` manually |
