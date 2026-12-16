# Interview Deep Dive: End-to-End Authentication System

Use this guide to explain **what you built, why you chose it, the tradeoffs, alternatives, and real bugs you solved** in an interview.

---

## 1. 60-Second Elevator Pitch
> "I built a zero-cost, production-style authentication system for Resume Analyzer using React + TypeScript on the frontend and Express + MongoDB on the backend. It supports Email/Password (hashed with `argon2id`), Google Sign-In (via ID token verification), and Forgot/Reset Password (via Resend). Sessions use `httpOnly` JWT cookies, brute-force protection uses per-account lockout in MongoDB, and the frontend syncs `/login`, `/signup`, `/dashboard`, and `/reset-password` with a `ProtectedRoute` guard."

---

## 2. Key Architectural Decisions, Tradeoffs & Alternatives

### A. `argon2id` vs. `bcryptjs`
- **What we chose:** `argon2` (`argon2id`).
- **Why we chose it over `bcryptjs`:** `argon2id` is memory-hard (resists GPU/ASIC cracking) and has no 72-byte password truncation limit, whereas `bcrypt` only scales CPU cost.
- **Tradeoff:** Requires native bindings (`pnpm approve-builds` on Windows).
- **When `bcryptjs` is a good match:** Serverless/edge runtimes or constrained environments where native C++ addons cannot be compiled.

### B. `httpOnly` JWT Cookies vs. `localStorage` Tokens
- **What we chose:** Signed JWTs stored in `httpOnly`, `SameSite=Lax` cookies.
- **Why we chose it over `localStorage`:** `httpOnly` cookies cannot be read by JavaScript, which eliminates XSS token theft—a critical risk for any browser app.
- **Tradeoff:** Requires `credentials: "include"` on `fetch` and `cors({ credentials: true })` (or a Vite `/api` proxy in dev).
- **When `localStorage` + `Bearer` header is a good match:** Native mobile apps or third-party API clients where cookies aren't automatically managed.

### C. Per-Account Lockout vs. IP-Based Rate Limiting
- **What we chose:** Track `failedLoginAttempts` and `lockUntil` on the `User` document in MongoDB (5 failures → 15-minute lock).
- **Why we chose it over IP rate limiting:** Protects individual accounts without blocking legitimate users who share an IP (office, campus, mobile carrier NAT).
- **Tradeoff:** Doesn't stop distributed credential stuffing across many different accounts.
- **When IP rate limiting / Turnstile is a good match:** High-traffic public APIs experiencing automated bot/credential-stuffing attacks across thousands of accounts.

### D. `window.matchMedia` Single-Mount vs. CSS `hidden` Dual-Mount
- **What we chose:** Render **either** mobile (`< 1024px`) **or** desktop (`>= 1024px`) in `AuthPage.tsx` using `window.matchMedia`.
- **Why we chose it over CSS `hidden`:** Rendering both in the DOM with `lg:hidden` / `hidden lg:grid` mounted `GoogleLogin` twice, triggering `google.accounts.id.initialize() is called multiple times`.
- **Tradeoff:** Uses a small client-side `matchMedia` listener (guarded for SSR).
- **When CSS `hidden` is a good match:** Purely presentational elements with no side effects, third-party SDKs, or duplicate form state.

### E. Resend vs. Nodemailer (Gmail SMTP)
- **What we chose:** Resend (\$0 free tier, HTTPS API) + dev console logging of `resetUrl`.
- **Why we chose it over Nodemailer:** Free cloud hosts often block SMTP ports (`465`/`587`) that Nodemailer needs, and Resend has better transactional deliverability.
- **Tradeoff:** Without a custom domain, Resend's sandbox (`onboarding@resend.dev`) only delivers to your own Resend account email.
- **When Nodemailer + Gmail App Password is a good match:** Local/small-scale testing where you need to send real emails to any address without buying a domain.

---

## 3. Real Issues Hit & How We Solved Them

1. **Google OAuth `403: The given origin is not allowed`:**
   - *Cause:* Vite started on `localhost:5174` while only `5173` was registered, and `GoogleLogin` was mounted twice.
   - *Fix:* Added both `5173` and `5174` to Google Cloud Console, added test users, and switched `AuthPage` to single-mount via `matchMedia`.
