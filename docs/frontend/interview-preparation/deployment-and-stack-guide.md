# Deployment & Free-Tier Cloud Architecture — Interview Deep-Dive Guide

> **Interview Goal:** Walk through the **actual live deployment** of Resume Analyzer on a **$0/month free-tier stack** (**Cloudflare Pages + Render + MongoDB Atlas + Cloudflare R2 + Turnstile + Gemini AI + Resend**), explain why Cloudflare Pages was chosen over Vercel, detail every configuration added across services, and walk through the **real production bugs caught and fixed live**.

---

## 0. Live Production URLs

- **Frontend (Cloudflare Pages):** `https://resume-analyzer-6sm.pages.dev`
- **Backend API (Render Web Service):** `https://resume-analyzer-g5d8.onrender.com`
- **Health Check Endpoint:** `https://resume-analyzer-g5d8.onrender.com/api/v1/health`

---

## 1. Selected Production Tech Stack ($0/month)

| Layer | Chosen Service | Free Tier Benefit | Key Trade-Off |
|---|---|---|---|
| **Frontend (React + Vite SPA)** | **Cloudflare Pages** | Unlimited bandwidth, commercial use allowed, global CDN | Static hosting only |
| **Backend (Node + Express API)** | **Render** | Free Web Service from GitHub, zero Docker required | Spins down after 15 min idle (~30–50s cold start) |
| **Database** | **MongoDB Atlas (M0)** | Free managed replica set, automatic TLS | 512 MB storage limit |
| **Object Storage** | **Cloudflare R2** | 10 GB/month free, **$0 egress fees** | S3-compatible (needs `endpoint` + `region: "auto"`) |
| **Bot Protection** | **Cloudflare Turnstile** | Free, privacy-first, minimal CAPTCHA friction | Requires server-side `siteverify` |
| **AI Evaluation** | **Google Gemini (`gemini-3.5-flash-lite`)** | Free tier REST API | Rate limits / schema validation needed |
| **Transactional Email** | **Resend** | Free developer tier | Domain verification for custom sender |

---

## 2. Why Cloudflare Pages Over Vercel?

1. **Unlimited free bandwidth:** Vercel Hobby caps bandwidth at `100 GB/month`; Cloudflare Pages has no static bandwidth cap.
2. **Commercial use allowed on free tier:** Vercel Hobby is non-commercial only ($20/mo Pro if monetized). Cloudflare Pages permits commercial projects free.
3. **Unified Cloudflare ecosystem:** Keeps **Pages + R2 + Turnstile + DNS/SSL** inside a single dashboard and account — lower operational overhead.
4. **Built-in edge CDN & DDoS protection:** Every Pages deploy sits automatically on Cloudflare's global edge network.

*Honest trade-off:* **Vercel** wins if a project uses **Next.js** with deep SSR/ISR features. For a **React + Vite SPA** with a separate Express API, **Cloudflare Pages** provides better free-tier value and simpler consolidation.

---

## 3. Why Render Over Railway / AWS EC2?

- **Render** deploys our TypeScript Express backend directly from GitHub (`pnpm --filter @resume-analyzer/backend build` → `node backend/dist/server.js`) with **no credit card** and **no Docker/VM maintenance**.
- **Railway** stays warmer with better latency, which is a clean paid upgrade path (~$5/mo) once traffic or interview demos justify always-on compute.
- **AWS EC2** gives full control but adds manual OS patching, Nginx, SSL renewal, and higher risk of surprise billing for an MVP.

---

## 4. Exact Step-by-Step Deployment Configuration

