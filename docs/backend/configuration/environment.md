# Environment configuration — `src/config/env.ts`

## Responsibility

`env.ts` loads local environment variables and validates the variables required by the backend before the rest of the application uses them.

It imports `dotenv/config`, defines a Zod schema, validates `process.env` with `safeParse`, logs validation issues and stops the process if required configuration is invalid. The exported `env` object contains typed, validated configuration.

## Variables validated by the current schema

| Variable | Validation / default | Purpose |
|---|---|---|
| `NODE_ENV` | `development`, `test` or `production`; default `development` | Runtime environment |
| `HOST` | Non-empty string; default `127.0.0.1` | Network interface used by the HTTP server |
| `PORT` | Coerced integer from 1 to 65535; default `5000` | HTTP listening port |
| `MONGODB_URI` | Required non-empty MongoDB URI beginning with `mongodb://` or `mongodb+srv://` | MongoDB connection string |

The `.env.example` file may contain placeholders for future configuration (JWT secrets, cookie domain, AI API key and storage settings). Those values are not considered active configuration until they are added to the Zod schema and consumed by application code.

## Local files

- `backend/.env`: local values used by the developer. This file must remain untracked and must never be committed.
- `backend/.env.example`: safe template with variable names and empty placeholders. This file should be committed.
- Root `.gitignore`: ignores `.env` and `.env.*` while explicitly allowing `.env.example`.

## Security rules

1. Never paste real connection strings, passwords, JWT secrets or API keys into source files.
2. Never commit `backend/.env`.
3. Keep `.env.example` free of real credentials.
4. If a secret is accidentally committed or shared, rotate it at the provider; deleting the visible text alone is not sufficient.
5. Add new variables to the Zod schema and the example file together.

## Adding a variable

When a new environment variable becomes necessary:

1. Add a suitable Zod validation rule in `env.ts`.
2. Add its placeholder/documentation to `.env.example`.
3. Add the actual value only to the local `.env` or deployment secret configuration.
4. Read the value through the exported `env` object rather than accessing `process.env` throughout business code.
5. Add or update tests for invalid and default values when environment-schema testing is introduced.
