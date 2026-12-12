# Auth module — `src/modules/auth/`

## Purpose

The auth module will own identity verification and session lifecycle use cases: registration, login, logout, refresh-session rotation/revocation and authentication-related account flows.

## Current files

The following files have been created in `modules/auth/`:

| File | Intended responsibility |
|---|---|
| `auth.routes.ts` | Defines authentication HTTP endpoints |
| `auth.controller.ts` | Translates HTTP requests/responses and calls auth use cases |
| `auth.service.ts` | Implements registration, login, logout and refresh business rules |
| `auth.repository.ts` | Performs auth/session persistence operations |
| `auth.model.ts` | Defines relevant Mongoose models, such as session data (user model ownership should be agreed with the users module) |
| `auth.schema.ts` | Validates incoming request data at runtime |
| `auth.types.ts` | Defines auth-specific TypeScript types |

**Implementation status:** These files were inspected while empty. Their presence is structural only; authentication is not implemented and no auth routes are mounted yet.

## Intended security direction

The approved project architecture calls for JWT access tokens plus refresh-session architecture and Argon2id password hashing. These are design decisions, not yet working code in this module.

Important future requirements include:

- Hash passwords with Argon2id; never store plaintext passwords.
- Store and validate refresh-session state so sessions can be revoked.
- Enforce object-level authorization for user-owned resources.
- Validate all request bodies and parameters at runtime.
- Apply rate limiting to sensitive authentication endpoints.
- Keep JWT signing secrets in protected runtime configuration.
- Avoid returning password hashes, tokens or internal security details in API responses.

## Suggested implementation order

1. Agree ownership of User and Session models with `users/`.
2. Define registration/login/refresh/logout schemas and response contracts.
3. Implement repository methods.
4. Implement auth service use cases.
5. Implement controllers and routes.
6. Mount the auth router in `app.ts`.
7. Add unit and API tests, including invalid credentials, expired/revoked sessions and rate-limit behavior.

Do not treat this module as complete until routes, use cases, persistence, validation and tests are implemented.
