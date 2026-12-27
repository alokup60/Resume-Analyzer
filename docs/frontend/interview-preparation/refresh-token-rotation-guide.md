# Refresh-Token Rotation — Interview Deep-Dive Guide

> **Interview Goal:** Explain how Resume Analyzer implements revocable, single-use **refresh-token rotation** (`RefreshSessionModel` + `refreshSessionService` + `HttpOnly` path-scoped cookie), why it beats long-lived JWTs alone, and the real Chrome DevTools + Google OAuth issues solved during testing.

---

## 1. File Inventory

- **`backend/src/modules/auth/refreshSession.model.ts`** — Mongoose `RefreshSessionModel` storing `{ userId, tokenHash, expiresAt, revokedAt? }` with MongoDB TTL auto-expiry index.
- **`backend/src/modules/auth/refreshSession.service.ts`** — `issue(userId)`, `rotate(rawToken)` (revokes old session & issues a fresh pair), and `revoke(rawToken)` using SHA-256 hashing (`crypto.createHash("sha256")`).
- **`backend/src/modules/auth/auth.controller.ts` & `auth.routes.ts`** — Sets `refresh_token` `HttpOnly` cookie scoped to `path: "/api/v1/auth/refresh"` on `/register`, `/login`, and `/google`; exposes rate-limited `POST /api/v1/auth/refresh`; revokes and clears both cookies on `/logout`.
- **`frontend/src/features/auth/authApi.ts`** — Exposes `authApi.refresh()`.

---

## 2. Why Refresh-Token Rotation Matters (vs Alternatives)

| Approach | How It Works | Trade-Offs | Why Our Approach Is Better |
|---|---|---|---|
| **Single long-lived JWT (no refresh)** | One 7–30 day JWT cookie | Cannot revoke immediately on logout or theft until expiry | **Refresh rotation** lets us revoke sessions instantly in MongoDB |
| **Static refresh token (no rotation)** | Same refresh token reused for weeks | If leaked, attacker keeps minting access tokens silently | **Rotation** makes every refresh token single-use (`revokedAt` set on use) |
| **Server-side session ID only** | Lookup session in DB on every single request | Extra DB hit on every API call | Hybrid: fast stateless JWT check on normal routes + DB lookup only on `/refresh` |
| **Storing raw refresh tokens in DB** | Plaintext token strings in MongoDB | DB leak exposes every active session | We store **SHA-256 hashes only** (`tokenHash`) |

---

## 3. How Our Implementation Works Step by Step

1. **Login / Signup / Google OAuth:**
   - Issues `auth_token` (`HttpOnly`, `Path: /`) **and** `refresh_token` (`HttpOnly`, `Path: /api/v1/auth/refresh`).
   - Saves only `SHA-256(refresh_token)` in MongoDB `refreshsessions` with a 7-day `expiresAt` TTL index.
2. **Rotating (`POST /api/v1/auth/refresh`):**
   - Reads `req.cookies.refresh_token`, hashes it, finds `{ tokenHash, revokedAt: { $exists: false }, expiresAt: { $gt: now } }`.
   - Sets `revokedAt = new Date()` on the old document.
   - Issues a brand-new `auth_token` + `refresh_token` pair and returns `{ user }`.
3. **Logout (`POST /api/v1/auth/logout`):**
   - Revokes the hashed refresh session in MongoDB and clears **both** cookies using identical `domain`/`path`/`sameSite`/`secure` options.

---

## 4. Real Bugs Solved & Common Developer Pitfalls

### Part A — Actual Bugs Caught & Fixed in This Build

| # | Bug / Symptom | Root Cause | Exact Fix Implemented |
|---|---|---|---|
| 1 | **`refresh_token` missing after Google Sign-In** | Added `refreshSessionService.issue()` to `/login` and `/register`, but initially missed `/google`. | Added `refreshSessionService.issue(user.id)` + `setRefreshCookie()` in `authController.google`. |
| 2 | **`refresh_token` not visible on `/dashboard` in Chrome DevTools** | Cookie is intentionally scoped to `path: "/api/v1/auth/refresh"`, so Chrome hides it on `/dashboard`. | Verified live via Console `fetch("/api/v1/auth/refresh", ...)` and **Network → Headers** (`Set-Cookie: refresh_token=...`). |

### Part B — Common Developer Pitfalls & Generic Resolution Checklist

| # | Common Pitfall | Generic Resolution |
|---|---|---|
| 1 | **Sending `refresh_token` on every API request** | Always scope `refresh_token` cookie to `path: "/api/v1/auth/refresh"` to minimize exposure. |
| 2 | **Storing plaintext refresh tokens in DB** | Always hash opaque random tokens with SHA-256 before saving to MongoDB. |
| 3 | **Forgetting `path` on `clearCookie()` during logout** | Pass the exact same `path` and `domain` used in `res.cookie()` or the browser refuses to delete it. |
| 4 | **Leaving expired sessions forever in DB** | Add a MongoDB TTL index (`expireAfterSeconds: 0`) on `expiresAt` for automatic cleanup. |

---

## 5. High-Probability Interviewer Q&As

1. **Why use both an access token and a refresh token?**
   - Access tokens stay lightweight and fast to verify on every route without a DB query. Refresh tokens allow safe revocation, logout invalidation, and seamless session renewal without forcing users to re-login constantly.
2. **Why store only SHA-256 hashes of refresh tokens in MongoDB?**
   - Just like passwords, if the database is ever exposed, attackers cannot use the hashed values directly to impersonate users.
3. **Why scope `refresh_token` to `path: "/api/v1/auth/refresh"`?**
   - The browser only attaches it when calling `/api/v1/auth/refresh` — reducing attack surface across every other API endpoint and frontend route.
4. **What happens if a stolen refresh token is reused after rotation?**
   - Because the old session has `revokedAt` set, MongoDB rejects the lookup and returns **`401 Unauthorized`**, clearing the cookie immediately.
