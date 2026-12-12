# Target Roles Feature — `features/targetRoles/`

**Status:** Scaffolded; role selection and management UI are pending.

## Purpose

Lets a user choose the career role against which a resume should be analyzed.

## Planned responsibilities

- Browse/search supported roles.
- Display role descriptions and relevant requirement summaries.
- Select a target role as part of the new-analysis flow.
- Validate that a role selection exists before review/confirmation.

## Boundary

The role catalog and authoritative skill requirements come from the backend. The frontend presents and selects this data; it should not become a second hard-coded role database.

## Naming note

The current folder is `targetRoles/` (camelCase), matching the existing scaffold. Preserve this path unless a deliberate repository-wide rename is approved.
