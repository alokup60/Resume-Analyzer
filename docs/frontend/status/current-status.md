# Frontend Current Status

**Last documented checkpoint:** Production MVP live on **$0/month free-tier stack** (`Cloudflare Pages` + `Render` + `MongoDB Atlas` + `Cloudflare R2` + `Turnstile` + `Google Gemini` + `Resend`). Active enhancements are developed on `dev` and merged to `master` to deploy.

## Implemented and verified

- **Workspace & Tooling:** pnpm monorepo (`@resume-analyzer/frontend`, `@resume-analyzer/backend`), Prettier, strict ESLint (`eslint . --max-warnings 0` + custom `no-unsafe-brand-colors` rule), TypeScript (`tsc -b`), Vitest + React Testing Library, and Playwright + `@axe-core/playwright`.
- **Design System & Style Architecture:**
  - `frontend/src/styles/tokens.css` (radii, shadows, transitions)
  - `frontend/src/styles/theme.css` (Blue + Mint + semantic light/dark status tokens)
  - `frontend/src/styles/typography.css` (`.type-hero` through `.type-micro` scale)
  - `frontend/src/styles/components.css` (`.ui-card`, `.ui-focus-ring`, `.ui-input-surface`)
  - Documented in `docs/frontend/design-system/rulebook.md`.
- **Reusable Primitives & Accessibility:**
  - `components/ui/`: `Button`, `Badge`, `Card`, `Alert`, `Modal` (Tab focus trap + focus restore + `Escape`), `CommandPalette` (`Ctrl+K` / `Cmd+K`).
  - `components/forms/`: `Input`, custom theme-aware `Select` (`variant="default | pill"`, `size="xs | sm | md"`, closes on `scroll` / `resize` / `blur` / `Escape` / outside click).
  - Skip-to-content link, `useTheme` (`Light` / `Dark` / `System` persisted across refresh), and `prefers-reduced-motion`-safe **GSAP + ScrollTrigger** reveals (`useGsapReveal.ts`).
- **Public & Legal Pages:** Landing (`/`), About (`/about`), Contact (`/contact`), Support (`/support`), Privacy Policy (`/privacy`), Terms of Use (`/terms`), 404 Not Found, and `PageLoader`.
- **Auth & Security:** `HttpOnly` `auth_token` + path-scoped `refresh_token` rotation (`SameSite=None; Secure` in production), Google OAuth, Cloudflare Turnstile (`siteverify`), IP rate limiting (`429`), and account lockout (`423`).
- **Resumes, AI Analysis & Roadmaps:**
  - Cloudflare R2 object storage with 5-minute pre-signed preview/download URLs and cascading delete.
  - `pdf-parse` + `mammoth` text extraction and Google Gemini (`gemini-3.5-flash-lite`) structured evaluation.
  - **12 target job profiles** in `backend/src/modules/target-roles/` with curated official **Docs**, **YouTube channels**, and **roadmap.sh** links rendered dynamically in `LearningRoadmapTab` and `RoleResourcesCard`.
- **Account Management:** Live `ProfilePage` (`GET/PATCH /api/v1/users/me`) and `SettingsPage` (password change, appearance, notifications, single confirmed Delete Account flow).

## Deferred / future enhancements

- Custom domain (`app.` / `api.`) to move off cross-site `SameSite=None` cookies and verify custom Resend sender.
- Redis-backed rate limiting and async background job queue (`jobs/resume/`, `jobs/analysis/`) when scaling beyond a single instance.
- Route-level code splitting (`React.lazy`) to shrink the main JS chunk below 500 kB.
- Docker and WSL setup (deferred by explicit project decision).
