# Routing — `app/router/`

**Status:** Folder scaffolded; route library and route definitions are not yet verified as installed or implemented.

## Purpose

Routing maps browser URLs to application pages and protects or redirects routes based on application state.

## Expected responsibilities

- Define route paths and page elements.
- Separate public routes (for example, authentication) from authenticated application routes.
- Apply shared layouts to route groups.
- Handle unknown routes with a not-found page.
- Keep route declarations separate from feature business logic.

## Product route direction

The approved product sitemap uses dedicated pages rather than a single page with many conditional panels. Exact route strings and router-library selection should be recorded when implemented.

## Future implementation checklist

- [ ] Select and install a routing library.
- [ ] Define route constants and route tree.
- [ ] Add public and authenticated layout groups.
- [ ] Add not-found behavior.
- [ ] Add route-level loading/error behavior where needed.
- [ ] Test direct URL navigation and refresh behavior.
