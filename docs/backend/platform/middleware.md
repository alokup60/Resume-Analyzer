# Middleware platform area — `src/middleware/`

## Purpose

The middleware directory is reserved for cross-cutting Express request processing shared by multiple routes or modules.

## Current status

The directory is present as a placeholder. No authentication, validation, authorization, rate-limiting or request-context middleware was reported as implemented. The current app only registers the JSON parser and the 404 handler.

## Planned responsibilities

- Authentication: identify the caller from a valid credential/session.
- Authorization: enforce permissions and resource ownership.
- Validation: parse and validate request parameters, query strings and bodies with schemas.
- Rate limiting: protect sensitive or expensive endpoints.
- Request context: attach a request identifier and other safe contextual metadata.
- Error handling: convert known application errors into consistent HTTP responses.

## Placement guidance

Middleware should be generic and reusable across features. Feature-specific rules should remain in the feature service or policy layer. Middleware ordering matters; document it when each middleware is introduced.
