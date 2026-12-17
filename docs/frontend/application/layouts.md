# Application Layouts — `app/layouts/`

**Status:** Main application layout (`WorkspaceLayout`) and public landing/auth shells implemented; focused full-screen workflow layout pending when multi-step upload flows are built.

## Purpose

Layouts provide structural page composition that is shared by a group of routes (`app/layouts/`), while reusable structural primitives such as `Breadcrumb` and `WorkspaceSectionPlaceholder` live in `components/layout/`.

## Implemented & expected layout roles

- **Public/authentication layout:** Lightweight shell for the landing page, sign-in, registration, verification, and password reset views.
- **Main application layout (`WorkspaceLayout.tsx`):** Persistent collapsible desktop sidebar (`w-64` expanded / `w-20` collapsed with an edge `ChevronLeft`/`ChevronRight` toggle), mobile slide-over navigation drawer, top search bar, theme toggle, profile pill, and route-aware single breadcrumb placement (header on shallow routes, above page content on nested routes).
- **Optional focused layout:** Reserved for full-screen or guided analysis workflows when justified.

## Layout versus shared layout component

Use `app/layouts/` for route-level composition and application shells. Use `components/layout/` for reusable visual building blocks such as a sidebar item, page header, breadcrumb, or responsive container.

## Rules

- Layouts should not own feature-specific business rules.
- Keep responsive behavior consistent with the approved desktop/mobile designs.
- Provide semantic landmarks and keyboard-accessible navigation.
