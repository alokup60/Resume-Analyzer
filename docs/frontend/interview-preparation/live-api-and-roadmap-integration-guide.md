# Full-Stack API Integration & Roadmap Persistence — Interview Deep-Dive Guide

> **Interview Goal:** Explain how we built the Express backend domain modules (`requireAuth`, `target-roles`, `resumes`, `analyses`, `roadmaps`) behind clean adapter boundaries and connected live cookie-authenticated data across `DashboardPage`, `NewAnalysisPage`, `AnalysisHistoryPage`, `AnalysisOverviewPage`, and `RoadmapDetailPage`.

---

## 1. File Inventory & End-to-End Architecture

### Backend (`backend/src/`)
1. `middleware/requireAuth.ts` — verifies HttpOnly `auth_token` cookie and binds `res.locals.auth` (`userId`, `email`).
2. `shared/errors/AppError.ts` — centralized `AppError` + `sendErrorResponse(res, err)`.
3. `modules/target-roles/` — controlled role catalog (`GET /api/v1/target-roles?q=...`).
4. `modules/resumes/` + `integrations/storage/storageAdapter.ts` — owned resume CRUD (`/api/v1/resumes`) enforcing extension + magic-byte headers (`%PDF-`, ZIP `PK`, OLE `D0 CF 11 E0`).
5. `modules/analyses/` + `integrations/ai/analysisEvaluator.ts` — immutable historical snapshots (`/api/v1/analyses`), approved 4-bucket skill categorization (`Matched`, `Partially Matched`, `Missing Evidence`, `Unclear Evidence`), and dashboard counts.
6. `modules/roadmaps/` — active roadmap persistence (`/api/v1/roadmaps/active`, `PATCH /:id/topics/:topicId`, `PATCH /:id`) keeping `baselineTopics` separate from user progress edits.

### Frontend (`frontend/src/`)
1. `services/api/apiClient.ts` — single `apiRequest<T>` fetch wrapper (`credentials: "include"`, `ApiError`).
2. Feature API modules: `targetRolesApi.ts`, `resumesApi.ts`, `analysesApi.ts`, `roadmapsApi.ts`, plus live `submitAnalysisDraft` in `analysisWorkflow.ts`.
3. Connected UIs: `App.tsx`, `DashboardPage.tsx`, `NewAnalysisPage.tsx`, `AnalysisHistoryPage.tsx`, `AnalysisOverviewPage.tsx`, `SkillsGapTab.tsx`, and interactive `RoadmapDetailPage.tsx`.
4. Tests: Backend `targetRoles.test.ts`, `analysesAndResumes.test.ts`, `roadmaps.test.ts` (`5` files / `12` tests); Frontend `RoadmapDetailPage.test.tsx`, `App.test.tsx` (`13` files / `27` tests).

---

## 2. 60-Second Elevator Pitch

> "Rather than connecting React pages directly to hardcoded mocks or external vendor SDKs, I built four clean Express domain modules—`target-roles`, `resumes`, `analyses`, and `roadmaps`—all protected by a single `requireAuth` HttpOnly JWT middleware and isolated behind `integrations/storage/` and `integrations/ai/` adapters. On the backend, every database query scopes by `userId` (`findByIdForUser`) to block IDOR bugs, uploaded files undergo magic-byte header verification, analyses save immutable snapshots using our four approved evidence buckets, and roadmaps store `baselineTopics` separately so users can reset progress safely. On the frontend, one `apiRequest` client handles cookie credentials and error normalization, wiring live state into Dashboard, New Analysis, History, and the interactive Roadmap page while preserving loading skeletons and recoverable retry banners."

---

## 3. Key Architectural Decisions & Trade-Offs

### Decision 1: Adapter Boundaries (`integrations/storage/` & `integrations/ai/`)
- **What we did:** Separated object-key generation (`storageAdapter.ts`) and resume evaluation (`analysisEvaluator.ts`) from Express controllers and Mongoose models.
- **Why:** Allows swapping in AWS S3/Cloudflare R2 presigned URLs or live Gemini/OpenAI prompts later without rewriting `resumes.service.ts` or `analyses.service.ts`.

### Decision 2: Immutable Historical Snapshots for `analyses` vs Separate `baselineTopics` for `roadmaps`
- **What we did:** `AnalysisModel` freezes `targetRole`, `score`, `skills`, `summary`, `strengths`, and `improvements` at creation time, whereas `RoadmapModel` stores both `baselineTopics` and mutable `topics`.
- **Why:** An audit/analysis from last month must never silently shift when role benchmarks evolve; conversely, a learning plan is user-managed and needs a safe **"Reset baseline"** option.

### Decision 3: Single `apiRequest` Helper + Shared `sendErrorResponse`
- **What we did:** Consolidated fetch cookie defaults (`credentials: "include"`) and error normalization into `services/api/apiClient.ts`, and backend HTTP error mapping into `shared/errors/AppError.ts`.
- **Why:** Prevents forgotten `credentials: "include"` bugs on one endpoint and eliminates repeated `try/catch` boilerplate across controllers.

---

## 4. Real Bugs Solved & Common Developer Pitfalls (Resolution Checklist)

### Part A — Actual Bugs Caught & Fixed in This Build

