# Deployment & Free-Tier Cloud Architecture — Interview Deep-Dive Guide

> **Interview Goal:** Explain why Resume Analyzer runs on a cohesive **$0/month free-tier stack** (**Cloudflare Pages + Render + MongoDB Atlas + Cloudflare R2 + Turnstile + Gemini AI + Resend**), why Cloudflare Pages was chosen over Vercel, and how production cookies, CORS, and scaling work.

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

- **Render** deploys our TypeScript Express backend directly from GitHub (`pnpm --filter @resume-analyzer/backend build` → `node dist/server.js`) with **no credit card** and **no Docker/VM maintenance**.
- **Railway** stays warmer with better latency, which is a clean paid upgrade path (~$5/mo) once traffic or interview demos justify always-on compute.
- **AWS EC2** gives full control but adds manual OS patching, Nginx, SSL renewal, and higher risk of surprise billing for an MVP.

---

## 4. Production Deployment Checklist (Env, Cookies & Security)

- **Backend (`Render`):**
  - `NODE_ENV=production`
  - Fresh `JWT_ACCESS_SECRET` and `JWT_REFRESH_SECRET` (32+ random bytes each)
  - `CLIENT_ORIGIN=https://<your-frontend-domain>` (exact origin for CORS `credentials: true`)
  - `COOKIE_DOMAIN=.yourdomain.com` *(only when frontend and API share a root domain across subdomains)*
  - `MONGODB_URI`, `GOOGLE_CLIENT_ID`, `RESEND_API_KEY`, `AI_API_KEY`, `AI_MODEL=gemini-3.5-flash-lite`
  - `STORAGE_PROVIDER=r2`, `STORAGE_BUCKET`, `STORAGE_ENDPOINT`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`
  - `TURNSTILE_SECRET_KEY`
- **Frontend (`Cloudflare Pages`):**
  - `VITE_API_BASE_URL=https://<your-render-backend-url>`
  - `VITE_BYPASS_AUTH=false`
  - `VITE_GOOGLE_CLIENT_ID`
  - `VITE_TURNSTILE_SITE_KEY`
- **Cloudflare Turnstile & Google OAuth:** Add your production frontend domain to both allowed hostname/origin lists.

---

## 5. High-Probability Interviewer Q&As

1. **Why did you choose Cloudflare Pages instead of Vercel for your frontend?**
   - Our frontend is a React + Vite SPA talking to a separate Express API. Cloudflare Pages gives unlimited free bandwidth, allows commercial use on the free plan, and unifies hosting with our existing R2 storage and Turnstile bot protection under one dashboard.
2. **What is the main limitation of Render's free tier, and how would you solve it in production?**
   - Free web services sleep after 15 minutes of inactivity (~30–50s cold start). For real users or high-stakes demos, we'd upgrade to an always-on instance on Render Starter or Railway, and swap our in-memory rate limiter for **Redis**.
3. **Why keep `COOKIE_DOMAIN` blank locally but set `.yourdomain.com` in production?**
   - Browsers reject explicit `Domain` cookies on `localhost`. In production, setting `.yourdomain.com` allows `HttpOnly` `auth_token` and `refresh_token` cookies to work reliably across `app.yourdomain.com` and `api.yourdomain.com`.
4. **How does your architecture avoid vendor lock-in?**
   - Every external dependency is isolated behind an internal adapter: `storageAdapter.ts` (S3-compatible protocol), `analysisEvaluator.ts` (AI REST interface), `turnstile.ts` (bot verification), and `apiClient.ts` (frontend HTTP boundary).
