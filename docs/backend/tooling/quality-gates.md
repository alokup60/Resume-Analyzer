# Quality gates and developer tooling

## Purpose

Quality gates provide repeatable checks before code is committed or integrated. The backend uses formatting, linting, type checking, tests and a production compilation step.

## Tool responsibilities

| Tool | Responsibility |
|---|---|
| TypeScript compiler (`tsc`) | Type-check source and compile production output |
| ESLint flat config | Detect code-quality problems |
| typescript-eslint | TypeScript-specific lint rules |
| Prettier | Format source and configuration files |
| Vitest | Execute automated tests |
| Supertest | Exercise Express endpoints in tests |

Exact versions are controlled by `backend/package.json` and `pnpm-lock.yaml`.

## Important configuration files

| File | Purpose |
|---|---|
| `tsconfig.json` | Production TypeScript compiler configuration; NodeNext module behavior, `src` input and `dist` output |
| `tsconfig.test.json` | Type-checks source, tests and Vitest config without emitting files |
| `eslint.config.mjs` | ESLint flat configuration and recommended JavaScript/TypeScript rules |
| `.prettierrc.json` | Formatting preferences |
| `.prettierignore` | Excludes dependencies, build output, lockfiles and environment files from formatting |
| `vitest.config.ts` | Node test environment and `tests/**/*.test.ts` discovery |

## Scripts

The backend package was configured with these scripts:

| Script | Intended operation |
|---|---|
| `dev` | Run the server in watch mode via `tsx` |
| `build` | Compile `src/` into `dist/` |
| `start` | Run compiled `dist/server.js` |
| `typecheck` | Check production TypeScript without emitting |
| `lint` | Run ESLint with zero warnings allowed |
| `lint:fix` | Apply ESLint automatic fixes |
| `format` | Format backend files with Prettier |
| `format:check` | Verify formatting without writing changes |
| `test` | Run Vitest once |
| `test:watch` | Run Vitest in watch mode |
| `typecheck:tests` | Type-check test/config files |
| `check` | Run formatting check, lint, source typecheck, test typecheck, tests and production build in sequence |

## Consolidated check

From the repository root:

```powershell
pnpm --dir backend run check
```

The command is chained with `&&`. If an earlier check fails, later checks do not run. Fix the first reported failure, then rerun the command.

## Build output

The production TypeScript build writes compiled JavaScript and source maps to `backend/dist/`. The `dist/` directory is generated output and should not be committed.
