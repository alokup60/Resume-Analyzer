# Users / Profile Feature — `features/users/`

**Status:** Scaffolded; profile UI and API integration are pending.

## Purpose

Owns the user profile experience and presentation of account-related information.

## Approved profile behavior

The approved design specifies that the full name is editable, while email, account status, and account-created date are read-only. Saving and cancelling edits are explicit user actions.

## Responsibilities

- Render profile information.
- Validate editable profile fields.
- Submit profile changes through the feature service.
- Display save, cancel, loading, success, and error states.

## Boundary

Account security and session management belong to the authentication/security flows. The backend remains authoritative for user identity and profile permissions.
