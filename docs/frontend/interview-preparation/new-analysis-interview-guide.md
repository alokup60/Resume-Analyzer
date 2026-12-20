# New Analysis Workflow — Interview Deep-Dive Guide

> **Interview Goal:** Explain how we refactored `/analyses/new` (`NewAnalysisPage`) from a static input mockup into a validated, accessible, three-step workflow (`setup` → `review` → `processing` → `error` / `result`) with clean feature boundaries (`resumes/resumeValidation.ts` + `analyses/analysisWorkflow.ts`), unit test coverage, and realistic file-upload bug awareness.

---

## 1. File Inventory & Feature Boundaries

1. **`frontend/src/features/resumes/resumeValidation.ts`**
   - Pure client-side resume file validation (`ALLOWED_RESUME_EXTENSIONS`, `MAX_RESUME_SIZE_BYTES = 10 MB`, `validateResumeFile()`, `formatFileSize()`, `getResumeExtensionLabel()`).
   - Separates resume validation concerns into `features/resumes/` rather than embedding regex/size checks directly in JSX event handlers.
2. **`frontend/src/features/analyses/analysisWorkflow.ts`**
   - Defines `AnalysisWorkflowPhase` (`"setup" | "review" | "processing" | "error" | "result"`), `AnalysisDraftInput`, `SavedResumeOption`, `PRESET_TARGET_ROLES`, and `submitAnalysisDraft()` service boundary.
3. **`frontend/src/features/analyses/NewAnalysisPage.tsx`**
   - Orchestrates the 3-step stepper (`Resume` → `Target role` → `Review & start`), upload/saved toggle, drag-and-drop & clearable file preview (`PDF`/`DOC`/`DOCX`), Step 3 explicit confirmation screen, loading status (`role="status"`), recoverable failure retry (`role="alert"`), and handoff to `AnalysisOverviewPage`.
4. **`frontend/src/App.tsx`**
   - Passes `onViewHistory={() => navigate("history")}` to `NewAnalysisPage` so clicking back from analysis results transitions smoothly to `/analyses`.
5. **Automated Unit Tests**
   - `frontend/tests/unit/resumeValidation.test.ts` (2 tests: valid PDF/DOCX formatting + unsupported extension/MIME/empty/oversized rejections).
   - `frontend/tests/unit/NewAnalysisPage.test.tsx` (3 tests: invalid file rejection & clear button, explicit Step 3 confirmation & async processing → `AnalysisOverviewPage`, failure alert & working `Retry analysis`).

---

## 2. 60-Second Elevator Pitch

> "For the `/analyses/new` workflow, I structured the feature as a finite-state pipeline across two feature modules instead of mixing validation, UI state, and API calls in one component. Client-side file checks (extension, MIME check, non-empty, and `<= 10 MB`) live in pure TypeScript inside `resumes/resumeValidation.ts`, while submission and preset/draft contracts live in `analyses/analysisWorkflow.ts`. `NewAnalysisPage` models the lifecycle as a union phase (`setup`, `review`, `processing`, `error`, `result`): the user cannot trigger an analysis until they review their resume, target role, and optional job description on Step 3 and explicitly confirm. If processing fails, the draft state stays intact with a recoverable Retry button; on success, it hands cleanly off to `AnalysisOverviewPage`."

---

## 3. Architectural Decisions & Trade-Offs

### Decision 1: Discriminated Phase Union (`AnalysisWorkflowPhase`) vs Multiple Booleans
- **What we did:** Replaced ad-hoc flags (`isReviewing`, `isLoading`, `hasError`, `isDone`) with one explicit state:
  `type AnalysisWorkflowPhase = "setup" | "review" | "processing" | "error" | "result"`.
- **Why:** Impossible UI states (like showing both `"processing"` spinner and `"review"` buttons at the same time) become unrepresentable at the type level.
- **Trade-off:** Needs explicit transitions (`setup` → `review` → `processing` → `result`/`error`), which is trivial here and scales well into `useReducer` if more intermediate upload stages (e.g., `"uploading_to_s3"`) are added later.

### Decision 2: Pure Validation Utility (`resumeValidation.ts`) Under `features/resumes/`
- **What we did:** Extracted file validation into pure functions returning a discriminated union (`{ valid: true; resume } | { valid: false; error }`).
- **Why:** Easy to unit test in milliseconds without rendering DOM, adheres to our feature-first architecture boundary (`resumes/` owns upload validation, `analyses/` owns workflow), and explicitly reminds reviewers that client checks improve UX while server-side validation remains authoritative.
- **When we extend it:** When adding presigned S3/R2 uploads, `resumes/` can house the `uploadResumeFile(file)` service alongside `resumeValidation.ts`.

