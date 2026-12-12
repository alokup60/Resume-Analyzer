# Feature modules

## Why modules are feature-first

A feature-first layout keeps files that serve one business capability close together. It makes it easier to understand ownership, evolve a feature and avoid global folders that accumulate unrelated controllers, services and repositories.

A typical module may contain only the files it needs:

```text
modules/<feature>/
├── <feature>.routes.ts
├── <feature>.controller.ts
├── <feature>.service.ts
├── <feature>.repository.ts
├── <feature>.model.ts
├── <feature>.schema.ts
└── <feature>.types.ts
```

Do not create every file mechanically. For a small feature, a route and controller may be enough at first. Add a repository, model or schema when persistence and validation are introduced.

## Modules in the current structure

| Module | Domain responsibility | Current implementation status |
|---|---|---|
| `auth/` | Registration, login, logout, refresh sessions and authentication | File placeholders exist; feature not implemented |
| `users/` | User profile and account data | Directory placeholder |
| `resumes/` | Resume metadata, upload lifecycle and parsing | Directory placeholder |
| `target-roles/` | Target career roles and required skills | Directory placeholder |
| `skills/` | Controlled skill catalog and role-skill mapping | Directory placeholder |
| `analyses/` | Resume/role comparison and analysis snapshots | Directory placeholder |
| `roadmaps/` | Learning roadmaps and roadmap items/progress | Directory placeholder |

## Module boundaries

- Keep feature-specific components inside their feature directory.
- Do not move feature business logic into `shared/` merely to make it reusable.
- Keep shared infrastructure generic and genuinely cross-cutting.
- Do not import another module's internal repository or controller directly. Expose an intentional service/interface boundary.
- Keep external provider details inside `integrations/`.
- Move long-running work to `jobs/` when background processing is implemented.

## Current status warning

The current module folders mostly contain `.gitkeep` files. The `auth/` directory has named TypeScript files, but they were inspected as empty placeholders. These modules do not yet expose working endpoints or business functionality.

See each module page for its intended responsibilities and its implementation status.
