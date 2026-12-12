# Application Providers — `app/providers/`

**Status:** Folder scaffolded; provider composition is pending.

## Purpose

Providers expose application-wide capabilities through React context or library provider components.

## Candidate responsibilities

- Redux Provider for the shared Redux store.
- Router provider, if the selected routing library uses one.
- Theme or appearance provider if required by the design system.
- Query/cache provider only if a server-state library is selected later.

## Rules

- Add a provider only when the application actually needs it.
- Keep provider ordering explicit and documented.
- Avoid creating a provider for state that can remain local to one component.
- Do not put every state value into a global context.

## Current status

Redux Toolkit is an approved choice for genuinely shared client state, but its installation and provider wiring have not yet been confirmed in the frontend foundation.
