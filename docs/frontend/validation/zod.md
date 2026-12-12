# Runtime Validation — Zod

**Status:** Approved technology; frontend schemas and runtime API validation are pending implementation.

## Why runtime validation is needed

TypeScript checks code at development/build time. It does not validate JSON received from the network at runtime. API responses, URL parameters, and browser-provided values are runtime data and should be checked where the application relies on their shape.

## Ownership

- Feature-specific form/request/response schemas should live close to the owning feature.
- Shared schemas belong in a global `schemas/` location only when multiple features genuinely share the same contract.
- API services should validate important responses before passing them into UI code.

## Error handling

A schema validation failure should be treated as an unexpected/invalid response. Do not silently coerce materially incorrect server data into a plausible analysis result.
