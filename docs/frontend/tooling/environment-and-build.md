# Frontend Environment and Build

**Status:** Vite build configuration exists; product-specific environment variables and API integration are pending.

## Vite environment model

Vite exposes only variables following its configured public prefix to client-side code. Any value embedded in the browser build must be considered public.

## Safe examples

- Public backend API base URL, if required by the deployment configuration.
- Non-secret feature flags intended for browser use.

## Never put in frontend environment files

- MongoDB URI or database password.
- JWT signing secrets.
- AI provider API keys.
- Cloud storage private keys or privileged access tokens.

## Build outputs

The Vite production build is generated into `frontend/dist/` and is build output, not source code. It should not be committed.