| # | Bug / Symptom | Root Cause | Exact Fix Implemented | How We Verified |
|---|---|---|---|---|
| 1 | **ESLint `react-hooks/set-state-in-effect`** in `App.tsx` | Calling `loadWorkspaceData()` directly inside `useEffect` invoked synchronous `setState` before async fetches settled, and re-ran on every workspace view switch. | Tracked `isInWorkspace = isWorkspaceView(view)`, ran `Promise.all` inside `useEffect` with cleanup `cancelled` flag and async `.then/.catch/.finally` state updates. | `eslint . --max-warnings 0` (`0` errors, `0` warnings). |
| 2 | **TypeScript `TS2322` property mismatch** on `RoadmapSummary` | Mapped backend `nextTopicTitle` to `nextTopicTitle` in `App.tsx`, while `RoadmapSummary` expects `nextTopic`. | Updated `App.tsx` mapping to `nextTopic: liveRoadmap.nextTopicTitle`. | `tsc -b --pretty false` passing cleanly. |
| 3 | **Spoofed PDF file risk** if trusting `.pdf` extension alone | A `.txt` or `.exe` renamed to `resume.pdf` passes filename extension checks. | Added `verifyMagicHeader()` in `resumes.service.ts` checking `%PDF-`, ZIP `PK\x03\x04`, and OLE `D0 CF 11 E0` bytes before persistence. | `analysesAndResumes.test.ts` (`400` on fake PDF). |
| 4 | **Backend `prettier --check .` CRLF mismatch** | Pre-existing untouched backend files used CRLF while newly generated files used LF. | Verified Prettier on every new/modified slice file and ran full `lint`, `typecheck`, `typecheck:tests`, `vitest`, and `build`. | `5` backend test files (`12` tests) & `13` frontend files (`27` tests) passing. |

---

### Part B — Common Real-World Developer Pitfalls & Generic Resolution Patterns

| # | Common Developer Bug | Why It Happens in Full-Stack Apps | Generic Production-Grade Resolution |
|---|---|---|---|
| 1 | **Cross-tenant IDOR (`GET/DELETE /analyses/:id`)** | Querying `Model.findById(req.params.id)` without filtering by the authenticated `req.userId`. | Always query `Model.findOne({ _id: id, userId })` at the repository boundary and return `404` when null. |
| 2 | **HttpOnly auth cookies silently dropped by browser** | Calling `fetch` without `credentials: "include"` or mismatched CORS `origin`/`credentials: true` headers. | Centralize `credentials: "include"` in `apiClient.ts`, proxy `/api` via Vite in dev, and set exact `CLIENT_ORIGIN` in Express CORS. |
| 3 | **Stale async fetches overwriting newer state on fast navigation** | Navigating quickly triggers overlapping `useEffect` requests whose responses resolve out of order. | Maintain a `let cancelled = false` cleanup flag (or `AbortController`) inside every data-fetching `useEffect`. |
| 4 | **Loading state stuck or flickering on error** | Setting `loading = false` only in the `try` block leaves spinners spinning forever on `500`/network timeouts. | Always reset loading flags in `finally` and render an explicit Retry action in `error` state. |
| 5 | **Mutating arrays inside `resumes` / `roadmaps` baseline** | Shallow-copying nested arrays lets edits mutate `baselineTopics` by reference in JS. | Deep-clone nested topic/resource arrays (`cloneTopics`) when initializing or resetting from baseline. |

---

## 5. High-Probability Interviewer Q&As

1. **How do you prevent one user from viewing or deleting another user's resume, analysis, or roadmap?**
   - Every repository lookup enforces ownership at query time (`findOne({ _id: id, userId })`) using the `userId` extracted strictly from the verified HttpOnly JWT cookie inside `requireAuth`, never from `req.body` or query params.

2. **Why did ESLint flag `react-hooks/set-state-in-effect` when you called your loader function inside `useEffect`, and how did you fix it?**
   - React 19's ESLint rules catch synchronous `setState` inside an effect body because it causes extra cascading renders. Moving the `Promise.all` fetch inside the effect (updating state inside async `.then`/`.catch`/`.finally` callbacks with a `cancelled` cleanup guard) and tying it to `isInWorkspace` instead of every sub-route eliminated both the lint error and redundant re-fetches.

3. **How does `DashboardPage` keep working seamlessly in both unit tests and live authenticated mode?**
   - Presentational defaults (`SUMMARY_METRICS`, `RECENT_ANALYSES`, `ROADMAP_SUMMARY`) let isolated tests mount `<DashboardPage />` without backend stubs, while `App.tsx` passes live API data, `isLoading`, `error`, and `onRetry` whenever an authenticated session is active.

4. **Why verify magic bytes on the backend if `resumeValidation.ts` already checks extensions on the frontend?**
   - Client checks only prevent honest user mistakes; malicious uploads can rename executables or spoof `Content-Type`. Checking actual header bytes (`%PDF-`, `PK`, OLE) ensures structural validity at the API trust boundary.

---

## 6. Quick Decision Cheat Sheet

| Concern | Choice Made | Alternative Rejected | Revisit Trigger |
|---|---|---|---|
| **HTTP client** | Shared `apiRequest` (`credentials: "include"`) | Per-file raw `fetch` calls | Adopt React Query / RTK Query if caching & background polling grow |
| **Auth enforcement** | Express `requireAuth` middleware + repo `userId` scope | Route-by-route JWT parsing | Add RBAC roles if admin catalog editing is introduced |
| **Roadmap edits** | Separate `baselineTopics` & `topics` | Single overwriteable topic array | Track versioned edit history if multi-roadmap comparison ships |
| **AI/Storage** | Clean adapter modules (`integrations/`) | Vendor SDKs inside services | Wire live Gemini/S3 adapters directly inside `integrations/` |
