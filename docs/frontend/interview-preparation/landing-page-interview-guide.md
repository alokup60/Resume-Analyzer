# Landing Page Implementation & Interview Guide

**Scope:** Public landing page, layout shell, Blue + Mint + semantic status design tokens, theme switcher, SEO, and automated unit + WCAG 2.2 AA browser testing (`frontend/`).  
**Status:** Implemented and verified (`vitest run`: 6 files / 8 tests passed; `playwright test` + `@axe-core/playwright`: light & dark passes with 0 violations).

---

## 1. What Was Built Today (File Inventory)

### Styling, Brand System & Guardrails
- [`frontend/src/index.css`](../../../frontend/src/index.css): Tailwind CSS v4 `@theme inline` tokens for **Blue + Mint** (`#106EBE`, `#0FFCBE`, `#0B385B`), finalized **semantic status tokens** (`success`, `warning`, `error`, `info`, `pending`, each with `-bg`, `-text`, `-border`), light (`:root`) and dark (`:root[data-theme="dark"]`) CSS variables, smooth floating animations (`.animate-float-slow`, `.animate-float`, `.animate-float-delayed`), and `@media (prefers-reduced-motion: reduce)` support.
- [`frontend/eslint.config.js`](../../../frontend/eslint.config.js) & [`frontend/eslint-rules/no-unsafe-brand-colors.mjs`](../../../frontend/eslint-rules/no-unsafe-brand-colors.mjs): Static ESLint guardrail (`resume-analyzer/no-unsafe-brand-colors`) blocking `text-brand-accent` (mint text) and arbitrary colour literals (`bg-[#...]`, `text-[#...]`) in JSX `className` strings.

### Hooks & Layout Shell
- [`frontend/src/hooks/useTheme.ts`](../../../frontend/src/hooks/useTheme.ts): Custom hook managing `"light" | "dark"` state, syncing `data-theme="dark"` on `<html>`, and persisting the preference in `localStorage` (`resume-analyzer-theme`).
- [`frontend/src/components/layout/BrandMark.tsx`](../../../frontend/src/components/layout/BrandMark.tsx): Shared rounded-square `R` emblem and wordmark reused across header and footer.
- [`frontend/src/components/layout/Navbar.tsx`](../../../frontend/src/components/layout/Navbar.tsx): Sticky responsive navigation bar with `Features`, `About`, `FAQ`, `Contact` links, `aria-current="page"` indicator, theme toggle button, `Sign in` / `Get started` actions, and accessible mobile menu drawer.
- [`frontend/src/components/layout/Footer.tsx`](../../../frontend/src/components/layout/Footer.tsx): Brand summary, 3 grouped link columns (`Product`, `Resources`, `Legal`), and legal/tagline row.
- [`frontend/src/components/layout/ScrollToTopButton.tsx`](../../../frontend/src/components/layout/ScrollToTopButton.tsx): Floating back-to-top button appearing after `300px` of scroll and respecting `prefers-reduced-motion`.
- [`frontend/src/App.tsx`](../../../frontend/src/App.tsx): Unified `bg-canvas` page shell composing `Navbar`, `<main><LandingPage /></main>`, `Footer`, and `ScrollToTopButton`.

### Landing Page Sections (`frontend/src/features/landing/`)
- [`LandingPage.tsx`](../../../frontend/src/features/landing/LandingPage.tsx): Page composer rendering all 6 sections in order.
- [`HeroSection.tsx`](../../../frontend/src/features/landing/HeroSection.tsx): Editorial headline, dual CTAs, highlight pills, `500+` community card, and layered floating resume-match preview cards.
- [`FeaturesSection.tsx`](../../../frontend/src/features/landing/FeaturesSection.tsx) (`#features`): 4 capability cards (`Evidence-Backed Scoring`, `Role-Specific Benchmarks`, `Skill-Gap Breakdown`, `Actionable Roadmaps`).
- [`HowItWorksSection.tsx`](../../../frontend/src/features/landing/HowItWorksSection.tsx) (`#how-it-works`): 3-step numbered workflow (`01 Upload Your Resume`, `02 Select a Target Role`, `03 Review Gaps & Roadmap`).
- [`CreatorSection.tsx`](../../../frontend/src/features/landing/CreatorSection.tsx) (`#about`): Theme-aware inline SVG portrait illustration (using CSS variables so it adapts cleanly to dark mode), creator story, and `Twitter` / `GitHub` links.
- [`PricingSection.tsx`](../../../frontend/src/features/landing/PricingSection.tsx) (`#pricing`): `Free` (`$0`) and highlighted `Pro` (`$20/month`, `Most Popular`) comparison cards.
- [`FaqSection.tsx`](../../../frontend/src/features/landing/FaqSection.tsx) (`#faq`): 8 Resume Analyzer–specific interactive accordion items with `aria-expanded`, `aria-controls`, and `role="region"`.

