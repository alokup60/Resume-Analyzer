# Users module — `src/modules/users/`

## Purpose

The users module will own user account and profile information after identity has been established by the auth module. Typical responsibilities include reading a profile, updating allowed profile fields and retrieving account metadata.

## Current status

The directory exists as a structural placeholder. No user routes, controllers, services, repositories, models or schemas were reported as implemented.

## Expected responsibilities

- Maintain the user profile and account-facing data.
- Define which profile fields are editable versus read-only.
- Enforce that a signed-in user can only access or change their own profile unless an explicit administrative capability is designed.
- Coordinate with auth for identity/session state without duplicating authentication logic.

## Boundary with auth

Auth verifies identity and manages credential/session flows. Users owns profile and account data. The exact ownership of the User Mongoose model and its repository should be decided before implementation to avoid two modules controlling the same collection.

## Suggested components

Add only as required: user routes, controller, service, repository, model, schema and types. Test profile ownership and field-level update permissions.
