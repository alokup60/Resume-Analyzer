# Resume Analyzer — Workspace Rules & Conventions

## Post-Feature Completion Workflow

Whenever a feature or major task is completed in this repository, run this checklist before committing:

1. **Verify quality checks:** Run lint, typecheck (`typecheck` / `typecheck:tests`), unit tests, and production build.
2. **Update technical documentation:** Sync the relevant docs in `docs/` (for frontend: `docs/frontend/status/current-status.md`, `docs/frontend/features/*.md`, `docs/frontend/application/*.md`, etc.) so documented status matches the actual codebase.
3. **Create an interview preparation guide & PDF:**
   - Write an interviewer-perspective guide in `docs/frontend/interview-preparation/<feature>-interview-guide.md` (using the template in `docs/frontend/interview-preparation/README.md`).
   - Generate the corresponding printable PDF in `docs/frontend/interview-preparation/pdf/<feature>-interview-guide.pdf`.
   - Link both the Markdown guide and PDF in `docs/frontend/interview-preparation/README.md`.
4. **Bugs & Resolution Section Standard (Required in Every Interview Guide):**
   - Always include **two clearly separated parts**:
     - **Part A — Actual Bugs Caught & Fixed in This Build:** Real lint, typecheck, layout, accessibility, or test issues encountered and resolved while building the feature.
     - **Part B — Common Developer Pitfalls & Generic Resolution Checklist:** Realistic real-world bugs and generic resolution patterns developers typically face for that feature type (layout/CSS, routing/guards, state, API/edge cases), so interview prep demonstrates genuine engineering depth without conflating general patterns with session fixes.
5. **Commit cleanly:** Present/apply a clean conventional commit message once docs, PDFs, and checks pass.

## Design & Dev Guardrails

- Strictly use the project Blue + Mint + semantic status design tokens (avoid arbitrary raw hex/RGB classes in JSX and avoid mint-colored text for legibility/contrast).
- Keep any temporary dev auth bypass (such as `BYPASS_PROTECTED_ROUTE`) strictly scoped to `import.meta.env.DEV && import.meta.env.MODE !== "test"` so automated tests and production builds remain protected.
