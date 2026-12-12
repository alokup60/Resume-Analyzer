# HTTP request lifecycle

## Current request path

The Express application is created in `src/app.ts`. It currently registers JSON body parsing, the health endpoint and a final 404 handler.

```text
HTTP client
   |
   v
Express app (src/app.ts)
   |
   +--> express.json({ limit: "1mb" })
   |
   +--> GET /api/v1/health
   |       |
   |       +--> 200 JSON health response
   |
   +--> unmatched path
           |
           +--> 404 JSON response
```

There are not yet feature routers, authentication middleware, request validation middleware, authorization checks or rate limiting in the current HTTP pipeline.

## Intended feature request path

As features are implemented, the typical request path should become:

```text
Client
  -> Express app
  -> shared middleware (request context, security, auth, validation as required)
  -> feature router
  -> feature controller
  -> feature service
  -> feature repository / integration / job
  -> response mapper
  -> HTTP response
```

Not every endpoint needs every layer. Keep the route and controller thin, keep business rules in services, and isolate persistence in repositories when repository abstraction adds value.

## Important distinction: liveness and readiness

The current `/api/v1/health` endpoint is a basic **process liveness** check: it proves that the Express process can answer an HTTP request. It does not independently query MongoDB on every request and is not a full dependency-readiness endpoint.

A separate readiness check may be introduced later if deployment or orchestration requires it. Do not describe the current endpoint as proving that every external dependency is healthy.
