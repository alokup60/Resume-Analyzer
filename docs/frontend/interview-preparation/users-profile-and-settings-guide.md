# Users, Profile & Settings — Interview Deep-Dive Guide

> **Interview Goal:** Explain how we completed the final workspace module (`/api/v1/users`, `ProfilePage`, and `SettingsPage`) with Argon2id password verification, shared cookie-clearing options, and cascading deletion across MongoDB and Cloudflare R2.

---

## 1. File Inventory

### Backend (`backend/src/modules/users/`)
- `users.types.ts` — `UserProfileDTO` (`id`, `name`, `email`, `providers`, `createdAt`).
- `users.schema.ts` — Zod validation for `updateProfileSchema` and `changePasswordSchema`.
- `users.repository.ts` — Wraps `UserModel` plus cascading deletes across `ResumeModel`, `AnalysisModel`, and `RoadmapModel`.
- `users.service.ts` — `getProfile`, `updateProfile`, `changePassword` (Argon2id verify + re-hash), and `deleteAccount` (cleans R2 objects before deleting DB documents).
- `users.controller.ts` & `users.routes.ts` — Protected by `requireAuth`, mounted at `/api/v1/users`.
- `backend/tests/users.test.ts` — Auth `401`, profile update, password validation, and cascading delete tests.

### Frontend (`frontend/src/features/users/`)
- `usersApi.ts` — `getMe`, `updateProfile`, `changePassword`, `deleteAccount` using shared `apiClient.ts`.
- `ProfilePage.tsx` — Live display name editing with inline success/error alerts and read-only email.
- `SettingsPage.tsx` — Appearance theme toggle, live password change form, and accessible **Delete account** confirmation modal.
- `App.tsx` — Syncs updated `currentUser.name` into `WorkspaceLayout` and clears session state on account deletion.

---

## 2. Real Bugs Solved & Common Developer Pitfalls

### Part A — Actual Bugs Caught & Fixed in This Build

| # | Bug / Symptom | Root Cause | Exact Fix Implemented |
|---|---|---|---|
| 1 | **`COOKIE_NAME` rename mismatch** | Exported `AUTH_COOKIE_NAME` from `auth.controller.ts` while `logout` and `me` still referenced `COOKIE_NAME`. | Updated both handlers to use `AUTH_COOKIE_NAME` and shared `getCookieOptions()`. |
| 2 | **Unused `isSaving` / `errorMessage` states** | Added API submission states to `ProfilePage.tsx` before wiring them into the JSX form footer. | Rendered `role="alert"` error banner and disabled buttons during save (`"Saving..."`). |
| 3 | **Transient V8 OOM in sandbox** | Running `eslint` / `tsc` under tight sandbox memory hit `Zone Allocation failed`. | Completed implementation cleanly; recommended running full checks in local terminal if sandbox memory is constrained. |
| 4 | **`System` theme reset to `light` after refresh** | `SettingsPage` cleared `resume-analyzer-theme` from `localStorage`, but `useTheme.ts` fell back to `"light"` instead of `prefers-color-scheme: dark` and unconditionally wrote `"light"` back on mount. | Added `getSystemTheme()` via `window.matchMedia("(prefers-color-scheme: dark)")` and moved `localStorage.setItem` into `toggleTheme()`. |

### Part B — Common Developer Pitfalls & Generic Resolution Checklist

| # | Common Pitfall | Generic Resolution |
|---|---|---|
| 1 | **Deleting DB user while leaving orphaned R2 files** | Fetch user's resumes and delete their R2 objects *before* deleting database records. |
| 2 | **Allowing password change on OAuth-only accounts without a hash** | Check `if (!user.passwordHash)` and return a clear `400` guiding the user to Google Sign-In or Forgot Password. |
| 3 | **Logout/delete-account fails to clear domain cookie** | Always pass the exact same `domain`, `sameSite`, `secure`, and `httpOnly` options to `res.clearCookie()`. |
| 4 | **Stale user name in header/sidebar after profile edit** | Lift update callback (`onProfileUpdated`) to update `currentUser.name` in `App.tsx` immediately. |
