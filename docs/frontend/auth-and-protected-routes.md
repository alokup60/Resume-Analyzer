# Frontend Authentication & Protected Routes

This document captures the design and architecture decisions for the authentication UI, navbar integration, and protected route flow in the frontend.

## 1. Responsive Auth UI (`features/auth/`)

- **Theme Compliance:** All auth components use the project's CSS custom properties and Tailwind theme tokens (`bg-canvas`, `bg-surface`, `bg-brand-primary`, `bg-brand-deep`, `text-primary`, `text-secondary`, `border-subtle`, `font-display`).
- **Mobile Layout (`< lg`):**
  - Top navigation bar with a **Back** button and a **Help (`?`)** toggle that displays a themed help card.
  - Centered header, pill-shaped inputs with leading icons, password visibility toggle, 4-bar password strength indicator (Sign Up), and 2-column Google/GitHub buttons.
- **Desktop Layout (`lg+`):**
  - Split-screen layout with the form on the left (`bg-surface`) and a themed `bg-brand-deep` visual panel on the right.

### Key Files
- `frontend/src/features/auth/AuthPage.tsx`
- `frontend/src/features/auth/SignInForm.tsx`
- `frontend/src/features/auth/SignUpForm.tsx`
- `frontend/src/features/auth/ProtectedRoute.tsx`
- `frontend/src/features/auth/index.ts`

## 2. Navbar Integration (`Navbar.tsx`)

- Both **desktop** and **mobile** navigation menus wire **Sign in** (`signin` mode) and **Get started** (`signup` mode) to `AuthPage`.
- The mobile navigation menu renders a translucent dropdown (`bg-surface/95 backdrop-blur-md shadow-lg`) with full-width nav links and a 2-column CTA row.

## 3. Protected Route Pattern (`ProtectedRoute.tsx`)

- **UX Guard:** `ProtectedRoute` checks `isAuthenticated` and `isLoading`.
  - While `isLoading` is `true`, a loading state is rendered to avoid flashing the Sign In page.
  - When unauthenticated, the user is redirected to Sign In.
  - When authenticated, the protected view (e.g., `DashboardPage`) is rendered.
- **Backend Enforcement:** Frontend route protection is for **UX only**. All protected backend API endpoints must independently verify the user's JWT/session.