### SEO, Branding & Testing
- [`frontend/index.html`](../../../frontend/index.html), [`frontend/public/favicon.svg`](../../../frontend/public/favicon.svg), [`frontend/public/robots.txt`](../../../frontend/public/robots.txt): Blue + Mint `R` favicon, `<title>`, meta description, Open Graph, Twitter Card tags, light/dark `theme-color`, `SoftwareApplication` JSON-LD schema, and `robots.txt`.
- [`frontend/vitest.config.ts`](../../../frontend/vitest.config.ts), [`frontend/playwright.config.ts`](../../../frontend/playwright.config.ts), [`frontend/tsconfig.json`](../../../frontend/tsconfig.json), [`frontend/tsconfig.test.json`](../../../frontend/tsconfig.test.json), [`frontend/tests/setup.ts`](../../../frontend/tests/setup.ts): Unit + browser accessibility harness.
- Unit tests (`tests/unit/`): `App.test.tsx`, `Navbar.test.tsx`, `Footer.test.tsx`, `LandingPage.test.tsx`, `FaqSection.test.tsx`, `ScrollToTopButton.test.tsx`.
- E2E & Accessibility (`tests/e2e/accessibility.spec.ts`): Keyboard `Tab` focus, light/dark theme switching, FAQ expansion, back-to-top scroll behavior, SEO meta tags, and `@axe-core/playwright` WCAG 2.2 AA audits in both themes.

---

## 2. 30-Second Interview Summary

> "On the Resume Analyzer frontend, I built a responsive, accessible public landing experience using React 19, TypeScript, and Tailwind CSS v4. Rather than hardcoding colours, I enforced a centralized Blue + Mint and semantic-status token system with a custom ESLint plugin, synced light/dark theming through a custom `useTheme` hook backed by `localStorage` and CSS custom properties, and verified every section in both themes using Vitest, React Testing Library, and Playwright with `@axe-core/playwright` for WCAG 2.2 AA compliance."

---

## 3. Interviewer Q&A Guide (Architecture, Hooks & Tradeoffs)

### Q1: Why did you use `localStorage` + a custom hook for dark/light theme instead of Redux?
**Strong answer:**
1. **Persistence vs. in-memory state:** Redux stores state in memory—if the user refreshes the page, Redux resets unless you add extra persistence middleware (`redux-persist` or manual `localStorage` sync). A lightweight custom hook with `localStorage` persists the user's preference out of the box.
2. **CSS-driven updates (no extra React re-renders):** Our Tailwind v4 dark variant (`@custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *));`) reads `data-theme="dark"` directly on `<html>`. Updating that attribute updates every CSS variable in `:root[data-theme="dark"]` instantly in the browser without subscribing dozens of components to a Redux store.
3. **Architecture alignment:** According to [`docs/frontend/state-management/redux-toolkit.md`](../state-management/redux-toolkit.md), Redux is reserved for genuinely shared multi-consumer application state (such as auth/session state or cross-route workflow data). Theme toggle currently lives inside `Navbar`.
4. **When would I change it?** If multiple distant components needed live reactive JavaScript access to `theme` (for example, re-theming Chart.js canvas configs across routes) or if theme preference needed to sync with a backend user profile, I would wrap `useTheme` in a React Context or connect it to a user-preferences slice—without changing any CSS tokens or UI components.

---

