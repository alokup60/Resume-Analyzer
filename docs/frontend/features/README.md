# Feature Modules

**Status:** Feature folders scaffolded; product feature behavior is pending.

The frontend feature modules reflect the approved product capabilities and information architecture. Feature-specific components, hooks, services, schemas, and types should remain close to the feature that owns them.

## Current feature folders

| Folder | Business responsibility | Implementation status |
|---|---|---|
| `auth/` | Registration, login, verification, reset, session UX, and `ProtectedRoute` | Implemented |
| `dashboard/` | Overview metrics, recent analyses, roadmap progress, loading/empty/retry states, wired to `/api/v1/analyses` & `/api/v1/roadmaps/active` | Implemented |
| `users/` | User profile editing, password change, theme settings, and account deletion wired to `/api/v1/users/me` | Implemented |
| `resumes/` | Resume validation (`resumeValidation.ts`), `resumesApi.ts`, selection, and upload UI wired to `/api/v1/resumes` | Implemented (storage adapter ready) |
| `targetRoles/` | `targetRolesApi.ts` wired to `/api/v1/target-roles` + custom role entry in `NewAnalysisPage` | Implemented |
| `analyses/` | Three-step analysis lifecycle (`NewAnalysisPage`, `analysisWorkflow.ts`), `analysesApi.ts`, history (`AnalysisHistoryPage`), and live-capable results (`AnalysisOverviewPage`, `SkillsGapTab`, `LearningRoadmapTab`) | Implemented |
| `roadmaps/` | Interactive `RoadmapDetailPage` and `roadmapsApi.ts` wired to `/api/v1/roadmaps/*` with manual progress & baseline reset | Implemented |
| `landing/` | Public landing page, layout shell, theme hook, and SEO | Implemented |

## Suggested module convention

```text
features/<feature>/
├── components/
├── hooks/
├── pages/
├── services/
├── schemas/
├── types/
└── index.ts
```

Create only the folders needed. For example, do not create a feature-level Redux slice unless that feature genuinely owns shared client state that belongs in Redux.

## Page composition rule

A page should coordinate feature components and route-level state. It should not become a large file containing API transport, validation schema definitions, domain calculations, and all visual subcomponents.
