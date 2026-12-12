# Frontend and Backend Integration

**Status:** Both application foundations exist; feature-level integration is pending.

## Current backend contract

The backend currently exposes a health check:

- Method: `GET`
- Path: `/api/v1/health`
- Success status: `200`
- Response includes `status`, `message`, `timestamp`, and `uptime`.

The frontend has not yet been wired to call this endpoint as part of a product feature.

## Integration principles

- Use a shared API client for common transport behavior.
- Keep endpoint calls in the owning feature's service layer.
- Validate important response payloads at runtime using Zod once integrated.
- Treat backend authorization as authoritative; frontend guards only improve navigation UX.
- Keep API versioning explicit.
- Never expose server-only secrets through Vite environment variables.

## Future integration checklist

- [ ] Select frontend API transport and request policy.
- [ ] Configure public backend base URL.
- [ ] Agree CORS and cookie/credential behavior with backend.
- [ ] Implement feature request/response types and Zod schemas.
- [ ] Add loading, error, retry, and empty states.
- [ ] Add integration tests against controlled API responses.