2. **Refreshing `/dashboard` redirected to `/`:**
   - *Cause:* View state was only in React `useState("landing")`.
   - *Fix:* Synced `App.tsx` with `window.location.pathname` (`pushState` + `popstate`) and checked `GET /api/v1/auth/me` on load while `ProtectedRoute` shows a loading state.
3. **Navbar still showed "Sign in" when logged in:**
   - *Fix:* Passed `isAuthenticated` to `Navbar.tsx` to render **Dashboard** instead of **Sign in / Get started**.

---

## 4. 15 Follow-Up Interview Questions & Answers

1. **Why use `httpOnly` cookies if you're using JWTs? Doesn't that reintroduce CSRF?**
   > `httpOnly` blocks XSS from reading the token. To mitigate CSRF, we set `SameSite=Lax` on the cookie, which prevents cross-site `POST` requests from sending it.

2. **How do you handle JWT revocation (e.g., if a user logs out or their account is compromised)?**
   > Right now `POST /logout` clears the cookie. For immediate server-side revocation at scale, I'd add a short-lived access token (15 min) + a refresh token stored/hashed in MongoDB or Redis so it can be revoked.

3. **Why hash the password reset token with SHA-256 before storing it in MongoDB?**
   > If the database is ever leaked, raw reset tokens in the DB would let an attacker reset any user's password. Storing a SHA-256 hash means the raw token only exists in the user's email link.

4. **Why not use `bcrypt`? Isn't it still secure?**
   > `bcrypt` is still secure, but `argon2id` is memory-hard (much harder to crack on GPUs/ASICs) and doesn't have `bcrypt`'s 72-byte password truncation limit.

5. **What happens if a user signs up with Email/Password and later clicks "Sign in with Google" using the same email?**
   > In `auth.service.ts`, we look up the user by email, attach `googleId`, and append `"google"` to `providers` so both login methods work on the same account.

6. **How do you prevent email enumeration on `/forgot-password` and `/login`?**
   > `/forgot-password` always returns `200` with `"If an account exists for that email, a reset link has been sent."`, and `/login` always returns `"Invalid email or password."` regardless of whether the email exists.

7. **Why did you choose per-account lockout over IP rate limiting?**
   > Shared IPs (offices, campuses, mobile NAT) can lock out innocent users. Per-account lockout (`failedLoginAttempts` + `lockUntil`) targets only the attacked account.

8. **What's the downside of per-account lockout, and how would you mitigate it?**
   > An attacker could intentionally lock out a known user's account (DoS). Mitigation: keep the lock window short (15 min), or add Cloudflare Turnstile after 3 failed attempts.

9. **Why verify the Google ID token on the backend instead of trusting the frontend?**
   > Anyone can spoof a frontend API request. Verifying the `idToken` on the backend with `google-auth-library` (`verifyIdToken`) cryptographically proves Google issued it for our `GOOGLE_CLIENT_ID`.

10. **Why did `GoogleLogin` fail when both mobile and desktop layouts were in the DOM?**
    > Google's GSI library (`google.accounts.id.initialize`) expects a single active instance per page. Dual-mounting with CSS `hidden` initialized it twice. Using `window.matchMedia` ensures only one instance mounts.

11. **Why did you use `window.history.pushState` instead of `react-router-dom`?**
    > For 5 simple views (`/`, `/login`, `/signup`, `/dashboard`, `/reset-password`), `pushState` + `popstate` keeps the bundle zero-dependency. As the app grows (nested routes, loaders), I'd migrate to `react-router-dom`.

12. **How does `ProtectedRoute` avoid flashing the login page on refresh?**
    > It accepts an `isLoading` (`isCheckingAuth`) prop while `GET /api/v1/auth/me` is in flight, rendering a loading state until the session check resolves.

13. **Is `ProtectedRoute` enough to secure `/dashboard` data?**
    > No—frontend route guards are for UX only. Every protected backend endpoint must independently verify the `auth_token` cookie.

14. **Why did you choose Resend over Nodemailer, and what's its limitation on the free tier?**
    > Resend uses HTTPS (no blocked SMTP ports on free cloud hosts). Its free-tier limitation without a custom domain is that `onboarding@resend.dev` only delivers to your own Resend account email.

15. **What would you add next before taking this auth system to production?**
    > Email verification on signup, short-lived access + refresh token rotation, and automated integration tests (Supertest + Vitest) for all `/api/v1/auth` endpoints.