### 4.1 Render (Backend Web Service)
- **Compute:** `$0 / month` (Free — changed from Render's default `$7 / month`)
- **Root Directory:** *(blank)* (monorepo root so pnpm workspace dependencies resolve)
- **Build Command:** `pnpm install && pnpm --filter @resume-analyzer/backend build`
- **Start Command:** `node backend/dist/server.js`
- **Key Environment Variables:**
  - `NODE_ENV=production`, `HOST=0.0.0.0`, `PORT=5000`
  - `CLIENT_ORIGIN=https://resume-analyzer-6sm.pages.dev` *(no trailing slash)*
  - `COOKIE_DOMAIN=` *(left blank while on separate `*.onrender.com` / `*.pages.dev` domains)*
  - `MONGODB_URI`, `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`
  - `GOOGLE_CLIENT_ID`, `RESEND_API_KEY`, `AI_API_KEY`, `AI_MODEL=gemini-3.5-flash-lite`
  - `STORAGE_PROVIDER=r2`, `STORAGE_BUCKET`, `STORAGE_ENDPOINT`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`
  - `TURNSTILE_SECRET_KEY`

### 4.2 MongoDB Atlas (Database Network Access)
- Under **Network Access → IP Access List → + Add IP Address**, added **`0.0.0.0/0` (Allow Access from Anywhere)** because Render's free tier uses dynamic outbound IP addresses.

### 4.3 Cloudflare Pages (Frontend SPA)
- Used the **Pages** workflow (*"Continue to Pages"*) instead of **Workers** (no `wrangler` config required for a static Vite SPA).
- **Framework preset:** `React (Vite)`
- **Build command:** `pnpm install && pnpm --filter @resume-analyzer/frontend build`
- **Build output directory:** `frontend/dist`
- **Environment Variables (Production, baked in at build time):**
  - `VITE_API_BASE_URL=https://resume-analyzer-g5d8.onrender.com` *(no trailing slash)*
  - `VITE_BYPASS_AUTH=false`
  - `VITE_GOOGLE_CLIENT_ID`
  - `VITE_TURNSTILE_SITE_KEY`

### 4.4 Cross-Service Allowlist Updates
1. **Render:** Set `CLIENT_ORIGIN` to `https://resume-analyzer-6sm.pages.dev` (auto-redeploy for CORS).
2. **Cloudflare Turnstile:** Added `resume-analyzer-6sm.pages.dev` under **Hostname Management** (no `https://`).
3. **Google Cloud Console (OAuth 2.0 Client ID):** Added `https://resume-analyzer-6sm.pages.dev` to **Authorized JavaScript origins**.

---

## 5. Bugs Caught & Fixed vs. Common Developer Pitfalls

### Part A — Actual Bugs Caught & Fixed During This Live Deployment

1. **Google Sign-In returned `405 Method Not Allowed` on `api/v1/auth/google`**
   - **Root cause:** `frontend/src/features/auth/authApi.ts` used a hardcoded relative path (`fetch('/api/v1/auth' + path)`) instead of prepending `VITE_API_BASE_URL`. It worked locally because Vite's dev proxy forwarded `/api` to `localhost:5000`, but on Cloudflare Pages the `POST` hit the static host and returned `405`.
   - **Fix:** Added `const API_BASE = (import.meta.env.VITE_API_BASE_URL ?? "").trim().replace(/\/$/, "");` in `authApi.ts` so every auth request targets `${API_BASE}/api/v1/auth${path}` — matching `apiClient.ts`.
2. **Cross-site `HttpOnly` cookies blocked between `*.pages.dev` and `*.onrender.com`**
   - **Root cause:** `getCookieOptions()` in `backend/src/modules/auth/auth.controller.ts` hardcoded `sameSite: "lax"`. Because Cloudflare Pages and Render are on different eTLD+1 domains, browsers block `Set-Cookie` and credentialed requests unless `SameSite=None; Secure` is set.
   - **Fix:** Updated `getCookieOptions()` to set `sameSite: isProd ? "none" : "lax"` and `secure: isProd` when `env.NODE_ENV === "production"`.
3. **Cloudflare defaulted to the Workers flow (`npx wrangler deploy`)**
   - **Root cause:** Cloudflare's new dashboard routes **Create an application** into Workers by default, which expects a `wrangler` configuration rather than a static Vite build.
   - **Fix:** Switched via **"Need to use the legacy Pages workflow? Continue to Pages"**, selected **React (Vite)**, and overrode the monorepo build command and `frontend/dist` output directory.
4. **Render defaulted to paid `$7 / month` compute & root `/` showed `Route not found`**
   - **Fix:** Switched compute to **`$0 / month` (Free)** before deploying, and verified backend health using `/api/v1/health` instead of `/`.

### Part B — Common Developer Deployment Pitfalls & Generic Resolution Checklist

- **Forgetting `VITE_*` variables are build-time only:** Changing `VITE_API_BASE_URL` in Cloudflare Pages does nothing until a new build/deploy runs. Always trigger a redeploy after updating frontend env vars.
- **Trailing slash mismatches in CORS (`CLIENT_ORIGIN`):** `https://app.example.com/` ≠ `https://app.example.com` in browser `Origin` headers. Never include trailing slashes.
- **MongoDB Atlas IP blocking in serverless/dynamic-IP hosting:** Connection timeouts on first deploy are usually missing `0.0.0.0/0` (or VPC peering on paid tiers) in **IP Access List**.
- **Cookie `Domain` misconfiguration on `localhost` or free subdomains:** Leave `COOKIE_DOMAIN` blank on `localhost` and cross-domain PaaS URLs; only set `.yourdomain.com` when both apps share a custom root domain.
- **Using in-memory rate limiters at scale:** Works for single-instance free tiers, but resets on cold starts and does not share counters across multiple containers — move to Redis in production.

---

## 6. High-Probability Interviewer Q&As

1. **Why did your auth endpoint return `405` in production when it worked locally?**
   - Locally, Vite's dev proxy forwarded relative `/api/v1/auth/*` calls to Express on port `5000`. In production, Cloudflare Pages only serves static assets, so `POST /api/v1/auth/google` hit the CDN and failed with `405`. We fixed `authApi.ts` to read `VITE_API_BASE_URL` just like `apiClient.ts`.
2. **How did you make `HttpOnly` JWT cookies work across two different hosting providers?**
   - Set `sameSite: "none"` and `secure: true` in production (`auth.controller.ts`), enabled CORS with `credentials: true` for the exact `CLIENT_ORIGIN`, and kept `COOKIE_DOMAIN` blank until moving to a shared custom domain.
3. **Why did you choose Cloudflare Pages instead of Vercel for your frontend?**
   - Unlimited free bandwidth, commercial use allowed on the free plan, and consolidation with R2 storage and Turnstile bot protection under a single Cloudflare dashboard.
4. **What is the main limitation of Render's free tier, and how would you solve it?**
   - Free web services sleep after 15 minutes idle (~30–50s cold start). For real traffic, upgrade to an always-on instance (Render Starter or Railway) and replace the in-memory rate limiter with **Redis**.
5. **How does your architecture avoid vendor lock-in?**
   - Every external dependency is isolated behind an internal adapter: `storageAdapter.ts` (S3-compatible protocol), `analysisEvaluator.ts` (AI REST interface), `turnstile.ts` (bot verification), and `apiClient.ts` (frontend HTTP boundary).
