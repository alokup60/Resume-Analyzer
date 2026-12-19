# Frontend Styling Rulebook

Follow these rules whenever designing or updating any page or component in `frontend/`:

1. **Typography (`typography.css` only):**
   - Never use default Tailwind font-size/weight/tracking utilities (`text-2xl`, `font-bold`, `tracking-tight`, etc.) or arbitrary font-size classes (`text-[11px]`, `text-[13px]`, etc.).
   - Always use the fluid `clamp()` classes from `frontend/src/styles/typography.css` (`.type-hero`, `.type-page-title`, `.type-section-title`, `.type-card-title`, `.type-body`, `.type-body-sm`, `.type-caption`, `.type-eyebrow`).
   - If a new typography class is needed, ask first before adding it to `typography.css`.

2. **Icons (`lucide-react` only):**
   - Always use `lucide-react` for icons.
   - Add `aria-hidden="true"` on decorative icons, and `aria-label` on icon-only buttons.

3. **Contrast (WCAG AA ≥ 4.5:1):**
   - Always verify text/background contrast is at least `4.5:1` in both light and dark modes.

4. **Theme Tokens Only:**
   - Strictly use the Blue + Mint + semantic status CSS tokens (`bg-canvas`, `bg-surface`, `bg-surface-raised`, `text-primary`, `text-secondary`, `text-muted`, `border-subtle`, `brand-primary`, `--status-*`).
   - Never use raw hex/RGB classes in JSX or mint-colored text (`text-brand-accent`).

5. **Accessible & Responsive by Default:**
   - Use semantic HTML (`<button>`, `<label>`, `role="switch"`, `role="dialog"`).
   - Design mobile-first (`sm:`, `md:`, `lg:`) and support both light and dark themes.

6. **Explicit `!` for Typography Overrides:**
   - When overriding a `.type-*` class property (such as weight on `.type-caption`), use `!` before the utility (e.g., `type-caption !font-semibold`) so the override explicitly takes precedence.
