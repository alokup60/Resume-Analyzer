# API Client — `services/api/`

**Status:** Folder scaffolded; shared API client and feature API services are pending.

## Purpose

Provides a common transport boundary for frontend-to-backend HTTP requests.

## Responsibilities when implemented

- Define the backend base URL from approved public environment configuration.
- Set consistent request headers and credentials behavior according to the auth contract.
- Normalize transport errors without hiding useful server information.
- Support cancellation/timeouts where appropriate.
- Keep endpoint-specific request/response logic in the owning feature's service.

## Security

Anything prefixed with Vite's public environment-variable convention is exposed to the browser bundle. Never place database credentials, AI provider keys, JWT signing secrets, or private storage credentials in frontend environment variables.

## Versioning

The backend currently exposes the health endpoint at `/api/v1/health`. Feature API paths should follow the backend's versioned API contract.
