# Shared Components

**Status:** Folder scaffolded; reusable product component library is pending implementation.

Shared components are visual or interaction building blocks used by multiple features. They should not own domain-specific behavior such as resume scoring or roadmap generation.

## Component groups

| Folder | Responsibility | Examples |
|---|---|---|
| `ui/` | Low-level reusable primitives | Button, input, dialog, badge, tooltip |
| `layout/` | Reusable structural elements | Page header, sidebar item, content container |
| `forms/` | Reusable form building blocks | Field wrapper, error message, form actions |
| `charts/` | Shared visualization wrappers | Radar chart shell, chart legend, tooltip formatting |

## Component design rules

- Use clear props and typed event contracts.
- Prefer composition over many boolean props.
- Keep domain data transformations outside generic UI primitives.
- Support keyboard navigation and accessible names.
- Include loading, disabled, error, and empty states where applicable.
- Avoid one-off components in this folder; feature-specific components stay within their feature.
