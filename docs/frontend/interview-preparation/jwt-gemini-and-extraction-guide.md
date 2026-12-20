# JWT Config, Gemini AI & Resume Text Extraction — Interview Deep-Dive Guide

> **Interview Goal:** Explain how Resume Analyzer configures `HttpOnly` JWT cookie authentication (`JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, `COOKIE_DOMAIN`), integrates live Google Gemini AI (`gemini-3.5-flash-lite`) with Zod validation, abstracts Cloudflare R2 storage (S3-compatible) with a local fallback, and extracts real text from PDF/DOCX resumes (`pdf-parse` + `mammoth`).

---

## 1. File Inventory

- **`backend/src/config/env.ts`** — Zod validation & empty-string normalization for `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, `COOKIE_DOMAIN`, `AI_API_KEY`, `AI_MODEL` (`gemini-3.5-flash-lite`), `STORAGE_PROVIDER`, `STORAGE_BUCKET`, and `AWS_*`.
- **`backend/src/modules/auth/auth.service.ts`** — `signAuthToken()` / `verifyAuthToken()` (`{ sub, email }`, default `7d`).
- **`backend/src/modules/auth/auth.controller.ts`** — Shared `getCookieOptions()` attaching `httpOnly`, `sameSite: "lax"`, `secure` in production, and optional `domain: env.COOKIE_DOMAIN` on both `res.cookie` and `res.clearCookie`.
- **`backend/src/middleware/requireAuth.ts`** — Reads `req.cookies.auth_token`, verifies JWT, attaches `res.locals.auth`, returns `401` if missing/expired.
- **`backend/src/integrations/ai/analysisEvaluator.ts`** — Calls Gemini `generateContent` (`x-goog-api-key`, `15s` timeout, Zod-validated JSON) when `AI_API_KEY` is set; deterministic fallback when blank.
- **`backend/src/integrations/storage/storageAdapter.ts`** — AWS S3 `PutObjectCommand` (`AES256`) / `DeleteObjectCommand` with `"local"` metadata fallback.
- **`backend/src/modules/resumes/resumeTextExtractor.ts`** — Extracts plain text from PDF (`pdf-parse` v2 `PDFParse` class with `destroy()` cleanup) and DOCX (`mammoth`).
- **`backend/src/app.ts`** — `express.json({ limit: "15mb" })` accommodating base64-encoded `10 MB` resume uploads.

---

## 2. 60-Second Elevator Pitch

> "For security, I store the JWT inside an `HttpOnly`, `SameSite=Lax` cookie named `auth_token` rather than `localStorage`, so client-side JavaScript cannot read it via XSS. `env.ts` maps `JWT_ACCESS_SECRET` as the signing secret (mandatory in production) and treats blank `COOKIE_DOMAIN` values as `undefined` so cookies work cleanly on `localhost`. Both `setCookie` and `clearCookie` share `getCookieOptions()` so logout never fails to clear a domain-scoped cookie. For analysis, uploads go through magic-byte checks and `pdf-parse`/`mammoth` text extraction before hitting Google Gemini (`gemini-3.5-flash-lite`), whose JSON output is validated strictly with Zod."

---

## 3. Real Bugs Solved & Common Developer Pitfalls

### Part A — Actual Bugs Caught & Fixed in This Build

| # | Bug / Symptom | Root Cause | Exact Fix Implemented |
|---|---|---|---|
| 1 | **`PayloadTooLargeError` (1,055,774 > 1,048,576)** | `express.json({ limit: "1mb" })` rejected base64-encoded PDFs (~33% overhead). | Raised JSON body limit in `backend/src/app.ts` to `"15mb"` to match `10 MB` resume limit + base64 overhead. |
| 2 | **Gemini API `404` on `gemini-2.5-flash`** | Google deprecated `gemini-2.5-flash` for new keys. | Probed available models and updated default `AI_MODEL` to `gemini-3.5-flash-lite` in `env.ts`, `.env.example`, and `.env`. |
| 3 | **Offline test failed with `502 Bad Gateway`** | Setting a live `AI_API_KEY` in `backend/.env` caused `analysesAndResumes.test.ts` to hit Gemini over the sandboxed network. | Cleared `env.AI_API_KEY` in `beforeEach` and restored it in `afterEach` so tests stay deterministic and offline. |
| 4 | **Dynamic `import()` timeout in `integrations.test.ts`** | Lazy `await import("../src/app.js")` inside an `it()` block exceeded the 5s default timeout. | Moved `import { app }` to top level; `getCookieOptions()` reads `env.COOKIE_DOMAIN` per request. |

### Part B — Common Developer Pitfalls & Generic Resolution Checklist

| # | Common Pitfall | Generic Resolution |
|---|---|---|
| 1 | **Setting `COOKIE_DOMAIN=localhost` or `""`** | Leave `COOKIE_DOMAIN` unset/empty on `localhost`; normalize empty env strings to `undefined` via Zod `preprocess`. |
| 2 | **Logout fails to clear cookie in production** | Always pass identical `domain`, `path`, `sameSite`, and `secure` options to `res.clearCookie()` as used in `res.cookie()`. |
| 3 | **Storing JWT in `localStorage`** | Prefer `HttpOnly` cookies with `credentials: "include"` and CORS pinned to exact `CLIENT_ORIGIN`. |
| 4 | **Blindly trusting LLM JSON output** | Request `responseMimeType: "application/json"`, enforce a timeout (`AbortSignal.timeout`), and validate the parsed JSON with Zod. |
| 5 | **Forgetting to destroy PDF parser workers** | Call `await parser.destroy()` inside a `finally` block so resources never leak across uploads. |

---

## 4. High-Probability Interviewer Q&As

1. **Why use `HttpOnly` cookies instead of `localStorage` for JWTs?**
   - JavaScript cannot access `HttpOnly` cookies, neutralizing token theft via XSS. Pairing with `SameSite=Lax` and strict CORS protects against CSRF while keeping browser requests simple (`credentials: "include"`).
2. **Why keep `COOKIE_DOMAIN` empty in development?**
   - Browsers reject cookies whose `Domain` attribute does not match `localhost` properly. Converting `""` to `undefined` ensures `res.cookie()` omits `Domain` locally while allowing `.yourdomain.com` in production.
3. **Why use `pdf-parse` + `mammoth` on the backend instead of sending raw filenames to Gemini?**
   - Real resume evaluation requires actual document text. Extracting and normalizing text server-side produces grounded skill-gap classifications rather than guessing from filenames.
4. **How did you handle `AI_API_KEY` cleanly for both live runs and automated tests?**
   - `analysisEvaluator.ts` calls Gemini whenever `env.AI_API_KEY` is set and falls back deterministically when blank; tests explicitly clear/mock `AI_API_KEY` so CI never burns quota or requires internet access.
