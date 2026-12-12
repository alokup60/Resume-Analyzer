# External integrations — `src/integrations/`

## Purpose

Integrations isolate third-party provider APIs from the business modules. A feature should depend on an internal interface rather than scattering provider-specific SDK calls throughout its services.

## Current structure and status

```text
integrations/
├── ai/
└── storage/
```

Both areas are currently placeholders; no AI or storage provider adapter is implemented in the reported backend foundation.

## AI integration

The future AI adapter will encapsulate provider authentication, request/response mapping, timeouts, retry policy, error normalization and model/provider-specific details. The analyses feature should call an internal analysis interface rather than directly depend on a provider SDK.

The AI provider remains undecided.

## Storage integration

The future storage adapter will encapsulate object upload/download operations, metadata and provider-specific details. The resumes module should not need to know the storage vendor's SDK.

The project has an architectural direction for S3-compatible/provider-adapter storage, but final file-storage provider details and production mapping remain open.

## General integration rules

- Keep credentials in environment/secret configuration.
- Apply timeouts and bounded retries where appropriate.
- Normalize provider errors before returning them to feature services.
- Never log access tokens, signed URLs or sensitive resume contents.
- Use interfaces/adapters so providers can be replaced without rewriting business logic.
