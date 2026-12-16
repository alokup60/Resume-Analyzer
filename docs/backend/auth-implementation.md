# Authentication Implementation Summary

This document summarizes the end-to-end authentication system implemented across the backend and frontend.

## 1. Backend (`backend/src/modules/auth/`)

- **Password Hashing:** `argon2` (`argon2id`) for memory-hard password hashing.
- **Sessions:** Signed JWT (`jsonwebtoken`) stored in `httpOnly`, `SameSite=Lax` cookies (`auth_token`).
- **Account Lockout:** Tracks `failedLoginAttempts` and `lockUntil` per user in MongoDB (locks for 15 minutes after 5 failed attempts).
- **Google Sign-In:** Verifies Google ID tokens via `google-auth-library` (`OAuth2Client.verifyIdToken`) and links `googleId` to existing email accounts if present.
- **Forgot / Reset Password:** Generates a 32-byte random token, stores its SHA-256 hash + 1-hour expiry in MongoDB, and sends the reset link via **Resend** (and logs the link in `development` mode).

### Endpoints (`/api/v1/auth`)
- `POST /register` — Create account with name, email, password.
- `POST /login` — Sign in with email and password.
- `POST /google` — Sign in / register with Google ID token.
- `POST /logout` — Clear `auth_token` cookie.
- `GET /me` — Return the currently authenticated user.
- `POST /forgot-password` — Send password reset email.
- `POST /reset-password` — Reset password using token.

## 2. Frontend (`frontend/src/features/auth/`)

- **Responsive Auth UI:** `AuthPage` renders a mobile-first layout (`< 1024px`) or desktop split-screen (`>= 1024px`) via `window.matchMedia`, ensuring a single `GoogleLogin` instance.
- **Google OAuth:** `GoogleAuthButton` uses `@react-oauth/google` and sends the credential to `POST /api/v1/auth/google`.
- **Forgot / Reset Password:** `SignInForm` supports inline **Forgot password?**, and `ResetPasswordPage` handles `/reset-password?token=...` and redirects to `/login` on success.
- **URL Routing & Protection:** `App.tsx` syncs `/`, `/login`, `/signup`, `/dashboard`, and `/reset-password` with `window.history`, checks `/me` on load, and `ProtectedRoute` guards `/dashboard`.
