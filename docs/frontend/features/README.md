# Feature Modules

**Status:** Feature folders scaffolded; product feature behavior is pending.

The frontend feature modules reflect the approved product capabilities and information architecture. Feature-specific components, hooks, services, schemas, and types should remain close to the feature that owns them.

## Current feature folders

| Folder | Business responsibility | Implementation status |
|---|---|---|
| `auth/` | Registration, login, verification, reset, session UX, and `ProtectedRoute` | Implemented |
| `dashboard/` | Overview of account activity, recent analyses, and roadmap progress (`dashboardData.ts` sample data; API integration pending) | UI implemented |
| `users/` | User profile and account information (`ProfilePage`, `SettingsPage` scaffolds) | Route scaffolds implemented |
| `resumes/` | Resume selection, upload, and management | Scaffolded |
| `targetRoles/` | Select and manage the role to analyze against | Scaffolded |
| `analyses/` | Analysis flow, score presentation, skill-gap results, history (`NewAnalysisPage`, `AnalysisHistoryPage` scaffolds) | Route scaffolds implemented |
| `roadmaps/` | Learning roadmap generation, editing, and progress (`RoadmapDetailPage` scaffold) | Route scaffold implemented |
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
