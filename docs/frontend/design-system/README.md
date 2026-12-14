# Resume Analyzer — Design System

**Status:** Proposed brand system package for implementation  
**Brand direction:** Blue + Mint  
**Palette version:** 1.0 (candidate; promote to approved after product-owner sign-off)

This folder is the source of truth for Resume Analyzer's brand colour roles, light and dark themes, colour-use restrictions, contrast requirements, and component guidance.

## Brand direction

- **Primary brand blue:** `#106EBE`
- **Accent mint:** `#0FFCBE`
- **Personality:** trustworthy, intelligent, progressive, clear, and modern.
- **UI approach:** predominantly neutral surfaces; blue for primary identity and actions; mint for restrained emphasis and progress.

## Documents

| Document | Purpose |
|---|---|
| [Brand identity](brand-identity.md) | Brand intent, personality, and palette rationale |
| [Colour palette](colors/color-palette.md) | Canonical token list and values |
| [Light theme](colors/light-theme.md) | Light theme roles and pairings |
| [Dark theme](colors/dark-theme.md) | Dark theme roles and pairings |
| [Colour usage rules](colors/color-usage-rules.md) | Allowed use by colour and component |
| [Forbidden colour usage](colors/forbidden-color-usage.md) | Explicit prohibitions and replacement tokens |
| [Contrast matrix](colors/contrast-matrix.md) | Calculated ratios and pass/fail guidance |
| [Semantic status colours](colors/semantic-status-colors.md) | Status-colour policy and decisions still open |
| [Buttons](components/buttons.md) | Action colour rules |
| [Forms](components/forms.md) | Input, label, placeholder, and focus rules |
| [Navigation](components/navigation.md) | Navigation and active-state colours |
| [Charts and progress](components/charts-and-progress.md) | Data visualisation and progress rules |
| [WCAG standards](accessibility/wcag-standards.md) | Accessibility contrast requirements |
| [Contrast testing](accessibility/contrast-testing.md) | Automated and manual verification plan |
| [ESLint colour rule](accessibility/eslint-color-rule.md) | Static rule that catches prohibited colour utilities |

## Implementation assets

The accompanying ZIP contains ready-to-review implementation assets:

- `frontend/src/index.css` — Tailwind v4 theme tokens and global styles.
- `frontend/eslint-rules/no-unsafe-brand-colors.mjs` — local ESLint plugin that prohibits raw colour utilities and mint text classes in static JSX `className` strings.
- `frontend/eslint-rules/eslint-config-snippet.mjs` — the configuration fragment to merge into the existing ESLint flat config.

These are **integration assets**, not an automatic modification of the user's local repository. Review and merge them into the existing files; do not overwrite the whole frontend ESLint configuration without preserving the Vite React, Hooks, and Refresh rules.

## Core rules at a glance

1. Use semantic design tokens in application components; do not hardcode colour values in JSX classes.
2. Do not use mint (`#0FFCBE`) as text, placeholder text, or text-decoration colour.
3. Do not use mint icons on light surfaces. Use the primary blue or a neutral text token.
4. Use dark ink on mint backgrounds; never white text on mint.
5. Use white text on the primary blue button background.
6. In dark mode, use the lighter link token `#75C2FF` rather than the base blue for ordinary links.
7. Do not communicate status by colour alone. Include text, iconography, or another non-colour cue.
8. Run automated accessibility checks on both light and dark themes and manually review every important state.

## Not yet finalized

Exact chart series colours, illustration colours, gradients, and logo artwork need separate review. Semantic status colours (`success`, `warning`, `error`, `info`, `pending`) are finalized in [Semantic status colours](colors/semantic-status-colors.md).
