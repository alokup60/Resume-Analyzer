# MongoDB connection — `src/config/mongodb.ts`

## Responsibility

`mongodb.ts` owns Mongoose connection and disconnection operations. It keeps database infrastructure separate from HTTP routing and business modules.

## Current behavior

`connectDatabase()`:

1. Reads the validated `MONGODB_URI` from `env.ts`.
2. Calls `mongoose.connect()`.
3. Uses `serverSelectionTimeoutMS: 10000` to bound server selection time.
4. Logs the connected cluster host after a successful connection.
5. Logs a failure message and rethrows the error if the connection fails.

`disconnectDatabase()` calls `mongoose.disconnect()` and logs completion.

## Startup integration

`server.ts` awaits `connectDatabase()` before it calls `app.listen()`. This makes the database connection a startup prerequisite for the current application.

During graceful shutdown, the HTTP server is closed before the Mongoose connection is disconnected.

## MongoDB Atlas

The local `backend/.env` should contain an application/driver connection URI generated from Atlas, with the intended database name included in the URI path. MongoDB Compass is a GUI client; it does not provide the backend connection automatically. The backend connects independently through Mongoose.

Do not put the real URI in documentation, source control, screenshots or chat messages.

## Future considerations

- Add connection-state monitoring and structured logging if needed.
- Decide how readiness checks should report database availability.
- Add integration tests using a dedicated test database or controlled test double.
- Keep production credentials in deployment secret management, not in files baked into an image.