### Q2: What are React hooks, and why did you create custom hooks like `useTheme`?
**Strong answer:**
- **React Hooks** (`useState`, `useEffect`, `useCallback`, etc.) let function components hold local state and synchronize with external systems (browser DOM, `localStorage`, scroll events) cleanly across renders.
- **Custom Hooks** (functions starting with `use`, like `useTheme`) encapsulate stateful logic and side effects into a reusable, testable unit separate from UI markup.
- In `useTheme.ts`:
  - `useState(getInitialTheme)` lazily initializes from `localStorage` (falling back to the `data-theme` attribute or `"light"`), avoiding unnecessary reads on every re-render and safely guarding `typeof window === "undefined"`.
  - `useEffect` synchronizes the external DOM (`document.documentElement.setAttribute` / `removeAttribute`) and `localStorage` whenever `theme` changes.
  - `useCallback` stabilizes the `toggleTheme` reference so child components receiving it do not re-render unnecessarily.
- Keeping `useTheme` isolated means `Navbar` stays focused on rendering navigation UI rather than `localStorage` keys and DOM mutations.

---

### Q3: How did you handle `ScrollToTopButton` and `FaqSection` state, and why?
**Strong answer:**
- **`ScrollToTopButton`**: Uses `useState` for visibility (`window.scrollY > threshold`) and a `useEffect` that attaches a `{ passive: true }` scroll listener and cleans it up on unmount to prevent memory leaks. It checks `window.matchMedia("(prefers-reduced-motion: reduce)")` before choosing `"smooth"` vs `"auto"` scrolling.
- **`FaqSection`**: Uses local `useState<string | null>(null)` (`openId`) for single-item accordion state—purely UI-local state that has no reason to live in Redux. It wires `aria-expanded`, `aria-controls`, `id`, and `role="region"` with `aria-labelledby` so screen readers announce expand/collapse state accurately.

---

### Q4: Why build a custom ESLint rule (`no-unsafe-brand-colors`) instead of relying only on code reviews?
**Strong answer:**
- Design-system rules like *"never use mint `#0FFCBE` as text"* or *"never hardcode arbitrary hex classes like `text-[#777777]`"* are easy to violate accidentally under deadline pressure.
- Adding [`no-unsafe-brand-colors.mjs`](../../../frontend/eslint-rules/no-unsafe-brand-colors.mjs) shifts that check left into ESLint (`--max-warnings 0`), catching static `className` violations immediately in the editor and CI.
- **Honest limitation (great bonus point for interviews):** Static AST linting cannot compute rendered contrast across dynamic expressions or overlapping backgrounds, which is why we pair it with **Layer 2** (`@axe-core/playwright` in light + dark themes) and **Layer 3** (manual contrast verification using the WCAG relative luminance formula).

---

### Q5: How did you design the semantic status colours and verify dark-mode contrast?
**Strong answer:**
- In [`docs/frontend/design-system/colors/semantic-status-colors.md`](../design-system/colors/semantic-status-colors.md), brand mint (`#0FFCBE`) is reserved for accent/progress and **not** overloaded to mean "success".
- We defined separate Light and Dark token sets (`status-success`, `status-warning`, `status-error`, `status-info`, `status-pending`) with `-bg`, `-text`, and `-border` variants, mathematically verifying every foreground/background pair (`>= 7.45:1` for status text/bg, `>= 4.65:1` for borders/icons, and `>= 5.02:1` for solid fills).
- Every status indicator must also include a non-colour cue (text label and/or icon) to satisfy WCAG 1.4.1 (Use of Color).

---

### Q6: Tell me about real bugs or edge cases you ran into and fixed during this work.
*(Interviewers love concrete debugging stories—these actually happened in this repo!)*
1. **WCAG 2.1 SC 2.5.3 (`label-content-name-mismatch`) caught by `@axe-core/playwright`:**
   - The navbar brand link visibly displayed `resume analyzer` while having `aria-label="Resume Analyzer home"`. Axe flagged a mismatch between the visible label and accessible name. Removing the redundant `aria-label` let the visible text serve as the accessible name cleanly.
2. **CSS `rotate` and floating `translateY` animation conflict:**
   - On the hero preview cards, putting `sm:rotate-3` and a `@keyframes` `transform: translateY(...)` on the same element would overwrite the tilt during animation. Wrapping the animated card inside an outer positioned/rotated container cleanly separates layout tilt from vertical motion.
