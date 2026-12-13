# Contrast testing strategy

Use complementary layers. No single tool can prove that every colour usage is accessible.

## Layer 1 — Static lint

The local ESLint rule in `frontend/eslint-rules/no-unsafe-brand-colors.mjs` catches:

- mint text utilities such as `text-brand-accent`;
- raw arbitrary colour utilities such as `text-[#777777]` or `bg-[rgb(...)]` in static JSX `className` strings.

It does not calculate the browser-rendered contrast ratio.

## Layer 2 — Browser accessibility tests

Add Playwright and `@axe-core/playwright` when the frontend test harness is introduced. Run representative routes in both themes. Axe can detect many rendered text-contrast and accessibility issues, but it does not replace manual design review and does not cover unvisited states automatically.

Suggested test matrix:

| Page/component | Light | Dark |
|---|---:|---:|
| Application shell/navigation | Required | Required |
| Buttons and links | Required | Required |
| Forms and validation | Required | Required |
| Dashboard cards and metrics | Required | Required |
| Analysis score and skill charts | Required | Required |
| Roadmap progress | Required | Required |
| Dialogs, menus, and toasts | Required | Required |

## Layer 3 — Manual review

Check hover, pressed, focus, disabled, loading, selected, error, warning, and success states. Confirm that text remains readable when zoomed and that colour is not the only state cue.

## CI / quality-gate plan

1. ESLint catches prohibited utility patterns.
2. TypeScript and production build validate compilation.
3. Vitest covers component and application logic.
4. Playwright + axe checks rendered accessibility in light and dark modes.
5. Manual review approves states that automation cannot reliably judge.

Only add the browser test command to the consolidated `check` script after a stable Playwright setup and representative tests exist.
