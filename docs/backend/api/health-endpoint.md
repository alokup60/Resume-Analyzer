# Health endpoint — `GET /api/v1/health`

## Purpose

The health endpoint is the first API endpoint used to verify that the Express application can receive and answer an HTTP request.

## Current contract

**Method:** `GET`  
**Path:** `/api/v1/health`  
**Expected status:** `200 OK`  
**Authentication:** None in the current foundation.

### Example response

```json
{
  "status": "ok",
  "message": "Resume Analyzer API is running",
  "timestamp": "2026-12-12T07:36:28.418Z",
  "uptime": 92
}
```

The timestamp and uptime values vary per request.

## Field descriptions

| Field | Type | Meaning |
|---|---|---|
| `status` | string | Fixed value `ok` when the Express handler responds |
| `message` | string | Human-readable API status |
| `timestamp` | ISO date-time string | Time at which the response is created |
| `uptime` | number | Process uptime in whole seconds |

## Unknown endpoint behavior

An unmatched route returns HTTP `404` and:

```json
{
  "status": "error",
  "message": "Route not found"
}
```

## Manual verification

Start the backend in one terminal:

```powershell
pnpm --dir backend run dev
```

In another terminal:

```powershell
Invoke-RestMethod -Uri "http://127.0.0.1:5000/api/v1/health" -Method Get
```

## Automated coverage

`tests/app.test.ts` currently tests that the health endpoint returns HTTP 200 and the expected response fields. It also checks the unknown-route HTTP 404 behavior.

## Limitation

This endpoint is currently a **liveness check for the HTTP process**. It does not perform a database query on every request and should not be represented as a complete readiness check for MongoDB, AI services or storage.
