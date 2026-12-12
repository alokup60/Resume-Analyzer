# Feature-First Architecture

**Status:** Approved and scaffolded.

## What feature-first means

Code is grouped primarily by the business capability it supports, not only by technical file type. For example, resume-specific components, hooks, schemas, API functions, and types belong near the `resumes` feature.

## Why this structure is used

A purely layer-based structure can scatter one capability across global `components/`, `hooks/`, `services/`, `schemas/`, and `types/` folders. Feature-first organization makes ownership easier to understand and reduces the need to navigate unrelated code when changing a feature.

## Example feature structure

```text
src/features/resumes/
├── components/
├── hooks/
├── pages/
├── services/
├── schemas/
├── types/
└── index.ts
```

This is a recommended module pattern. Create only the subfolders and files needed by the feature; do not generate empty layers automatically.

## Shared versus feature-specific code

| Code | Preferred location |
|---|---|
| Resume upload form and resume list item | `features/resumes/components/` |
| Resume API operations | `features/resumes/services/` |
| Resume upload validation | `features/resumes/schemas/` |
| Resume-specific hook | `features/resumes/hooks/` |
| Generic button, modal, tooltip | `components/ui/` |
| Shared application header/sidebar | `components/layout/` or `app/layouts/`, depending on ownership |
| Shared API transport/client | `services/api/` |
| Global theme/provider composition | `app/providers/` |
| Cross-feature client state | `store/` |

## Dependency direction

- A feature may consume shared components and shared infrastructure.
- Shared UI primitives should not import feature modules.
- Avoid circular imports between features.
- When one feature needs another feature's capability, expose a small intentional public interface rather than reaching into arbitrary internal files.
- `app/` may compose features; features should not depend on page-level application composition.

## Avoid premature abstraction

Do not move a component into `components/` simply because it is used twice in a prototype. Confirm that it represents a stable, reusable concept. Feature ownership is the default; shared ownership should be deliberate.
