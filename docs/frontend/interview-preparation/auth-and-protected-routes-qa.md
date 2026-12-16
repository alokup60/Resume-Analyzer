# Interview Preparation: Auth UI, Mobile Nav & Protected Routes

Use these talking points to explain the authentication UI, responsive navigation, and protected route implementation in an interview.

---

## 1. "Walk me through how you built the Sign In and Sign Up experience."

**Strong Answer:**
> "I built a responsive authentication module under `features/auth/` (`AuthPage`, `SignInForm`, and `SignUpForm`) that adapts to mobile and desktop viewports while staying strictly aligned with our design system tokens.
> - **Mobile (`< lg`):** Uses a focused single-column layout with a top bar (back navigation and an interactive `?` help toggle), pill-shaped inputs with leading icons, password visibility toggles, a 4-bar password strength meter on Sign Up, and 2-column OAuth buttons.
> - **Desktop (`lg+`):** Switches to a split-screen layout with the form on the left and a branded visual panel on the right.
> - **Theme & Accessibility:** All colors, surfaces, and typography use our CSS custom properties (`bg-canvas`, `bg-surface`, `bg-brand-primary`, `bg-brand-deep`) so light and dark modes work consistently, and form controls include proper `label`, `aria-label`, and `role="alert"` attributes."

---

## 2. "How did you handle navigation and mobile responsiveness in the Navbar?"

**Strong Answer:**
> "In `Navbar.tsx`, I wired both the desktop and mobile **Sign in** and **Get started** actions to `onSignInClick` and `onGetStartedClick` callbacks, ensuring the mobile drawer closes automatically on selection. I also redesigned the mobile menu into a translucent dropdown (`backdrop-blur-md`) with full-width nav rows and a 2-column CTA grid so it feels native on smaller screens."

---

## 3. "How do you protect routes like `/dashboard` from unauthenticated users?"

**Strong Answer:**
> "I implemented a `ProtectedRoute` wrapper component that checks `isAuthenticated` and `isLoading`:
> 1. **Loading state:** If `isLoading` is `true`, it renders a loading indicator instead of redirecting immediately, which prevents a flash of the login screen on page refresh.
> 2. **Unauthenticated redirect:** If `!isLoading && !isAuthenticated`, it redirects the user to the Sign In view.
> 3. **Security boundary:** I always treat frontend route guards as a **UX pattern only**—actual security is enforced on the backend by verifying the JWT/session on every protected API endpoint."

---

## 4. "What would you improve next as the app scales?"

**Strong Answer:**
> "Right now, view state is managed in `App.tsx`. As we add more routes, I would migrate to `react-router-dom` with URL-based routing (`/login`, `/signup`, `/dashboard`), preserve the `location.state.from` path so users return to their intended page after login, and connect `SignInForm` and `SignUpForm` to our backend auth endpoints with token refresh handling."
