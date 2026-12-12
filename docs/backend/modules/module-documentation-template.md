# Module documentation template

Copy this file when adding a new business module. Replace the bracketed guidance.

# [Feature] module — `src/modules/[feature]/`

## Purpose

[Explain the business capability and why it exists.]

## Current status

[Implemented / partially implemented / placeholder. List exactly what works.]

## Components and files

| File | Responsibility | Status |
|---|---|---|
| `[feature].routes.ts` | [HTTP route mapping] | [status] |
| `[feature].controller.ts` | [HTTP input/output] | [status] |
| `[feature].service.ts` | [business use cases] | [status] |
| `[feature].repository.ts` | [persistence] | [status] |
| `[feature].model.ts` | [Mongoose model] | [status] |
| `[feature].schema.ts` | [runtime validation] | [status] |
| `[feature].types.ts` | [feature-specific types] | [status] |

Delete rows for files the module does not need. Do not create unnecessary boilerplate.

## Main use cases

1. [Use case]
2. [Use case]

## Request/data flow

[Describe how route, controller, service, repository, model and integrations interact.]

## Data ownership and boundaries

[Describe which entities this module owns and which modules it depends on.]

## Security and validation

[Describe authentication, authorization, ownership checks, input validation and sensitive data handling.]

## Tests

[List unit, integration and API tests and what each proves.]

## Open questions

[List unresolved decisions; do not present them as approved.]
