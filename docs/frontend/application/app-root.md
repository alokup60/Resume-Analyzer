# Application Root — `App.tsx`

**Status:** Vite starter component currently renders; Resume Analyzer app shell is pending.

## Purpose

`App.tsx` is the top-level React component. In the initial scaffold it renders the Vite/React starter experience. As product routing and providers are added, this file should become a thin composition point rather than a container for every screen.

## Target responsibility

- Compose the application provider tree where appropriate.
- Render the router or top-level app shell.
- Avoid holding feature business logic.

## Future target shape

```tsx
export function App() {
  return (
    <AppProviders>
      <AppRouter />
    </AppProviders>
  );
}
```

This is an illustrative target, not code that is confirmed to exist in the current repository. Names and structure may be adjusted when providers and routing are implemented.