3. **Hard-coded light SVG looking jarring in dark mode:**
   - The static `creator-portrait.svg` asset used fixed `#D9F8EF`/`#F6FAFD` fills, which stood out as a bright light rectangle in dark mode. Replacing it with an inline SVG driven by CSS variables (`var(--surface-subtle)`, `var(--surface-canvas)`, `var(--brand-primary)`, `var(--brand-accent)`) made the illustration adapt automatically to both themes.
4. **Testing Library DOM leakage & IDE TypeScript matcher errors:**
   - Without `globals: true` in `vitest.config.ts`, React Testing Library did not auto-clean up between tests (`Found multiple elements` failure), fixed by calling `afterEach(cleanup)` in `tests/setup.ts`.
   - The IDE reported `toBeInTheDocument` missing on Vitest's `Assertion` type because `tsconfig.json` didn't reference `tsconfig.test.json`; adding the reference and `"@testing-library/jest-dom/vitest"` to `types` resolved it for both CLI `tsc` and the IDE.

---

### Q7: What did you do for SEO, and what is still pending?
**Strong answer:**
- Replaced the starter Vite icon with a branded Blue + Mint SVG [`favicon.svg`](../../../frontend/public/favicon.svg), added descriptive `<title>`, `<meta name="description">`, `robots`, light/dark `theme-color`, Open Graph / Twitter metadata, `SoftwareApplication` JSON-LD structured data in [`index.html`](../../../frontend/index.html), and [`robots.txt`](../../../frontend/public/robots.txt), on top of semantic HTML (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`, single `<h1>`).
- **Pending once a production domain & multi-page router exist:** `<link rel="canonical">`, `og:url`, a raster PNG `og:image` for social scrapers, `sitemap.xml`, and route-specific document titles.

---

### Q8: Known Limitations & Future Improvements
- **Theme FOUC (Flash of Unstyled Content):** Because `useTheme` applies `data-theme="dark"` inside React `useEffect`, a returning dark-mode user could briefly see light-mode colours before hydration. Adding a tiny synchronous inline `<script>` in `index.html` `<head>` that reads `localStorage` before first paint prevents this.
- **Navigation targets:** Links (`#features`, `#about`, `#faq`) scroll to landing sections today; `Sign in`, `Get started`, `#contact`, `#privacy`, and `#terms` are ready to be connected when React Router and the Auth/Contact pages are implemented.

---

## 4. Quick Decision & Trade-Off Cheat Sheet

| Topic | Our Choice | Alternative Considered | Why We Chose It | When We Would Switch |
|---|---|---|---|---|
| Theme state & persistence | `useTheme` hook + `localStorage` + `data-theme="dark"` | Redux Toolkit slice or React Context | Persists across reloads; CSS handles styling without re-rendering components; aligns with [redux-toolkit.md](../state-management/redux-toolkit.md) | Multiple distant JS consumers (e.g., Chart.js configs) or backend user-profile sync |
| Accordion & scroll UI | Local `useState` in `FaqSection` and `ScrollToTopButton` | Global store state | Ephemeral UI state belongs with the component that owns it | Deep-linking/persisting FAQ open state in URL query params |
| Design tokens | CSS variables + Tailwind v4 `@theme inline` | Hardcoded Tailwind utility colours (`bg-[#...]`) | Centralizes light/dark switching and enables static ESLint enforcement | Never—hardcoded colours do not scale across themes |
| Colour enforcement | Custom ESLint plugin + `@axe-core/playwright` + luminance math | Manual PR review only | Catches static violations in editor/CI and computed contrast in real Chromium | Keep all three layers; add visual regression snapshots later |
| Creator portrait | Theme-aware inline SVG using CSS variables | Static PNG/SVG file with fixed light colours | Adapts automatically to dark mode and never breaks offline | When replaced with a real user-supplied photograph |

---

## 5. Likely Follow-Up Questions

1. **"How would you eliminate the theme flash (FOUC) on initial page load?"**
   - *Answer:* Place a tiny synchronous inline script in `frontend/index.html` `<head>` before stylesheets execute that reads `localStorage.getItem("resume-analyzer-theme")` and sets `document.documentElement.setAttribute("data-theme", "dark")` before first paint.
2. **"Why run Playwright + `@axe-core/playwright` when you already have Vitest + React Testing Library?"**
   - *Answer:* Vitest runs in `jsdom`, which does not compute real CSS rules, Tailwind v4 variables, layout geometry, or rendered foreground/background contrast ratios. Playwright launches real Chromium against the built `vite preview` bundle so `@axe-core/playwright` audits actual computed styles and keyboard tabbing in both themes.
3. **"Why wrap the tilted hero preview cards inside an outer element before applying `animate-float`?"**
   - *Answer:* Both Tailwind's `rotate-3` and `@keyframes` `translateY` act on CSS transforms; placing rotation on the outer wrapper and `translateY` animation on the inner card keeps tilt and vertical floating independent without overwriting each other, while `@media (prefers-reduced-motion: reduce)` disables the animation for motion-sensitive users.
4. **"Why did you build a custom ESLint rule (`no-unsafe-brand-colors`) instead of relying on code review?"**
   - *Answer:* Code review is manual and easy to miss. Static ESLint enforcement catches `text-brand-accent` (mint text with low contrast on light backgrounds) and hardcoded hex literals (`bg-[#...]`) immediately in the editor and CI.
5. **"Why use CSS custom properties with Tailwind v4 `@theme inline` instead of `tailwind.config.js`?"**
   - *Answer:* Tailwind v4 is CSS-first; `@theme inline` maps CSS variables directly to utility classes (`bg-surface`, `text-primary`), so toggling `data-theme="dark"` on `<html>` updates the entire UI in CSS without JavaScript re-renders.
6. **"How do you ensure the FAQ accordion is accessible to screen readers and keyboard users?"**
   - *Answer:* Each trigger is a native `<button>` with `aria-expanded` and `aria-controls` pointing to a `role="region"` panel, supporting `Enter`/`Space` and `Tab` navigation out of the box.
7. **"Why use an inline SVG for `CreatorSection` instead of a PNG or external image URL?"**
   - *Answer:* An inline SVG uses our CSS variables (`var(--brand-primary)`, `var(--surface-default)`), so it adapts automatically to dark mode, has zero network latency, and never breaks offline.
8. **"How did you verify WCAG 2.2 AA contrast in both light and dark modes?"**
   - *Answer:* We ran `@axe-core/playwright` in real Chromium against the built `vite preview` bundle in both light and dark themes, achieving 0 accessibility violations.
9. **"Why use `vitest` + `jsdom` for unit tests if `jsdom` doesn't compute CSS?"**
   - *Answer:* `vitest` + React Testing Library gives fast feedback on component logic, state transitions (like FAQ toggling and theme switching), and DOM semantics, while Playwright handles real browser rendering and contrast.
10. **"How does `ScrollToTopButton` avoid unnecessary re-renders on every scroll pixel?"**
    - *Answer:* It only updates React state when crossing the `300px` threshold (`prev !== next`), rather than storing raw `window.scrollY` in state.
11. **"Why did you include `SoftwareApplication` JSON-LD and Open Graph tags in `index.html`?"**
    - *Answer:* JSON-LD gives search engines structured metadata about the app, while Open Graph and Twitter Card tags ensure rich link previews when shared on LinkedIn, X, or Slack.
12. **"Why keep `Navbar` links as `<a href="#features">` for sections, while wiring `Sign in` / `Get started` to `App.tsx`?"**
    - *Answer:* Hash links (`#features`, `#faq`) give native smooth scrolling to landing sections, while `onSignInClick` / `onGetStartedClick` (with `e.preventDefault()`) let our SPA router transition to `/login` or `/signup` without a full page reload.
13. **"How does the mobile `Navbar` drawer handle accessibility?"**
    - *Answer:* The toggle button uses `aria-expanded` and `aria-controls="mobile-primary-nav"`, and clicking any nav link or CTA automatically closes the drawer.
14. **"What would you change if the landing page needed multi-language (i18n) support?"**
    - *Answer:* Extract all static copy into locale JSON files (e.g., `react-i18next`), keep the design tokens and layout components unchanged, and update `html[lang]` dynamically.
15. **"How would you optimize the landing page further for Core Web Vitals (LCP/CLS)?"**
    - *Answer:* Preload critical display fonts, keep above-the-fold hero elements free of layout-shifting async data, and lazy-load below-the-fold sections or heavy modals if added later.
