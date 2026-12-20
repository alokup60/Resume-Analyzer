# Feature Modules

**Status:** Feature folders scaffolded; product feature behavior is pending.

The frontend feature modules reflect the approved product capabilities and information architecture. Feature-specific components, hooks, services, schemas, and types should remain close to the feature that owns them.

## Current feature folders

| Folder | Business responsibility | Implementation status |
|---|---|---|
| `auth/` | Registration, login, verification, reset, session UX, and `ProtectedRoute` | Implemented |
| `dashboard/` | Overview of account activity, recent analyses, and roadmap progress (`dashboardData.ts` sample data; API integration pending) | UI implemented |
| `users/` | User profile and account information (`ProfilePage`, `SettingsPage` scaffolds) | Route scaffolds implemented |
| `resumes/` | Resume validation (`resumeValidation.ts`), selection, and upload UI (`NewAnalysisPage`); backend upload contract pending | UI & validation implemented |
| `targetRoles/` | Select and manage the role to analyze against (`PRESET_TARGET_ROLES` / custom role in `NewAnalysisPage`; backend catalog pending) | Preset selection implemented |
| `analyses/` | Three-step analysis lifecycle (`NewAnalysisPage`, `analysisWorkflow.ts`), history (`AnalysisHistoryPage`), and results (`AnalysisOverviewPage`, `SkillsGapTab`, `LearningRoadmapTab`); backend API pending | UI workflow implemented |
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
