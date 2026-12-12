# Shared code — `src/shared/`

## Purpose

The shared area contains small, generic building blocks reused across multiple business modules. It should not become a second location for feature-specific logic.

## Current structure and status

```text
shared/
├── errors/
├── types/
└── utils/
```

These directories are currently placeholders.

## Intended use

- `errors/`: common application error types and error metadata that are independent of one feature.
- `types/`: shared infrastructure-level types only. Prefer feature-specific types inside the owning module.
- `utils/`: pure, broadly reusable helper functions. Avoid putting business rules here.

## Reuse rule

A piece of code belongs in `shared/` only when more than one module needs it and it is not owned by one business domain. Do not move code into shared simply to shorten imports or reduce file count.
