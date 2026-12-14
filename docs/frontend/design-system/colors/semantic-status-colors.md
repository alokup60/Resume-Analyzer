# Semantic status colours

**Status: Finalized (v1.0).**

Brand colours must not be automatically reused as semantic status colours. In particular, brand mint (`#0FFCBE`) is reserved for accent/emphasis and must not mean "success".

## Token structure

Each semantic status defines four theme-resolved CSS variables in `frontend/src/index.css` and corresponding Tailwind utilities:

- `status-<role>` (`bg-status-<role>`, `text-status-<role>`): icon, inline indicator, or solid action fill.
- `status-<role>-bg` (`bg-status-<role>-bg`): subtle surface for banners, alerts, badges, and toasts.
- `status-<role>-text` (`text-status-<role>-text`): foreground copy on `status-<role>-bg` or neutral surfaces.
- `status-<role>-border` (`border-status-<role>-border`): visible badge/banner boundary.

## Light theme status tokens

| Role | Meaning | `bg` | `text` | `border` / `solid` | Text/bg ratio | Border/bg ratio | Solid + `#FFFFFF` | Required non-colour cue |
|---|---|---|---|---|---:|---:|---:|---|
| Success (`success`) | Operation completed | `#ECFDF3` | `#115E32` | `#15803D` | 7.45:1 | 4.76:1 | 5.02:1 | Label + check icon |
| Warning (`warning`) | Caution required | `#FFFBEB` | `#78350F` | `#B45309` | 8.75:1 | 4.84:1 | 5.02:1 | Warning label + icon |
| Error (`error`) | Failure / invalid / destructive | `#FEF2F2` | `#991B1B` | `#C81E1E` | 7.60:1 | 5.24:1 | 5.74:1 | Error message + icon |
| Information (`info`) | Neutral explanation | `#F0F9FF` | `#0C4A6E` | `#0369A1` | 8.87:1 | 5.57:1 | 5.93:1 | Info label + icon |
| Pending (`pending`) | Work in progress | `#F1F5F9` | `#334155` | `#5A6B7E` | 9.45:1 | 4.99:1 | 5.47:1 | Status text + progress/clock icon |

## Dark theme status tokens

| Role | Meaning | `bg` | `text` | `border` / `solid` | Text/bg ratio | Border/raised (`#1A3449`) | Solid + `#102A43` (`ink`) | Required non-colour cue |
|---|---|---|---|---|---:|---:|---:|---|
| Success (`success`) | Operation completed | `#0F2E22` | `#BBF7D0` | `#34D399` | 12.08:1 | 6.70:1 | 7.62:1 | Label + check icon |
| Warning (`warning`) | Caution required | `#2E220B` | `#FDE68A` | `#FBBF24` | 12.49:1 | 7.71:1 | 8.77:1 | Warning label + icon |
| Error (`error`) | Failure / invalid / destructive | `#33151B` | `#FECACA` | `#F87171` | 11.48:1 | 4.65:1 | 5.29:1 | Error message + icon |
| Information (`info`) | Neutral explanation | `#102B42` | `#BAE6FD` | `#38BDF8` | 10.94:1 | 6.01:1 | 6.83:1 | Info label + icon |
| Pending (`pending`) | Work in progress | `#1E293B` | `#E2E8F0` | `#94A3B8` | 11.87:1 | 5.02:1 | 5.71:1 | Status text + progress/clock icon |

## Usage rules

1. Always pair status colours with a text label, icon, or progress indicator—never communicate status by colour alone.
2. For subtle alerts, banners, and badges, pair `bg-status-<role>-bg`, `text-status-<role>-text`, and `border-status-<role>-border`.
3. For destructive actions (for example, delete buttons), use `bg-status-error text-white dark:text-ink`.
4. For inline form validation text on neutral light/dark surfaces, use `text-status-error-text` (or `text-status-error`).
5. Never invent local status HEX values in feature components; use the centralized semantic tokens above.
