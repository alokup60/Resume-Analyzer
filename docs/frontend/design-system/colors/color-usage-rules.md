# Colour usage rules

These rules apply to all frontend pages and reusable components.

## Global rules

1. Use semantic design tokens. Do not place HEX/RGB/HSL/OKLCH literals in JSX/Tailwind class strings.
2. Do not use mint `#0FFCBE` as text, placeholder text, or text-decoration colour.
3. Do not use mint icons on light backgrounds. Use brand blue, primary text, or secondary text instead.
4. Use dark ink `#102A43` on mint and soft-mint backgrounds.
5. Use white text on the primary blue button background.
6. Use `#75C2FF` as the dark-theme link colour.
7. Check the actual foreground/background pair; a token's name alone does not guarantee accessibility.
8. Never communicate a state using colour alone. Pair it with text, an icon, shape, or other signal.
9. Focus indicators must remain visible in both themes.
10. Do not use the subtle divider colour as the only boundary for interactive controls.

## Role rules

| Role | Preferred token |
|---|---|
| Page background | `bg-canvas` |
| Card background | `bg-surface` |
| Raised panel | `bg-surface-raised` |
| Main heading/body | `text-primary` |
| Supporting content | `text-secondary` |
| Muted content | `text-muted` |
| Primary light-theme action | `bg-brand-primary text-white` |
| Primary dark-theme action | `bg-brand-accent text-ink` |
| Link in light theme | `text-link` |
| Link in dark theme | `text-link` (theme-resolved) |
| Mint highlight | `bg-brand-accent text-ink` |
| Soft highlight | `bg-surface-subtle text-ink` |
| Input border | `border-border-control` |
| Keyboard focus | `ring-focus` or accessible outline token |

## Component rules

- Buttons: follow [button rules](../components/buttons.md).
- Forms: follow [form rules](../components/forms.md).
- Navigation: follow [navigation rules](../components/navigation.md).
- Charts and progress: follow [chart rules](../components/charts-and-progress.md).
