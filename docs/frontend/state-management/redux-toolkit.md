# Shared State Management — Redux Toolkit

**Status:** Approved technology; installation and store implementation are pending verification.

## Purpose

Redux Toolkit is intended for client-side state that genuinely needs to be shared across distant parts of the application or requires predictable coordinated updates.

## Appropriate examples

- Shared authentication/session presentation state, subject to the agreed security model.
- Cross-route UI preferences or workflow state when shared ownership is justified.
- Other application-wide client state with multiple consumers.

## Do not put everything in Redux

The project handbook explicitly says not every server response belongs in Redux. Local component state should remain local. Server data should use an appropriate request/cache strategy when one is selected; the current frontend baseline has not yet committed a server-state library.

## Target structure

```text
src/store/
├── store.ts
└── slices/
```

Keep feature-specific state close to its owner unless it is truly shared. Avoid creating slices merely to mirror every backend collection.
