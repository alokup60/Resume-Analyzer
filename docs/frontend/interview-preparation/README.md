# Frontend Interview Preparation

Technical walkthroughs, architectural trade-offs, and interviewer Q&A guides for implemented frontend features.

## Guides

- [Landing page implementation & interview guide](landing-page-interview-guide.md) — covers the public landing page, layout shell, `useTheme` hook (`localStorage` vs Redux), Blue + Mint + semantic status tokens, custom ESLint guardrail, SEO, and Vitest + Playwright/axe testing.
- [Landing page interview Q&A (PDF, Sections 2–5)](landing-page-interview-qa.pdf) — printable PDF containing only the 30-second summary, Q&As, trade-off cheat sheet, and follow-up questions.
- [Auth system deep-dive guide](auth-system-deep-dive.md) ([PDF](pdf/auth-system-deep-dive.pdf)) — covers modal/session auth architecture, verification, password reset, Google OAuth, and backend integration patterns.
- [Auth & protected routes Q&A](auth-and-protected-routes-qa.md) ([PDF](pdf/auth-and-protected-routes-qa.pdf)) — focused Q&A reference on authentication state and route protection.
- [Workspace shell, dashboard & protected routes guide](workspace-and-dashboard-interview-guide.md) ([PDF](pdf/workspace-and-dashboard-interview-guide.pdf)) — covers the layout-first workflow (`WorkspaceLayout`, `Breadcrumb`, `WorkspaceSectionPlaceholder`), `DashboardPage`, adaptive single breadcrumbs, dev-only `ProtectedRoute` bypass, actual session bug fixes (`z-40`, WCAG `label-content-name-mismatch`), and common real-world developer bug resolution patterns.
- [New analysis three-step workflow guide](new-analysis-interview-guide.md) ([PDF](pdf/new-analysis-interview-guide.pdf)) — covers `resumeValidation.ts`, the `analysisWorkflow.ts` service contract, `NewAnalysisPage` finite UI state machine (`setup` → `review` → `processing` → `error` / `result`), `AnalysisOverviewPage` handoff, and file-upload edge cases.
- [Full-stack API integration & roadmap persistence guide](live-api-and-roadmap-integration-guide.md) ([PDF](pdf/live-api-and-roadmap-integration-guide.pdf)) — covers `requireAuth`, magic-byte file verification, `analyses`/`target-roles`/`roadmaps` APIs, `apiClient.ts`, live `DashboardPage`/`AnalysisHistoryPage`/`RoadmapDetailPage` hydration, React 19 `set-state-in-effect` fixes, and common full-stack bugs.
- [JWT config, Gemini AI & resume text extraction guide](jwt-gemini-and-extraction-guide.md) ([PDF](pdf/jwt-gemini-and-extraction-guide.pdf)) — covers `JWT_ACCESS_SECRET`, `COOKIE_DOMAIN` (`getCookieOptions`), Google Gemini (`gemini-3.5-flash-lite` + Zod validation), Cloudflare R2 adapter fallback, `pdf-parse`/`mammoth` extraction, and `15mb` payload/404 fixes.
- [Cloudflare R2 storage migration guide](cloudflare-r2-storage-guide.md) ([PDF](pdf/cloudflare-r2-storage-guide.pdf)) — covers AWS S3 vs Cloudflare R2 trade-offs, `R2_ACCESS_KEY_ID` / `R2_SECRET_ACCESS_KEY`, `STORAGE_ENDPOINT` + `region: "auto"`, bucket `403 AccessDenied` troubleshooting, and offline test isolation.
- [Users, profile & settings guide](users-profile-and-settings-guide.md) ([PDF](pdf/users-profile-and-settings-guide.pdf)) — covers `/api/v1/users/me`, Argon2id password change, cascading R2 + MongoDB account deletion, and live `ProfilePage`/`SettingsPage` wiring.
- [Bot protection, rate limiting & Cloudflare Turnstile guide](bot-protection-and-turnstile-guide.md) ([PDF](pdf/bot-protection-and-turnstile-guide.pdf)) — covers defense-in-depth (`Argon2id`, `423` lockout, `429` rate limit, Turnstile `siteverify`), alternatives comparison (reCAPTCHA v2/v3, hCaptcha, Redis), and the React inline-callback re-render loop fix.
- [Refresh-token rotation guide](refresh-token-rotation-guide.md) ([PDF](pdf/refresh-token-rotation-guide.pdf)) — covers `RefreshSessionModel` (SHA-256 hashes + TTL), `path`-scoped `HttpOnly` cookies, alternatives comparison, Google OAuth fix, and interview Q&As.
- [Deployment & free-tier cloud architecture guide](deployment-and-stack-guide.md) ([PDF](pdf/deployment-and-stack-guide.pdf)) — covers Cloudflare Pages vs Vercel, Render vs Railway/EC2, the $0/month full-stack setup, production cookie/CORS checklist, and interview Q&As.

---

## Creating New Interview Guides (Recommended Template & Prompt)

Whenever a new feature is completed (for example, Auth, Resume Upload, Skill-Gap Analysis, or Roadmaps), create a guide in this folder covering:

1. **File Inventory**: Exact files created/modified and their responsibilities.
2. **30-Second Pitch**: A concise summary suitable for starting an interview walkthrough.
3. **Architecture & Trade-Offs ("Why not X? / When would you switch?")**:
   - Explain why the chosen pattern fits our existing `docs/` rules (such as [redux-toolkit.md](../state-management/redux-toolkit.md) and [feature-first-architecture.md](../architecture/feature-first-architecture.md)).
   - List alternatives considered and the exact trigger that would justify migrating later.
4. **Hooks, State & Side Effects**: Explain local state vs shared state vs custom hooks, cleanup, and edge-case guards.
5. **Real Bugs Solved & Common Developer Pitfalls**: Separate clearly into:
   - *(a) Solved in this build*: actual issues caught during linting, typechecking, unit tests, visual review, or Playwright/axe runs, with root cause and exact fix.
   - *(b) Common developer pitfalls & generic resolution patterns*: realistic mistakes and edge cases developers commonly encounter on that feature type, plus standard resolution patterns for interview readiness.
6. **Known Limitations & Next Steps**: Honest gaps and how you would evolve the implementation in production.
7. **Quick Decision Cheat-Sheet + Follow-Up Questions**: A scannable table and 3–5 likely interviewer follow-ups.

### Reusable Prompt for Future Features

```text
Document everything we implemented for <feature name> in docs/frontend/interview-preparation/<feature>-interview-guide.md from an interviewer's perspective.

Include:
1. File inventory of what was built and how it aligns with our existing docs/ architecture, state-management (Redux vs local/hook state), and design-system rules.
2. A 30-second interview summary.
3. Technical Q&As explaining the "why" behind each choice (hooks, custom hooks, state boundaries, API/validation, accessibility, testing), alternatives considered, trade-offs, and when we would switch approaches.
4. Real bugs solved in this build AND a separate list of common real-world developer bugs & generic resolution patterns for this feature area (never misrepresenting generic patterns as session fixes).
5. Known limitations, follow-up questions interviewers commonly ask, and a quick decision cheat-sheet table.
```
