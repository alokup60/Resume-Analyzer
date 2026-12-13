# Frontend

Planned application: React + TypeScript.

The `src/` layout is feature-oriented. Keep feature-specific logic inside `features/`,
reusable visual primitives inside `components/ui/`, and API access inside `services/api/`.

Application tooling and dependencies will be selected during the frontend initialization
checkpoint.

# Resume Analyzer — Brand System Package

This package contains the proposed Blue + Mint brand colour system, detailed component-based documentation, a Tailwind CSS v4 token stylesheet, and an additive ESLint colour-usage guardrail.

## Contents

```text
resume-analyzer-brand-system/
├── docs/frontend/design-system/
│   ├── README.md
│   ├── brand-identity.md
│   ├── colors/
│   ├── components/
│   └── accessibility/
└── frontend/
    ├── src/index.css
    └── eslint-rules/
```

## Safe integration into your existing repository

1. Copy `docs/frontend/design-system/` into your existing `docs/frontend/` directory. Do not overwrite `docs/frontend/README.md` or other existing frontend docs.
2. Review `frontend/src/index.css` from this package, then merge/replace the existing theme-token stylesheet in your local project. Save a copy of your current file first.
3. Copy `frontend/eslint-rules/no-unsafe-brand-colors.mjs` into the matching directory in your local frontend.
4. Merge the configuration fragment in `frontend/eslint-rules/eslint-config-snippet.mjs` into the existing `frontend/eslint.config.js` export array. Do not replace the Vite-generated config.
5. Run the frontend formatting, lint, typecheck, and build commands.
6. Add Playwright + axe checks in a separate testing task after the current frontend test setup is reviewed.

## Important status note

This is a prepared implementation package. It does not modify your local working directory automatically. The status and semantic colour palette remain subject to product-owner approval. Success, warning, error, information, chart-series, and skill-category colours are intentionally not invented here.
