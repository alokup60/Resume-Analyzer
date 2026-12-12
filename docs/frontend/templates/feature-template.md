# Frontend Feature Template

Use this template when introducing a new feature. Create only the subfolders required by the feature; this is a convention, not a mandatory file checklist.

```text
src/features/<feature-name>/
├── components/   # Feature-specific UI
├── hooks/        # Feature-specific reusable React hooks
├── pages/        # Route-level feature pages, if appropriate
├── services/     # Feature API calls/orchestration
├── schemas/      # Feature runtime validation schemas
├── types/        # Feature-owned TypeScript types
└── index.ts      # Deliberate public exports, if useful
```

## Before implementation

- Identify the user problem and owning feature.
- Confirm the API contract and source of truth for the data.
- Identify loading, empty, success, error, and retry states.
- Check whether a component is truly shared or should stay feature-local.
- Decide whether state is local, shared client state, or server data.
- Identify runtime validation needs.
- Define accessibility and responsive behavior.

## Completion checklist

- [ ] Feature logic is in the owning module.
- [ ] Shared components remain domain-agnostic.
- [ ] API responses are typed and runtime-validated where necessary.
- [ ] No secrets are exposed to browser code.
- [ ] Loading, empty, error, and success states are covered.
- [ ] Tests are added for important behavior.
- [ ] `pnpm --filter @resume-analyzer/frontend run check` passes.
- [ ] This feature's documentation is updated.
