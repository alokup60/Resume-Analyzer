# Frontend Architecture Overview

**Status:** Architecture approved; foundation scaffolded; product behavior pending.

## Purpose

The frontend is the browser application for Resume Analyzer. It presents the product experience, collects user input, displays resume analysis results, and lets users review and manage learning roadmaps.

## Approved technology direction

| Technology | Responsibility | Current status |
|---|---|---|
| React + TypeScript | UI composition and typed application code | Scaffolded |
| Vite | Development server and production bundling | Integrated and verified |
| Tailwind CSS | Utility-first styling | Approved; integration pending verification |
| Redux Toolkit | Shared client-side state | Approved; integration pending |
| Zod | Runtime validation of untrusted data | Approved; integration pending |
| Chart.js | Data visualization | Approved; integration pending |
| Lucide | Icon system | Approved; integration pending |
| pnpm workspace | Package/dependency management | Configured |

## High-level layers

```text
Browser
  └─ main.tsx
      └─ app providers
          └─ router
              └─ application layout
                  └─ page composition
                      ├─ feature components
                      ├─ shared components
                      ├─ feature hooks/services/schemas
                      └─ shared API client and state
                              └─ Backend API
```

This is a conceptual flow, not a claim that all layers have already been implemented.

## Architectural boundaries

- `app/` owns application-wide composition: routing, providers, and layouts.
- `features/` owns business capabilities and feature-specific UI/logic.
- `components/` owns reusable presentation components that are not specific to one business feature.
- `store/` owns genuinely shared client state.
- `services/api/` owns reusable HTTP communication infrastructure.
- `schemas/` owns shared runtime schemas only when a schema is genuinely cross-feature; feature-specific schemas stay with their feature when practical.
- `hooks/`, `lib/`, `types/`, and `utils/` hold cross-feature reusable code. Avoid putting feature-specific logic in these global folders.

## Design principle

Pages should compose features rather than become large containers for business rules. Keep feature-specific logic close to the feature. Extract code to a shared location only when there is a clear reuse or cross-cutting reason.
