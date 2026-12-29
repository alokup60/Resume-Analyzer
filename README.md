# Resume Analyzer

A full-stack AI resume analyzer and learning roadmap platform built with **React + TypeScript**, **Node.js + Express + MongoDB**, **Cloudflare R2**, **Cloudflare Turnstile**, and **Google Gemini**.

## Live Deployment ($0/month Free-Tier Stack)

- **Frontend (Cloudflare Pages):** https://resume-analyzer-6sm.pages.dev
- **Backend API (Render):** https://resume-analyzer-g5d8.onrender.com
- **Health Check:** https://resume-analyzer-g5d8.onrender.com/api/v1/health

## Key Features

- **Authentication & Security:** `HttpOnly` JWT cookies, SHA-256 refresh-token rotation, Google OAuth, Cloudflare Turnstile bot protection, Argon2id password hashing, account lockout (`423`), and IP rate limiting (`429`).
- **Resume Storage & Parsing:** PDF/DOCX uploads stored in **Cloudflare R2** with 5-minute pre-signed preview/download URLs and `pdf-parse` + `mammoth` text extraction.
- **AI Skill-Gap Evaluation:** Google Gemini (`gemini-3.5-flash-lite`) with Zod validation and deterministic fallback.
- **12 Target Job Profiles & Roadmaps:** Dynamic role-based learning roadmaps with curated **official docs**, **YouTube channels**, and **roadmap.sh** links.
- **Design System & Accessibility:** Modular CSS layers (`tokens.css`, `theme.css`, `typography.css`, `components.css`), reusable UI/form primitives, custom `Select` dropdown, `Ctrl+K` Command Palette, `Modal` focus trap, light/dark/system themes, and reduced-motion-safe **GSAP + ScrollTrigger** animations.
- **Public & Account Pages:** Landing, About, Contact, Support, Privacy Policy, Terms of Use, 404, Profile, and Settings (with cascading R2 + MongoDB account deletion).

## Repository Structure

```text
resume-analyzer/
├── frontend/   # React 19 + TypeScript + Vite + Tailwind CSS v4 + GSAP
├── backend/    # Node.js + Express + TypeScript + Mongoose + Gemini + R2
├── docs/       # Design system rulebook, status, and interview prep PDFs
└── README.md
```

## Development Workflow

- Active development happens on the **`dev`** branch (Cloudflare Pages Preview deployments set to `None` to avoid redundant builds).
- Merge **`dev` → `master`** to deploy both Render and Cloudflare Pages in one release.

```powershell
pnpm install
pnpm --filter @resume-analyzer/backend dev
pnpm --filter @resume-analyzer/frontend dev
```

## Important

- Never commit `.env` files, secrets, credentials, uploaded resumes, or private user data.
- Follow [docs/frontend/design-system/rulebook.md](docs/frontend/design-system/rulebook.md) for all UI changes.
- Interview preparation guides & PDFs live in `docs/frontend/interview-preparation/`.
