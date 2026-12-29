# Resume Analyzer — Frontend Design System Rulebook

Every new page, section, or feature in `frontend/src/` must follow this rulebook so the UI stays consistent, accessible, theme-aware, and easy to maintain.

---

## 1. Style Architecture (Single Source of Truth)

All global styles live in `frontend/src/styles/` and are imported in order by `frontend/src/index.css`:

| File | Responsibility | Never Put Here |
|---|---|---|
| `tokens.css` | Radii (`--radius-*`), shadows (`--shadow-*`), motion (`--transition-*`) | Colors, font sizes |
| `theme.css` | Light & dark brand/surface/text/status color tokens (`:root` + `:root[data-theme="dark"]`) | Component layout CSS |
| `typography.css` | Responsive font scale classes (`.type-hero`, `.type-page-title`, `.type-section-title`, `.type-card-title`, `.type-body`, `.type-body-sm`, `.type-caption`, `.type-eyebrow`) | Colors, spacing |
| `components.css` | Reusable semantic `@layer components` helpers (`.ui-card`, `.ui-card-interactive`, `.ui-card-raised`, `.ui-card-danger`, `.ui-focus-ring`, `.ui-input-surface`) | One-off page tweaks |

---

## 2. Color & Theme Rules

1. **Zero raw hex/RGB classes in JSX:** Never write `bg-[#106ebe]`, `text-[#0ffcbe]`, or `rgb(...)` inline. Use semantic tokens (`bg-brand-primary`, `bg-surface`, `text-primary`, `text-secondary`, `border-border-subtle`, `bg-status-info-bg`, etc.).
2. **No mint-colored text:** `--brand-accent` (`#0ffcbe`) is for backgrounds/accents with dark ink (`dark:bg-brand-accent dark:text-ink`), never as body or heading text.
3. **Dark mode must work automatically:** Every surface, border, and text element must rely on `theme.css` variables so toggling `data-theme="dark"` requires zero guesswork.
4. **Status colors carry meaning:** Only use `success`, `warning`, `error`, `info`, and `pending` tokens for their semantic state (badges, alerts, metrics).

---

## 3. Typography Rules

Always apply a `.type-*` class from `frontend/src/styles/typography.css` instead of mixing ad-hoc `text-sm font-bold tracking-tight`:

- **Hero heading:** `.type-hero`
- **Page title (`h1`):** `.type-page-title`
- **Section heading (`h2`):** `.type-section-title`
- **Card heading (`h3`):** `.type-card-title`
- **Body copy:** `.type-body` or `.type-body-sm`
- **Metadata / pills / helper text:** `.type-caption`
- **Form labels / uppercase eyebrows:** `.type-eyebrow`

---

## 4. Reuse Existing Components First

Before writing raw JSX buttons, cards, badges, banners, modals, or inputs, import from:

- **`frontend/src/components/ui/index.ts`**
  - `<Button variant="primary | secondary | danger | ghost" size="sm | md | lg" href? isLoading?>`
  - `<Badge tone="info | success | warning | error | pending">`
  - `<Card variant="surface | raised | danger" padded?>`
  - `<Alert tone="info | success | warning | error">`
  - `<Modal isOpen onClose title description? footer?>`
- **`frontend/src/components/forms/index.ts`**
  - `<Input id label error? helperText? rightIcon?>`

**Rule:** Only create a new shared primitive when the same pattern appears in **3 or more places**.

---

## 5. Accessibility & Link Hygiene

- **No dead or placeholder links:** Never commit `href="#"`, `href=""`, or links to non-existent `#section` IDs.
- **Cross-page anchors:** Footer/nav links pointing to landing sections must use `/#section` so they work from subpages (`/about`, `/contact`, etc.).
- **Keyboard & screen readers:** Use semantic `<button>`, `<a>`, `<label htmlFor>`, `role="alert"` / `role="status"`, and `aria-hidden="true"` on decorative Lucide icons.
- **Motion safety:** Any future GSAP / Three.js / CSS animation must respect `prefers-reduced-motion`.

---

## 6. Pre-Commit Checklist for Any UI Change

1. Uses existing `<Button>`, `<Badge>`, `<Card>`, `<Alert>`, `<Modal>`, `<Input>` where applicable.
2. Uses `.type-*` classes from `typography.css`.
3. Zero raw hex/RGB classes and zero mint text.
4. Verified in both **light** and **dark** themes.
5. `pnpm --filter @resume-analyzer/frontend lint` (`--max-warnings 0`) and `build` pass cleanly.