### Decision 3: Explicit Step 3 Confirmation + Non-ATS Disclaimer Before Processing
- **What we did:** Clicking `"Continue to review"` opens a confirmation summary (`Review your analysis settings`) with `"Back to edit"` and `"Start analysis"`, plus an explicit warning that scores are estimates—not official ATS rankings.
- **Why:** Directly implements our product contract in `docs/frontend/features/analyses.md`—preventing accidental AI/compute jobs when a user picks the wrong file or role.

### Decision 4: Dependency Injection Prop (`onSubmitAnalysis`) for Service Testing
- **What we did:** `NewAnalysisPage` accepts `onSubmitAnalysis = submitAnalysisDraft`.
- **Why:** Production code uses the real async workflow contract cleanly, while Vitest can pass deferred or rejecting mocks directly (`NewAnalysisPage.test.tsx`) to verify **loading (`role="status"`)**, **recoverable error (`role="alert"`)**, and **retry** deterministically without `setTimeout` flakiness.

---

## 4. Real Bugs Solved & Common Developer Pitfalls (Resolution Checklist)

### Part A — Actual Bugs Caught & Fixed in This Build

| # | Bug / Symptom | Root Cause | Exact Fix Implemented | How We Verified |
|---|---|---|---|---|
| 1 | **Initial state faked a verified resume upload** | `NewAnalysisPage` initialized `selectedFile` with `"Alex_Morgan_Resume.pdf"` (`"Uploaded just now"`), turning Step 1 green before the user selected anything. | Set initial `selectedFile` to `null` so Step 1 starts active and `"Continue to review"` stays disabled until a valid upload or saved resume is picked. | `NewAnalysisPage.test.tsx` (disabled-until-valid assertion). |
| 2 | **Invalid/oversized files passed as `"Verified"`, badge hardcoded `"PDF"`** | Drop/upload handler created a `selectedFile` from `file.name` without checking extension/MIME/size, and preview JSX hardcoded `"PDF"`. | Routed uploads through `validateResumeFile()` with inline `role="alert"` error feedback, `.pdf`/`.doc`/`.docx` + `<= 10 MB` checks, and dynamic `extensionLabel`. | `resumeValidation.test.ts` + `NewAnalysisPage.test.tsx`. |
| 3 | **Re-selecting same filename after removing/fixing fails silently** | Native `<input type="file">` does not fire `onChange` if the same `File` path is picked consecutively unless `.value` is cleared. | Cleared `e.target.value = ""` inside `handleFileChange` and reset `fileInputRef.current.value = ""` inside `handleClearFile`. | Code review + `NewAnalysisPage.test.tsx` upload/remove cycle. |
| 4 | **Vitest `userEvent.upload` skipped invalid `.txt` file** | By default, `@testing-library/user-event` honors `accept=".pdf,.doc,.docx"` and drops invalid files before firing `change`! | Configured `userEvent.setup({ applyAccept: false })` in `NewAnalysisPage.test.tsx` so rejection of `.txt` files via drag/drop or altered dialogs is actually tested. | `NewAnalysisPage.test.tsx` passing 3/3 tests. |
| 5 | **Line-ending Prettier warning on newly written TSX/TS files** | Default Windows tool output wrote LF vs repo `.prettierrc` checks. | Formatted via `prettier --write` and verified `eslint . --max-warnings 0` + `tsc -b`. | `vitest run` (`12` files / `26` tests) & `vite build`. |

---

### Part B — Common Real-World Developer Pitfalls & Generic Resolution Patterns

| # | Common Developer Bug | Why It Happens in Production | Generic Resolution Pattern |
|---|---|---|---|
| 1 | **Trusting client `accept` / `file.type` as security** | Attackers rename `.exe`/`.html` to `.pdf` or forge MIME headers via `curl`/DevTools. | Treat client checks as UX only; enforce magic-byte inspection, size limits, and antivirus/sandbox parsing on the backend. |
| 2 | **Duplicate analysis jobs on double-click** | Double-clicking `"Start analysis"` dispatches two concurrent `POST` requests if button/phase isn't locked synchronously. | Transition to `"processing"` immediately (or disable CTA while pending) and use idempotency keys on the backend API. |
| 3 | **Browser drops MIME type on drag-and-drop** | Some OS/browser combinations set `file.type === ""` on `.docx` drag-and-drop events. | Require matching file extension first, and validate `file.type` strictly *only when non-empty* (`if (file.type && !ALLOWED.has(file.type))`). |
| 4 | **Loss of user inputs after a transient API failure** | Navigating away or clearing form state when a submit fails forces the user to re-upload and re-type job descriptions. | Keep setup state in memory during `"processing"` / `"error"` phases so `"Retry analysis"` and `"Back to review"` preserve every field. |
| 5 | **Memory leaks from `URL.createObjectURL(file)` previews** | Calling `createObjectURL` without `URL.revokeObjectURL` in `useEffect` cleanup retains file blobs in memory across uploads. | Revoke object URLs in `useEffect` cleanup (or avoid generating blob URLs when metadata + name preview suffice). |
| 6 | **Missing `aria-live` / `role="alert"` on async upload errors** | Dynamic red error banners invisible to screen readers leave keyboard/blind users unaware why a file didn't attach. | Render validation errors in a `role="alert"` container and loading states in `role="status"` with `aria-live="polite"`. |

