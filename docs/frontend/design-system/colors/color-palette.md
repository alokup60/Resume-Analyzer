# Canonical colour palette

All application UI should consume semantic CSS variables or Tailwind utilities generated from these values. Avoid repeating raw HEX values in component code.

## Brand colours

| Token | Value | Intent |
|---|---|---|
| `brand-primary` | `#106EBE` | Brand blue; primary identity and light-theme primary action |
| `brand-accent` | `#0FFCBE` | Mint accent; progress and emphasis, not text |
| `brand-deep` | `#0B385B` | Supporting deep blue for brand surfaces/visuals where approved |

## Light theme

| Token | Value | Intent |
|---|---|---|
| `canvas` | `#F6FAFD` | Application background |
| `surface` | `#FFFFFF` | Cards and main surfaces |
| `surface-raised` | `#FFFFFF` | Raised cards/dialogs; currently same as surface |
| `surface-subtle` | `#D9F8EF` | Soft mint highlight; use dark text |
| `text-primary` | `#102A43` | Headings and primary content |
| `text-secondary` | `#42596B` | Supporting text |
| `text-muted` | `#526A7C` | Muted but still readable text |
| `text-link` | `#106EBE` | Links and interactive text |
| `border-subtle` | `#DCE7EF` | Dividers and low-emphasis boundaries |
| `border-control` | `#718697` | Input and control boundaries |
| `focus` | `#106EBE` | Focus indicator |

## Dark theme

| Token | Value | Intent |
|---|---|---|
| `canvas` | `#0B1724` | Application background |
| `surface` | `#122638` | Cards and main surfaces |
| `surface-raised` | `#1A3449` | Raised cards, menus, dialogs |
| `surface-subtle` | `#1A3449` | Subtle elevated surfaces |
| `text-primary` | `#F4F8FC` | Headings and primary content |
| `text-secondary` | `#C3D2E0` | Supporting text |
| `text-muted` | `#A5B7C7` | Muted but readable text |
| `text-link` | `#75C2FF` | Links and interactive text |
| `border-control` | `#6F879A` | Control boundaries and visible separators |
| `focus` | `#75C2FF` | Focus indicator |
| `brand-accent` | `#0FFCBE` | High-emphasis accent and action background with dark text |

## Text on brand colours

| Background | Foreground | Policy |
|---|---|---|
| `#106EBE` | `#FFFFFF` | Approved for normal button text (5.26:1) |
| `#0FFCBE` | `#102A43` | Approved for normal text on mint surfaces (10.94:1) |
| `#0FFCBE` | `#FFFFFF` | Prohibited (1.34:1) |
| `#106EBE` | `#0FFCBE` | Do not use for normal text (3.93:1) |

## Semantic status colours

Semantic status tokens (`status-success`, `status-warning`, `status-error`, `status-info`, and `status-pending`, each with `-bg`, `-text`, and `-border` variants) are defined in [Semantic status colours](semantic-status-colors.md) and `frontend/src/index.css`.

## Not defined yet

Do not invent values for chart-series, heatmap, or skill-category colours. Define and test them in a separate palette decision before implementation.
