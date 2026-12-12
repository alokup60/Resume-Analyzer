# Application Layouts — `app/layouts/`

**Status:** Folder scaffolded; product layouts are pending implementation.

## Purpose

Layouts provide structural page composition that is shared by a group of routes.

## Expected layout roles

- Public/authentication layout: lightweight structure for sign-in and account flows.
- Main application layout: authenticated navigation, sidebar/header, responsive content area.
- Optional focused layout for full-screen or guided workflows when justified.

## Layout versus shared layout component

Use `app/layouts/` for route-level composition and application shells. Use `components/layout/` for reusable visual building blocks such as a sidebar item, page header, breadcrumb, or responsive container.

## Rules

- Layouts should not own feature-specific business rules.
- Keep responsive behavior consistent with the approved desktop/mobile designs.
- Provide semantic landmarks and keyboard-accessible navigation.
