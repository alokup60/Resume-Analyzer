# Forbidden colour usage

This document is intentionally prescriptive. These restrictions prevent attractive-looking but unreadable UI combinations from entering the product.

## Prohibited patterns

| Prohibited use | Why | Use instead |
|---|---|---|
| `text-brand-accent` / mint text | Mint is prohibited as text by product convention; it can be low contrast on light surfaces | `text-primary`, `text-secondary`, or `text-link` |
| `placeholder:text-brand-accent` | Placeholder text must remain readable and should not use the mint accent | `placeholder:text-muted` |
| White text on `bg-brand-accent` | White/mint contrast is only 1.34:1 | `text-ink` on mint |
| Mint text on blue for normal text | Mint/blue is 3.93:1, below 4.5:1 | White text on blue, or dark text on mint |
| Mint icon on white/light canvas | Accent can disappear against light surfaces | `text-brand-primary` or a neutral icon token |
| Arbitrary colour utility in JSX, e.g. `text-[#777777]` | Bypasses approved tokens and central theme changes | Semantic colour utilities |
| Raw HEX values inside component styles | Creates untracked one-off colours | Define a named token centrally |
| Colour-only success/error/progress state | Excludes users who cannot distinguish the colour | Add label, icon, text, or shape |
| Subtle border as only control boundary | May be too weak to distinguish an input or actionable region | `border-border-control` |

## Allowed mint usage

- Filled accent surface with dark ink text.
- Progress-bar fill where the track and value are also labelled or otherwise understandable.
- Selected visual accents where adjacent contrast is sufficient.
- Decorative graphics where contrast is checked and the graphic conveys no information solely through colour.

## Enforcement limits

The provided ESLint rule catches known prohibited classes and raw arbitrary colour utilities in static JSX `className` strings. It cannot fully inspect dynamic class composition, CSS modules, SVG attributes, inline style objects, third-party components, or the final browser-computed foreground/background. Use the axe/Playwright and manual contrast checks described in the accessibility documents as well.
