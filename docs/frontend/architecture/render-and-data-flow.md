# Rendering and Data Flow

**Status:** Target architecture; only the Vite starter render path is currently implemented.

## Intended UI flow

1. The browser loads `index.html`.
2. Vite serves the frontend entry bundle.
3. `src/main.tsx` mounts the React root.
4. The app root composes global providers.
5. The router selects the page for the current URL.
6. The page composes feature components and shared visual components.
7. Feature hooks/services request data through the shared API client.
8. Runtime schemas validate data received from the backend.
9. React renders the resulting state.

## Intended API flow

```text
Feature component
  → feature hook/service
    → shared API client
      → backend endpoint
        → response
          → Zod runtime validation
            → feature state/UI
```

This is the intended pattern; feature API services and Zod response validation still need implementation.

## Error and loading states

Every data-driven page should account for at least:

- Initial loading
- Empty state
- Successful data
- Recoverable request failure
- Validation failure / unexpected response
- Permission or authentication failure, where relevant

Do not display fabricated analysis data when the backend has not returned a result. Demo fixtures, when used in development, must be explicitly identified as fixtures.