---

## 5. High-Probability Interviewer Q&As (8 Questions)

1. **Why put `resumeValidation.ts` inside `features/resumes/` while `NewAnalysisPage.tsx` lives in `features/analyses/`?**
   - It follows feature-first domain ownership: `resumes/` owns resume format, size limits, and future presigned uploads, while `analyses/` owns the multi-step assessment workflow. Neither module duplicates file validation later when standalone resume management ships.

2. **How do you prevent invalid state combinations across your 3-step analysis flow?**
   - Instead of maintaining 4 booleans (`isReviewing`, `isSubmitting`, `isError`, `isComplete`), `phase` uses a single `AnalysisWorkflowPhase` union (`"setup" | "review" | "processing" | "error" | "result"`). Each render branch is mutually exclusive.

3. **Why reset `e.target.value = ""` after reading a file from `<input type="file">`?**
   - Browsers suppress the `change` event if a user fixes a file (or removes and re-picks the same file path) and picks the identical path again. Clearing `.value` guarantees every user selection triggers validation cleanly.

4. **Why check `if (file.type && !ALLOWED.has(file.type))` instead of strictly requiring `file.type`?**
   - Some operating systems or browser drag-and-drop sources supply an empty string for `file.type` (especially on `.docx`). Requiring a valid extension and validating MIME whenever provided balances UX reliability with mismatch protection.

5. **How did you test rejected file uploads in Vitest if the `<input>` has `accept=".pdf,.doc,.docx"`?**
   - `@testing-library/user-event` respects `accept` by default and silently skips non-matching files. Using `userEvent.setup({ applyAccept: false })` simulates a user bypassing the OS file filter (e.g., drag-and-drop or "All Files (*.*)"), verifying our `validateResumeFile()` alert triggers properly.

6. **How ready is `NewAnalysisPage` for the real backend Express endpoint?**
   - `NewAnalysisPage` submits through `submitAnalysisDraft` in `analysisWorkflow.ts`. Replacing the preview return inside `submitAnalysisDraft` with `fetch("/api/v1/resumes/upload")` + `fetch("/api/v1/analyses")` keeps all component UI, validation, retry logic, and unit tests intact.

7. **What accessibility affordances are built into `NewAnalysisPage`?**
   - Semantic `<nav aria-label="Analysis steps"><ol>`, explicit `<label htmlFor>` bindings on role/custom-role/job-description fields, `aria-label="Upload resume file"`, clear button labels (`Remove <filename>`), `role="alert"` on validation/submission errors, and `role="status"` (`aria-live="polite"`) during processing.

8. **Why show an "estimated assessment, not an official ATS ranking" note on both Step 3 and `AnalysisOverviewPage`?**
   - It matches our documented product boundary (`analyses.md`): transparency builds user trust and ensures candidates treat AI feedback as guidance paired with human review rather than a deterministic recruiter score.

---

## 6. Quick Decision Cheat Sheet

| Concern | Choice Made | Alternative Rejected | Revisit Trigger |
|---|---|---|---|
| **Workflow state** | Single `AnalysisWorkflowPhase` union | Multiple `is*` booleans | Add `useReducer` if chunked upload progress % is added |
| **File validation** | Pure utility in `features/resumes/` | Inline checks inside JSX | Add magic-byte preview or upload chunking helpers there |
| **Submission boundary** | `submitAnalysisDraft` + DI prop | Inline `fetch` inside component | Connect `POST /api/v1/analyses` cleanly inside `analysisWorkflow.ts` |
| **RTL rejection test** | `userEvent.setup({ applyAccept: false })` | Skipping invalid upload UI tests | Always cover invalid drag/drop paths in E2E too |
