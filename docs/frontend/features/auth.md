# Authentication Feature — `features/auth/`

**Status:** Scaffolded; authentication UI and API integration are not implemented.

## Purpose

Owns the user-facing authentication experience and authentication-specific client behavior.

## Planned responsibilities

- Registration and login screens.
- Email verification experience.
- Password-reset request and completion screens.
- Session-expiry and re-authentication UX.
- Authentication-specific validation and API calls.

## Architecture boundary

The frontend feature handles user interaction and communicates with backend auth endpoints. It does not implement password hashing, token signing, refresh-session persistence, or authorization policy; those are backend responsibilities.

## Security notes

- Never place secrets in frontend environment variables.
- Do not log credentials or tokens.
- Follow the approved backend cookie/session contract once finalized.
- Treat client route guards as UX controls, not as security boundaries. The backend must enforce authorization.

## Future tests

Test field validation, submission states, error messages, verification state, and session-expiry behavior without asserting security solely from client-side routing.
