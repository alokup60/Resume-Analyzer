# Server lifecycle — `src/server.ts`

## Responsibility

`server.ts` is the process entry point. It loads validated configuration, connects to MongoDB, starts the HTTP server and handles graceful shutdown.

## Startup sequence

The intended current order is:

1. Import the validated `env` object from `config/env.ts`.
2. Import `connectDatabase` and `disconnectDatabase` from `config/mongodb.ts`.
3. Import the Express `app` from `app.ts`.
4. Await `connectDatabase()`.
5. Only after the database connection succeeds, call `app.listen(env.PORT, env.HOST, ...)`.
6. Log the server address, environment and health endpoint.

This prevents the API from accepting requests before the database connection has been established.

## Graceful shutdown

The shutdown handler is registered for `SIGINT` and `SIGTERM`. It guards against duplicate shutdown attempts, closes the HTTP server if it is listening, then disconnects Mongoose. Errors during shutdown are logged and set a non-zero process exit code.

## Server errors

The server listens for an HTTP server `error` event. On an error it logs the message, sets `process.exitCode` and requests shutdown.

## Development commands

From the repository root:

```powershell
pnpm --dir backend run dev
```

The development script uses `tsx watch src/server.ts`, so code changes restart the development process.

## Separation from `app.ts`

Do not import `server.ts` from tests. Import `app.ts` instead. `server.ts` has side effects by connecting to MongoDB and opening a port; `app.ts` is the reusable Express composition object.
