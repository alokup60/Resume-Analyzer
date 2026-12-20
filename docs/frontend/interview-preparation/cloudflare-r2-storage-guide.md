# Cloudflare R2 Object Storage Migration — Interview Deep-Dive Guide

> **Interview Goal:** Explain why Resume Analyzer switched from AWS S3 to Cloudflare R2 (while keeping `@aws-sdk/client-s3`), how the storage adapter cleanly isolates provider changes, and the real bugs resolved during setup.

---

## 1. File Inventory

- **`backend/src/config/env.ts`** — `STORAGE_PROVIDER` (`"local" | "r2"`), `STORAGE_BUCKET`, `STORAGE_ENDPOINT`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, with Zod `.superRefine` checks requiring bucket and endpoint when `r2` is enabled.
- **`backend/src/integrations/storage/storageAdapter.ts`** — Lazy `S3Client({ region: "auto", endpoint: env.STORAGE_ENDPOINT })` supporting `PutObjectCommand` / `DeleteObjectCommand` and `"local"` metadata fallback.
- **`backend/.env.example`** — Updated Cloudflare R2 variable placeholders (`R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `STORAGE_ENDPOINT`, `AWS_REGION=auto`).
- **`backend/tests/integrations.test.ts`** — Tests `"local"` fallback and `"r2"` S3 commands.
- **`backend/tests/analysesAndResumes.test.ts`** — Isolates `env.STORAGE_PROVIDER = "local"` in `beforeEach`/`afterEach` so tests stay offline and deterministic.

---

## 2. Why Cloudflare R2 Instead of AWS S3?

| Factor | Cloudflare R2 | AWS S3 |
|---|---|---|
| **Free tier** | **10 GB/month** ongoing | 5 GB (first 12 months only) |
| **Egress / download fees** | **$0** | Charged per GB |
| **Activation** | Instant | Can take up to 24 hrs for new accounts |
| **API compatibility** | S3-compatible (`endpoint` + `region: "auto"`) | Native AWS S3 |

Because storage is isolated behind `storageAdapter.ts`, switching between AWS S3 and Cloudflare R2 requires zero changes to React components or Express routes.

---

## 3. Real Bugs Solved & Common Developer Pitfalls

### Part A — Actual Bugs Caught & Fixed in This Build

| # | Bug / Symptom | Root Cause | Exact Fix Implemented |
|---|---|---|---|
| 1 | **`InvalidArgument: Credential access key has length 0, should be 32`** | `R2_ACCESS_KEY_ID` / `R2_SECRET_ACCESS_KEY` were not yet populated / named `AWS_*` in `env.ts`. | Renamed env vars to `R2_ACCESS_KEY_ID` and `R2_SECRET_ACCESS_KEY` across `env.ts`, `storageAdapter.ts`, and `.env.example`. |
| 2 | **`AccessDenied` (HTTP `403`) on R2 `PutObject`** | Bucket name in Cloudflare was `resume-analyzer-upload` (singular), while `backend/.env` had `resume-analyzer-uploads` (plural). | Fixed `STORAGE_BUCKET=resume-analyzer-upload`; verified `R2_UPLOAD_OK` and `R2_DELETE_OK`. |
| 3 | **Offline test failed after enabling `STORAGE_PROVIDER=r2`** | `analysesAndResumes.test.ts` attempted real R2 requests inside the offline sandbox. | Reset `env.STORAGE_PROVIDER = "local"` in `beforeEach` and restored in `afterEach`. |

### Part B — Common Developer Pitfalls & Generic Resolution Checklist

| # | Common Pitfall | Generic Resolution |
|---|---|---|
| 1 | **Including bucket name in `STORAGE_ENDPOINT`** | Use only `https://<ACCOUNT_ID>.r2.cloudflarestorage.com`; the SDK appends the bucket name automatically. |
| 2 | **Using `Object Read only` token for uploads** | Create an **Account API token** with **Object Read & Write** scoped to your target bucket. |
| 3 | **Forgetting `region: "auto"` for R2** | Always configure `region: "auto"` in `S3Client` when targeting Cloudflare R2. |
| 4 | **Swallowing provider errors silently** | Log safe error codes (`name`, `Code`, HTTP status — never secret keys) during diagnostics and return normalized `502` responses to clients. |

---

## 4. High-Probability Interviewer Q&As

1. **Why use `@aws-sdk/client-s3` with Cloudflare R2?**
   - R2 implements the S3 API, so using the standard AWS SDK v3 with a custom `endpoint` and `region: "auto"` avoids vendor lock-in and keeps future migrations trivial.
2. **How did you isolate R2 from automated tests?**
   - `integrations.test.ts` mocks `S3Client.prototype.send` to verify `PutObjectCommand` / `DeleteObjectCommand`, and `analysesAndResumes.test.ts` forces `env.STORAGE_PROVIDER = "local"` in `beforeEach` so CI never requires live cloud credentials.
3. **Why choose Account API Tokens over User API Tokens in Cloudflare?**
   - Account API tokens belong to the application/account rather than an individual team member, so production uploads keep working if team access changes.
