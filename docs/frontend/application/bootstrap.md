# Application Bootstrap — `main.tsx`

**Status:** Vite React entry point is scaffolded and running.

## Purpose

`src/main.tsx` is the browser entry point. It locates the root DOM element and mounts the React application.

## Responsibilities

- Import global CSS.
- Create the React root using the DOM root element.
- Render the application root component.
- Apply development-only wrappers such as React Strict Mode if present in the generated scaffold.

## What does not belong here

- API requests
- Authentication business logic
- Page-specific state
- Feature-specific routing decisions
- Large application components

## Maintenance rule

Keep this file small. Application-wide provider composition should be extracted into `app/providers/` and rendered by the root app component as the provider structure is implemented.
