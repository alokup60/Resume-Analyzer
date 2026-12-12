# UI Primitives — `components/ui/`

**Status:** Folder scaffolded; reusable primitives are not yet implemented or inventoried.

## Purpose

Contains the smallest reusable interface elements used across the product.

## Potential components

- Button and icon button
- Text input, textarea, select, checkbox, radio group
- Badge and status indicator
- Dialog, dropdown, tooltip, popover
- Spinner, skeleton, alert, empty state
- Tabs and pagination primitives

## Rules

- UI primitives should be feature-agnostic.
- They should accept data/state through props rather than importing feature services.
- Use semantic HTML and accessible interaction patterns.
- Keep style tokens centralized when the design-system styling is integrated.
- Do not duplicate a primitive just to apply a feature-specific label or content.
