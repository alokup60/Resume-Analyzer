# Shared Form Components — `components/forms/`

**Status:** Folder scaffolded; reusable form components are pending.

## Purpose

Provides consistent field layout and form interaction patterns without owning a specific domain workflow.

## Responsibilities

- Render labels, hints, required indicators, and validation messages consistently.
- Support accessible label/control relationships.
- Provide consistent spacing and error presentation.
- Work with feature-owned schemas and submission handlers.

## Boundary

A reusable `FormField` may live here. A resume-upload form, login form, or profile-edit form belongs in the relevant feature because each has domain-specific fields and behavior.
